# ADR 0006: Exposição só com validação independente (gate G4)

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

Vazão alta não determina quais áreas alagaram; a passagem vazão → cota → extensão exige curva-chave e hidráulica.

## Decisão

O ERE só roda numa área com observações independentes de extensão inundada e método validado. População exposta por setor censitário é aproximação, e exposição não implica dano, vítima ou vulnerabilidade individual.

## Consequências

O módulo pode ser adiado sem afetar o valor da previsão de vazão.
