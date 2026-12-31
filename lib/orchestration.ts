export type ServiceId = 'pickup' | 'customs' | 'cold' | 'warehouse' | 'linehaul' | 'delivery';

export interface Service {
  id: ServiceId;
  name: string;
  detail: string;
  days: number;
  /** A service that has to be bought as well. */
  needs?: ServiceId;
}

/** Listed in the order a shipment goes through them. */
export const services: readonly Service[] = [
  { id: 'pickup', name: 'Pickup', detail: 'Driver collects from the sender', days: 1 },
  { id: 'warehouse', name: 'Warehouse', detail: 'Sorted and stored', days: 1 },
  {
    id: 'cold',
    name: 'Cold storage',
    detail: 'Kept between 2 and 8 °C',
    days: 1,
    needs: 'warehouse',
  },
  { id: 'customs', name: 'Customs', detail: 'Papers checked and cleared', days: 2 },
  { id: 'linehaul', name: 'Long haul', detail: 'Main leg by road or sea', days: 4 },
  { id: 'delivery', name: 'Last mile', detail: 'Handed to the receiver', days: 1 },
];

/** Every shipment has to be collected, moved and delivered. */
export const required: readonly ServiceId[] = ['pickup', 'linehaul', 'delivery'];

export const fixedSets = {
  standard: ['pickup', 'warehouse', 'linehaul', 'delivery'],
  international: ['pickup', 'warehouse', 'customs', 'linehaul', 'delivery'],
  coldChain: ['pickup', 'warehouse', 'cold', 'customs', 'linehaul', 'delivery'],
} as const satisfies Record<string, readonly ServiceId[]>;

export type FixedSet = keyof typeof fixedSets;

export interface PlanState {
  mode: FixedSet | 'custom';
  chosen: readonly ServiceId[];
  note: string;
}

export type PlanAction = { type: 'useSet'; set: FixedSet } | { type: 'toggle'; id: ServiceId };

export const initialPlan: PlanState = {
  mode: 'standard',
  chosen: fixedSets.standard,
  note: '',
};

const byId = new Map(services.map((service) => [service.id, service]));
const nameOf = (id: ServiceId) => byId.get(id)?.name ?? id;

function inOrder(ids: ReadonlySet<ServiceId>): ServiceId[] {
  return services.filter((service) => ids.has(service.id)).map((service) => service.id);
}

export function planReducer(state: PlanState, action: PlanAction): PlanState {
  if (action.type === 'useSet') {
    return { mode: action.set, chosen: fixedSets[action.set], note: '' };
  }

  const { id } = action;
  const next = new Set(state.chosen);
  let note = '';

  if (next.has(id)) {
    if (required.includes(id)) {
      return { ...state, note: `${nameOf(id)} is part of every shipment, so it stays.` };
    }
    next.delete(id);
    for (const service of services) {
      if (service.needs === id && next.delete(service.id)) {
        note = `${service.name} needs ${nameOf(id).toLowerCase()}, so both were removed.`;
      }
    }
  } else {
    next.add(id);
    const needs = byId.get(id)?.needs;
    if (needs && !next.has(needs)) {
      next.add(needs);
      note = `${nameOf(id)} needs ${nameOf(needs).toLowerCase()}, so both were added.`;
    }
  }

  return { mode: 'custom', chosen: inOrder(next), note };
}

export function totalDays(chosen: readonly ServiceId[]): number {
  return chosen.reduce((sum, id) => sum + (byId.get(id)?.days ?? 0), 0);
}

export function chosenServices(chosen: readonly ServiceId[]): Service[] {
  return services.filter((service) => chosen.includes(service.id));
}
