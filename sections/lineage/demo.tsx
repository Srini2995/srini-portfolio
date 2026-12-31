'use client';

import { Handle, Position, ReactFlow, type Edge, type Node, type NodeProps } from '@xyflow/react';
import '@xyflow/react/dist/base.css';
import { useState } from 'react';
import { useDemoCommands } from '@/lib/assistant/bridge';
import {
  fields,
  flowId,
  flows,
  program,
  sourcesOf,
  traceBack,
  type FieldKind,
} from '@/lib/lineage';
import styles from './lineage.module.css';

const kindNames: Record<FieldKind, string> = {
  file: 'Input file',
  table: 'Lookup table',
  working: 'Worked out',
  report: 'On the payslip',
};

type FieldNode = Node<
  { kind: FieldKind; lit: boolean; picked: boolean; pick: (id: string) => void },
  'field'
>;

const NODE_WIDTH = 150;
const NODE_HEIGHT = 58;

function FieldBox({ id, data }: NodeProps<FieldNode>) {
  return (
    <button
      type="button"
      className={styles.node}
      data-kind={data.kind}
      data-lit={data.lit}
      aria-pressed={data.picked}
      onClick={() => data.pick(id)}
    >
      <Handle type="target" position={Position.Left} isConnectable={false} />
      <b>{id}</b>
      <span>{kindNames[data.kind]}</span>
      <Handle type="source" position={Position.Right} isConnectable={false} />
    </button>
  );
}

const nodeTypes = { field: FieldBox };
const known = new Set(fields.map((field) => field.id));

/** Splits a line into plain text and field names. */
const words = program.map((line) => line.split(/([A-Z]+(?:-[A-Z]+)+)/));

export default function LineageGraph() {
  const [picked, setPicked] = useState('WS-NET-PAY');
  useDemoCommands('lineage', (command) => setPicked(command.field));
  const trace = traceBack(picked);
  const sources = sourcesOf(trace);

  const nodes: FieldNode[] = fields.map(({ id, kind, x, y }) => ({
    id,
    type: 'field',
    position: { x, y },
    width: NODE_WIDTH,
    height: NODE_HEIGHT,
    data: { kind, lit: trace.fields.has(id), picked: id === picked, pick: setPicked },
  }));

  const edges: Edge[] = flows.map((flow) => {
    const id = flowId(flow);
    const lit = trace.flows.has(id);
    return {
      id,
      source: flow.from,
      target: flow.to,
      animated: lit,
      className: lit ? styles.edgeLit : styles.edge,
      zIndex: lit ? 1 : 0,
    };
  });

  return (
    <div className={styles.bench}>
      <div className={styles.terminal}>
        <p className={styles.terminalBar}>PAYCALC.CBL</p>
        <div role="group" aria-label="Program. Pick a field to trace it" className={styles.code}>
          {words.map((parts, line) => (
            <p key={program[line]} className={styles.codeLine}>
              {parts.map((part, index) =>
                known.has(part) ? (
                  <button
                    // The program never changes, so the position is a safe key.
                    // oxlint-disable-next-line react/no-array-index-key
                    key={index}
                    type="button"
                    className={styles.field}
                    data-lit={trace.fields.has(part)}
                    aria-pressed={part === picked}
                    onClick={() => setPicked(part)}
                  >
                    {part}
                  </button>
                ) : (
                  part
                ),
              )}
            </p>
          ))}
        </div>
      </div>

      <div className={styles.graphSide}>
        <div className={styles.graphScroll}>
          <div className={styles.graph}>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              fitView
              fitViewOptions={{ padding: '20px' }}
              minZoom={0.2}
              nodesDraggable={false}
              nodesConnectable={false}
              nodesFocusable={false}
              edgesFocusable={false}
              elementsSelectable={false}
              panOnDrag={false}
              zoomOnScroll={false}
              zoomOnPinch={false}
              zoomOnDoubleClick={false}
              preventScrolling={false}
              aria-label="Data lineage graph"
            />
          </div>
        </div>
        <p role="status" className={styles.answer}>
          {sources.length === 1 && sources[0] === picked ? (
            <>
              <b>{picked}</b> is where the trail starts.
            </>
          ) : (
            <>
              <b>{picked}</b> comes from{' '}
              {sources.map((source, index) => (
                <span key={source} className={styles.source}>
                  {source}
                  {index < sources.length - 1 ? ', ' : '.'}
                </span>
              ))}
            </>
          )}
        </p>
      </div>
    </div>
  );
}
