export type DomainEvent<TPayload = Record<string, unknown>> = {
  eventId: string;
  eventType: string;
  occurredAt: string;
  correlationId: string;
  version: number;
  payload: TPayload;
};