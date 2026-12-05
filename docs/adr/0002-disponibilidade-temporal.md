# ADR 0002: Uma observação só entra se estava disponível na emissão

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

Reanálises, IMERG Final e séries revisadas não existiam no momento de uma previsão histórica; usá-las infla o desempenho.

## Decisão

Toda observação tem available_at e ingested_at; só entra numa previsão emitida em t se available_at ≤ t. Sem registro confiável de publicação, a avaliação é rotulada como retrospectiva idealizada ou usa latência conservadora documentada. Três regimes de avaliação ficam separados.

## Consequências

Resultados piores e honestos; nenhuma simulação apresentada como previsão operacional.
