# ADR 0001: Monólito modular em Python

- **Status:** aceita (concepção, v0.1)
- **Data:** 2026-12-05

## Contexto

Projeto individual de pesquisa com dados científicos e geoespaciais; distribuição prematura só aumentaria a operação.

## Decisão

Um pacote Python com contratos versionados entre motores. Dask, Go ou Rust só depois de perfilamento que mostre o gargalo; sem Kubernetes nem Kafka no MVP.

## Consequências

Reprodução simples; os contratos permitem trocar implementações.
