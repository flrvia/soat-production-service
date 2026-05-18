# soat-production-service

Servico de Execucao e Producao: fila, diagnostico, reparo e finalizacao da OS.

## Responsabilidades

- Persistir somente seus proprios dados.
- Expor REST apenas para operacoes do proprio contexto.
- Publicar e consumir eventos RabbitMQ para a Saga.
- Manter cobertura minima de 80%.
- Fazer deploy independente em Kubernetes.

## Banco

postgresql. Nenhum outro servico deve acessar este banco diretamente.

## Executar local

`powershell
docker compose up -d
npm install
npm run start:dev
`

## Saga

Consulte MICROSERVICES-REFATORACAO.md no repositorio original para o fluxo completo e compensacoes.