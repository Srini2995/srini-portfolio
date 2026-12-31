/** An invented payroll program. Nothing here comes from a real system. */

export type FieldKind = 'file' | 'table' | 'working' | 'report';

export interface Field {
  id: string;
  kind: FieldKind;
  /** Where the box sits in the graph. */
  x: number;
  y: number;
}

export const fields: readonly Field[] = [
  { id: 'EMP-HOURS', kind: 'file', x: 0, y: 0 },
  { id: 'EMP-RATE', kind: 'file', x: 0, y: 90 },
  { id: 'TAX-RATE', kind: 'table', x: 0, y: 180 },
  { id: 'LOAN-AMT', kind: 'file', x: 0, y: 270 },
  { id: 'WS-GROSS', kind: 'working', x: 210, y: 45 },
  { id: 'WS-TAX', kind: 'working', x: 400, y: 135 },
  { id: 'WS-DEDUCT', kind: 'working', x: 400, y: 270 },
  { id: 'WS-NET-PAY', kind: 'working', x: 590, y: 90 },
  { id: 'RPT-NET', kind: 'report', x: 780, y: 45 },
  { id: 'RPT-TAX', kind: 'report', x: 780, y: 180 },
];

export interface Flow {
  from: string;
  to: string;
}

export const flows: readonly Flow[] = [
  { from: 'EMP-HOURS', to: 'WS-GROSS' },
  { from: 'EMP-RATE', to: 'WS-GROSS' },
  { from: 'WS-GROSS', to: 'WS-TAX' },
  { from: 'TAX-RATE', to: 'WS-TAX' },
  { from: 'LOAN-AMT', to: 'WS-DEDUCT' },
  { from: 'WS-GROSS', to: 'WS-NET-PAY' },
  { from: 'WS-TAX', to: 'WS-NET-PAY' },
  { from: 'WS-DEDUCT', to: 'WS-NET-PAY' },
  { from: 'WS-NET-PAY', to: 'RPT-NET' },
  { from: 'WS-TAX', to: 'RPT-TAX' },
];

export const program: readonly string[] = [
  'CALC-PAY.',
  '    COMPUTE WS-GROSS = EMP-HOURS * EMP-RATE',
  '    COMPUTE WS-TAX = WS-GROSS * TAX-RATE',
  '    MOVE LOAN-AMT TO WS-DEDUCT',
  '    COMPUTE WS-NET-PAY =',
  '        WS-GROSS - WS-TAX - WS-DEDUCT',
  'WRITE-SLIP.',
  '    MOVE WS-NET-PAY TO RPT-NET',
  '    MOVE WS-TAX TO RPT-TAX.',
];

export interface Trace {
  fields: ReadonlySet<string>;
  flows: ReadonlySet<string>;
}

export const flowId = (flow: Flow) => `${flow.from}>${flow.to}`;

/** Walks backwards from a field and collects everything that feeds it. */
export function traceBack(target: string, edges: readonly Flow[] = flows): Trace {
  const seen = new Set<string>([target]);
  const used = new Set<string>();
  const queue = [target];

  while (queue.length > 0) {
    const current = queue.shift();
    for (const edge of edges) {
      if (edge.to !== current) continue;
      used.add(flowId(edge));
      if (!seen.has(edge.from)) {
        seen.add(edge.from);
        queue.push(edge.from);
      }
    }
  }

  return { fields: seen, flows: used };
}

/** The fields where the trail ends: files and tables with nothing feeding them. */
export function sourcesOf(trace: Trace, edges: readonly Flow[] = flows): string[] {
  return [...trace.fields].filter((id) => !edges.some((edge) => edge.to === id));
}

const PROGRAMS = ['PAYCALC', 'TAXTABLE', 'EMPLOAD', 'SLIPRPT', 'LOANPOST', 'YEAREND'] as const;
const VERBS = ['MOVE', 'COMPUTE', 'READ', 'WRITE', 'ADD', 'IF'] as const;

export const ROW_COUNT = 100_000;

/** Row n of the table. Worked out when needed, so 100,000 rows cost no memory. */
export function rowAt(index: number) {
  const field = fields[(index * 7) % fields.length];
  return {
    line: index + 1,
    program: PROGRAMS[(index * 13) % PROGRAMS.length] ?? PROGRAMS[0],
    verb: VERBS[(index * 5 + Math.floor(index / 9)) % VERBS.length] ?? VERBS[0],
    field: field?.id ?? '',
  };
}
