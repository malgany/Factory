import type { ContractGoal } from './types';

export function deliveriesLabel({ deliveries }: ContractGoal): string {
  return deliveries === 1 ? 'Entregue 1 caixa' : `Entregue ${deliveries} caixas`;
}

/** Describes the loss rule while building and the losses already used once the run starts. */
export function lossesLabel({ maxLosses }: ContractGoal, lost: number, active: boolean): string {
  if (maxLosses === undefined) return 'Perdas sem limite';
  if (maxLosses === 0) return 'Não perca nenhuma';
  if (active) return `Perdas: ${lost} de ${maxLosses}`;
  return maxLosses === 1 ? 'Pode perder 1' : `Pode perder até ${maxLosses}`;
}
