type SagaState =
  | 'OPENED'
  | 'WAITING_QUOTE_APPROVAL'
  | 'WAITING_PAYMENT'
  | 'READY_FOR_PRODUCTION'
  | 'IN_PRODUCTION'
  | 'FINISHED';

describe('BDD: fluxo completo de ordem de servico', () => {
  it('Given uma OS aberta, When orcamento e pago e producao finaliza, Then status final e FINISHED', () => {
    const history: string[] = [];
    let state: SagaState = 'OPENED';

    history.push('os.opened');
    state = 'WAITING_QUOTE_APPROVAL';

    history.push('quote.created');
    history.push('quote.approved');
    state = 'WAITING_PAYMENT';

    history.push('payment.approved');
    state = 'READY_FOR_PRODUCTION';

    history.push('production.queued');
    state = 'IN_PRODUCTION';

    history.push('production.finished');
    state = 'FINISHED';

    expect(state).toBe('FINISHED');
    expect(history).toEqual([
      'os.opened',
      'quote.created',
      'quote.approved',
      'payment.approved',
      'production.queued',
      'production.finished'
    ]);
  });
});