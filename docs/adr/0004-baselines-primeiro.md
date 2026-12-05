# ADR 0004: Baselines antes de redes neurais

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

Modelos sofisticados podem não superar persistência e climatologia, especialmente em bacias não vistas.

## Decisão

Persistência, climatologia sazonal e modelo conceitual são implementados e avaliados antes de LSTM, MC-LSTM e GNN, que só são adotados se superarem os baselines nos mesmos dados e horizontes.

## Consequências

Progresso mais lento no começo, com comparação justa.
