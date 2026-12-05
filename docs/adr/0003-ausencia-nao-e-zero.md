# ADR 0003: Ausência, zero e dado duvidoso são estados diferentes

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

Converter lacunas em zero de chuva ou vazão distorce balanços e eventos extremos.

## Decisão

Máscaras de ausência acompanham toda janela; extremos plausíveis são confrontados com registros independentes, nunca excluídos automaticamente; revisões preservam valores anteriores.

## Consequências

Modelos precisam lidar com máscaras; a qualidade fica visível.
