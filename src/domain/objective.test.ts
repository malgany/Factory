import { describe, expect, it } from 'vitest';

import { deliveriesLabel, lossesLabel } from './objective';

describe('objetivo da fase', () => {
  it('descreve a meta de entregas', () => {
    expect(deliveriesLabel({ deliveries: 1 })).toBe('Entregue 1 caixa');
    expect(deliveriesLabel({ deliveries: 12 })).toBe('Entregue 12 caixas');
  });

  it('descreve o limite de perdas antes da simulação', () => {
    expect(lossesLabel({ deliveries: 8 }, 0, false)).toBe('Perdas sem limite');
    expect(lossesLabel({ deliveries: 8, maxLosses: 0 }, 0, false)).toBe('Não perca nenhuma');
    expect(lossesLabel({ deliveries: 8, maxLosses: 1 }, 0, false)).toBe('Pode perder 1');
    expect(lossesLabel({ deliveries: 8, maxLosses: 2 }, 0, false)).toBe('Pode perder até 2');
  });

  it('acompanha as perdas durante a simulação', () => {
    expect(lossesLabel({ deliveries: 8, maxLosses: 2 }, 1, true)).toBe('Perdas: 1 de 2');
    expect(lossesLabel({ deliveries: 8, maxLosses: 0 }, 0, true)).toBe('Não perca nenhuma');
  });
});
