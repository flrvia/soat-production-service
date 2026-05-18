import { HealthController } from '../../src/health.controller';

describe('HealthController', () => {
  it('returns service health', () => {
    const controller = new HealthController();

    expect(controller.check()).toEqual({
      service: 'soat-production-service',
      status: 'ok'
    });
  });
});