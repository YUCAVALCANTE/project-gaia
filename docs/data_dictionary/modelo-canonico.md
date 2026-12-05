# Modelo canônico

Observações e resultados modelados ficam em tabelas separadas: valor inferido nunca é gravado como medição.

| Entidade | Campos principais |
|---|---|
| Station | `station_id`, `source_id`, `geometry`, `valid_from` |
| Catchment | `basin_id`, `polygon`, `area_km2`, `version` |
| RiverReach | `reach_id`, `upstream_id`, `downstream_id`, `length` |
| Observation | `station_id`, `variable`, `interval`, `value`, `unit`, `flags` |
| WeatherGrid | `product`, `tile`, `valid_time`, `issue_time`, `version` |
| ForecastRun | `run_id`, `commit`, `model_id`, `snapshot`, `issued_at` |
| ForecastValue | `basin_id`, `horizon`, `quantile`, `flow`, `exceedance` |
| FloodExtent | `geometry/raster`, `method`, `valid_time`, `confidence` |
| EvidenceBundle | `source hashes`, `assumptions`, `metrics`, `caveats` |

**Granularidade de uma observação:** `station_id`, `variable_id`, `interval_start`, `interval_end`, `value`, `unit`,
`quality_flag`, `source_version`, `available_at`, `ingested_at`. Identidade de estação com namespace institucional; mudanças de
local, equipamento e curva-chave têm validade temporal própria.

## Fontes

| Fonte | Uso / restrição |
|---|---|
| CAMELS-BR | 897 bacias selecionadas, 65 atributos; versão atual com 4.025 estações de vazão e 11.853 pluviômetros (estação ≠ bacia completa) |
| CABra | 735 bacias, 1980–2010; compartilha estações com o CAMELS-BR |
| ANA HidroWeb | Cota, vazão, chuva; autenticação e consistência |
| Cemaden | Chuva; cobertura variável e atribuição |
| SACE | Níveis e contexto dos sistemas de alerta; verificar arquivo |
| ERA5-Land | Reanálise horária; não é previsão |
| IMERG | Precipitação satelital; versão e latência controladas |
| GloFAS reforecasts | Comparação com previsões arquivadas; acesso sob solicitação |
| HydroSHEDS | Bacias e trechos |
| MapBiomas | Uso da terra por ano e coleção |
| IBGE Censo 2022 | População agregada por setor (referência censitária, não população presente na cheia) |
