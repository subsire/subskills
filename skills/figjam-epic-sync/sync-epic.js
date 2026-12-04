// Body for the Figma MCP `use_figma` tool, on a FigJam ticket-dependency board.
// Not a standalone module: the tool provides the top-level `await` and `return`.
// Edit the DATA block only, then pass the whole file as `code`.
// Idempotent: a second run with the same DATA creates and updates nothing.

// ---- DATA ------------------------------------------------------------------
// The values below are a worked example (the last epic synced). Replace all of them.
// The outer board section: the node-id of the FigJam URL, with ":" instead of "-".
const BOARD_ID = '56:716';
const EPIC = {
  number: 6,
  name: 'Epic 6 - public API (v3) and MCP', // "Epic <n> - <short scope>"
  x: 2948, // board-local top-left corner, used only when the epic section is created
  y: 1176,
};
// col/row: slot on the epic's grid, used only when the ticket is created.
// style: 'default' | 'critical' | 'dayOne'. capacity: true draws the dashed violet outline.
// status: 'done' | 'review' | 'progress' | 'blocked' | null (no stamp).
const TICKETS = [
  { key: 'ABC-570', label: 'ABC-570 Public API: read routes (M)', col: 0, row: 0, style: 'critical', capacity: false, status: 'progress' },
  { key: 'ABC-571', label: 'ABC-571 Public API: write routes + key role (L)', col: 0, row: 1, style: 'critical', capacity: false, status: null },
  { key: 'ABC-572', label: 'ABC-572 Web app: API author of events and notes (S)', col: 1, row: 1, style: 'critical', capacity: false, status: null },
  { key: 'ABC-577', label: 'ABC-577 MCP: read tools (S)', col: 1, row: 0, style: 'dayOne', capacity: false, status: 'progress' },
  { key: 'ABC-579', label: 'ABC-579 MCP: write tools (M)', col: 2, row: 0, style: 'default', capacity: false, status: 'progress' },
];
// `from` blocks `to`. dashed: the dependency is in a description, not wired as blockedBy in Linear.
// magnets: optional [start, end] among AUTO, TOP, BOTTOM, LEFT, RIGHT.
const EDGES = [
  { from: 'ABC-570', to: 'ABC-571' },
  { from: 'ABC-571', to: 'ABC-572' },
  { from: 'ABC-577', to: 'ABC-579' },
  { from: 'ABC-553', to: 'ABC-571', magnets: ['BOTTOM', 'LEFT'] },
  { from: 'ABC-438', to: 'ABC-572', dashed: true, magnets: ['RIGHT', 'RIGHT'] },
  { from: 'ABC-438', to: 'ABC-579', dashed: true, magnets: ['RIGHT', 'RIGHT'] },
];
// ---- END DATA --------------------------------------------------------------

// Board conventions. Change them only if the board's legend changed.
const STYLE = {
  default: { fill: '#ffffff', stroke: '#757575' },
  critical: { fill: '#ffe0b2', stroke: '#e65100' },
  dayOne: { fill: '#c8e6c9', stroke: '#1b5e20' },
};
const CAPACITY_STROKE = '#874fff';
const DASH = [16, 10];
const STAMP = { done: '✅', review: '🟨', progress: '🟡', blocked: '🟥' };
const GRID = { w: 224, h: 128, x0: 48, y0: 96, dx: 320, dy: 208, pad: 48 };

const hex = (s) => ({
  r: parseInt(s.slice(1, 3), 16) / 255,
  g: parseInt(s.slice(3, 5), 16) / 255,
  b: parseInt(s.slice(5, 7), 16) / 255,
});
const solid = (s) => [{ type: 'SOLID', color: hex(s) }];
const box = (n) => ({ x: n.x, y: n.y, w: n.width, h: n.height });
const overlaps = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const board = await figma.getNodeByIdAsync(BOARD_ID);
if (!board || board.type !== 'SECTION') throw new Error(`${BOARD_ID} is not a section`);
let page = board.parent;
while (page.type !== 'PAGE') page = page.parent;
await figma.setCurrentPageAsync(page);

// Ticket shapes already on the board, by Linear key. The legend samples ("ABC-XXX") have no key.
const shapes = new Map();
for (const n of board.findAllWithCriteria({ types: ['SHAPE_WITH_TEXT'] })) {
  const key = (n.text.characters.match(/^[A-Z][A-Z0-9]*-\d+/) || [])[0];
  if (key) shapes.set(key, n);
}

// ---- Validate before writing anything ----------------------------------------
const planned = new Set(TICKETS.map((t) => t.key));
for (const t of TICKETS) {
  if (!t.label.startsWith(`${t.key} `)) throw new Error(`${t.key}: the label must start with the key`);
  if (!STYLE[t.style]) throw new Error(`${t.key}: unknown style ${t.style}`);
  if (t.status && !STAMP[t.status]) throw new Error(`${t.key}: unknown status ${t.status}`);
}
for (const e of EDGES) {
  for (const key of [e.from, e.to]) {
    if (!shapes.has(key) && !planned.has(key)) throw new Error(`edge endpoint ${key} is not on the board`);
  }
}

let epic = board.children.find((n) => n.type === 'SECTION' && new RegExp(`^Epic ${EPIC.number}\\b`, 'i').test(n.name));
const slot = (t) => ({ x: GRID.x0 + t.col * GRID.dx, y: GRID.y0 + t.row * GRID.dy, w: GRID.w, h: GRID.h });
const missing = TICKETS.filter((t) => !shapes.has(t.key));
const rect = epic ? box(epic) : { x: EPIC.x, y: EPIC.y, w: 0, h: 0 };
const taken = epic ? epic.children.filter((n) => n.type === 'SHAPE_WITH_TEXT').map(box) : [];
for (const t of missing) {
  const s = slot(t);
  if (taken.some((b) => overlaps(s, b))) throw new Error(`${t.key}: slot col ${t.col}, row ${t.row} is taken`);
  taken.push(s);
  rect.w = Math.max(rect.w, s.x + s.w + GRID.pad);
  rect.h = Math.max(rect.h, s.y + s.h + GRID.pad);
}
if (missing.length && (!epic || rect.w > epic.width || rect.h > epic.height)) {
  const hit = board.children.find((n) => n !== epic && n.type !== 'CONNECTOR' && overlaps(rect, box(n)));
  if (hit) throw new Error(`the epic section would overlap "${hit.name}" (${hit.id})`);
}

// ---- Write ---------------------------------------------------------------------
const report = { created: [], updated: [], warnings: [], createdNodeIds: [], mutatedNodeIds: [] };

if (!epic && missing.length) {
  epic = figma.createSection();
  board.appendChild(epic);
  epic.name = EPIC.name;
  epic.x = rect.x;
  epic.y = rect.y;
  epic.fills = solid('#f1fefd');
  const bold = { family: 'Inter', style: 'Bold' };
  await figma.loadFontAsync(bold);
  const title = figma.createText();
  epic.appendChild(title);
  title.fontName = bold;
  title.fontSize = 40;
  title.characters = `EPIC ${EPIC.number}`;
  title.fills = solid('#1e1e1e');
  title.x = 8;
  title.y = 0;
  report.created.push(`section "${epic.name}"`);
  report.createdNodeIds.push(epic.id, title.id);
}
if (epic && (rect.w > epic.width || rect.h > epic.height)) {
  epic.resizeWithoutConstraints(rect.w, rect.h);
  const w = Math.max(board.width, epic.x + epic.width + GRID.pad);
  const h = Math.max(board.height, epic.y + epic.height + GRID.pad);
  if (w > board.width || h > board.height) board.resizeWithoutConstraints(w, h);
}

for (const t of TICKETS) {
  let shape = shapes.get(t.key);
  const isNew = !shape;
  const changes = [];
  if (isNew) {
    shape = figma.createShapeWithText();
    epic.appendChild(shape);
    shape.shapeType = 'SQUARE';
    await figma.loadFontAsync(shape.text.fontName);
    shape.text.characters = t.label;
    shape.text.fontSize = 16;
    shape.text.fills = solid('#1e1e1e');
    shape.resize(GRID.w, GRID.h);
    const s = slot(t);
    shape.x = s.x;
    shape.y = s.y;
    shapes.set(t.key, shape);
  } else if (shape.text.characters !== t.label) {
    for (const font of shape.text.getRangeAllFontNames(0, shape.text.characters.length)) await figma.loadFontAsync(font);
    shape.text.characters = t.label;
    changes.push('label');
  }

  const before = [shape.fills, shape.strokes, shape.strokeWeight, shape.dashPattern];
  shape.fills = solid(STYLE[t.style].fill);
  shape.strokes = solid(t.capacity ? CAPACITY_STROKE : STYLE[t.style].stroke);
  shape.strokeWeight = 4;
  shape.dashPattern = t.capacity ? DASH : [];
  if (!isNew && !same(before, [shape.fills, shape.strokes, shape.strokeWeight, shape.dashPattern])) changes.push('style');

  // Status stamp, on the top-right corner. Stamps cannot be created through the API, only cloned.
  const want = t.status ? STAMP[t.status] : null;
  const b = box(shape);
  const near = shape.parent.children.filter((n) => {
    if (n.type !== 'STAMP' || !Object.values(STAMP).includes(n.name)) return false;
    const cx = n.x + n.width / 2;
    const cy = n.y + n.height / 2;
    return cx > b.x - 40 && cx < b.x + b.w + 40 && cy > b.y - 40 && cy < b.y + b.h + 40;
  });
  if (!(near.length === (want ? 1 : 0) && near.every((n) => n.name === want))) {
    const template = want ? board.findOne((n) => n.type === 'STAMP' && n.name === want) : null;
    if (want && !template) {
      report.warnings.push(`${t.key}: no ${want} stamp on the board to copy, add it by hand`);
    } else {
      if (template) {
        const stamp = template.clone();
        shape.parent.appendChild(stamp);
        stamp.x = b.x + b.w - 48;
        stamp.y = b.y - 13;
        report.createdNodeIds.push(stamp.id);
      }
      near.forEach((n) => n.remove());
      changes.push(`stamp ${want || 'removed'}`);
    }
  }

  if (isNew) {
    report.created.push(t.key);
    report.createdNodeIds.push(shape.id);
  } else if (changes.length) {
    report.updated.push(`${t.key}: ${changes.join(', ')}`);
    report.mutatedNodeIds.push(shape.id);
  }
}

for (const e of EDGES) {
  const from = shapes.get(e.from);
  const to = shapes.get(e.to);
  const dash = e.dashed ? DASH : [];
  let connector = from.attachedConnectors.find(
    (c) => c.connectorStart.endpointNodeId === from.id && c.connectorEnd.endpointNodeId === to.id,
  );
  if (connector) {
    if (same(connector.dashPattern, dash)) continue;
    connector.dashPattern = dash;
    report.updated.push(`${e.from} → ${e.to}: ${e.dashed ? 'dashed' : 'solid'}`);
    report.mutatedNodeIds.push(connector.id);
    continue;
  }
  connector = figma.createConnector();
  (from.parent === to.parent ? from.parent : board).appendChild(connector);
  const [start, end] = e.magnets || ['AUTO', 'AUTO'];
  connector.connectorStart = { endpointNodeId: from.id, magnet: start };
  connector.connectorEnd = { endpointNodeId: to.id, magnet: end };
  connector.connectorLineType = 'ELBOWED';
  connector.connectorStartStrokeCap = 'NONE';
  connector.connectorEndStrokeCap = 'ARROW_LINES';
  connector.strokes = solid('#757575');
  connector.strokeWeight = 4;
  connector.dashPattern = dash;
  report.created.push(`${e.from} → ${e.to}${e.dashed ? ' (dashed)' : ''}`);
  report.createdNodeIds.push(connector.id);
}

// Arrows on the epic's tickets that EDGES does not list: stale, or drawn by hand. Never removed here.
const keyOfId = new Map([...shapes].map(([key, n]) => [n.id, key]));
const listed = new Set(EDGES.map((e) => `${e.from} → ${e.to}`));
const seen = new Set();
for (const t of TICKETS) {
  for (const c of shapes.get(t.key).attachedConnectors) {
    const edge = `${keyOfId.get(c.connectorStart.endpointNodeId)} → ${keyOfId.get(c.connectorEnd.endpointNodeId)}`;
    if (seen.has(c.id) || listed.has(edge)) continue;
    seen.add(c.id);
    report.warnings.push(`arrow ${edge} is on the board but not in EDGES (${c.id})`);
  }
}

report.epicSectionId = epic ? epic.id : null;
return report;
