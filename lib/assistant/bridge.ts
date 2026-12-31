import { useEffect, useEffectEvent } from 'react';
import type { Market } from '@/lib/markets';
import type { FixedSet } from '@/lib/orchestration';
import type { QuoteInput } from '@/lib/quote';

/** What the assistant can ask each home page demo to do. */
export interface DemoCommands {
  insurance: Partial<QuoteInput>;
  rewards: { market: Market };
  logistics: { set: FixedSet };
  lineage: { field: string };
}

export type DemoName = keyof DemoCommands;

type Handler = (command: never) => void;

const handlers = new Map<DemoName, Handler>();
const waiting = new Map<DemoName, unknown>();

/** Runs now if the demo is ready. Otherwise the command waits until the demo has loaded. */
export function sendToDemo<Name extends DemoName>(name: Name, command: DemoCommands[Name]) {
  const handler = handlers.get(name) as ((command: DemoCommands[Name]) => void) | undefined;
  if (handler) handler(command);
  else waiting.set(name, command);
}

/** A demo calls this to accept commands. */
export function useDemoCommands<Name extends DemoName>(
  name: Name,
  run: (command: DemoCommands[Name]) => void,
) {
  const handle = useEffectEvent(run);

  useEffect(() => {
    const handler = (command: DemoCommands[Name]) => handle(command);
    handlers.set(name, handler as Handler);
    if (waiting.has(name)) {
      const command = waiting.get(name) as DemoCommands[Name];
      waiting.delete(name);
      handler(command);
    }
    return () => {
      handlers.delete(name);
    };
  }, [name]);
}
