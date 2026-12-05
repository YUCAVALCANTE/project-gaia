# Arquitetura

<p align="center"><img src="docs/figuras/arquitetura.png" alt="Arquitetura lógica" width="80%"></p>

A primeira implementação é um **monólito modular em Python**, com domínio, armazenamento, processamento e interface separados.
Cada motor tem entrada e saída versionadas, para comparar implementações sem mudar o contrato. Processamento distribuído (Dask)
só entra quando o perfilamento mostrar necessidade; sem Kubernetes nem Kafka no MVP. O motor de exposição depende de produtos de
inundação validados e **não roda automaticamente a partir de qualquer previsão de vazão**.

## Camadas de dados (Medallion)

<p align="center"><img src="docs/figuras/medallion.png" alt="Bronze, silver, gold e artefatos de pesquisa" width="60%"></p>

| Camada | Conteúdo |
|---|---|
| **Bronze** | Respostas e arquivos originais, licença, instante de aquisição, checksum e versão; sem correção destrutiva |
| **Silver** | Unidades, calendários, geometrias, coordenadas, códigos de estação, flags e intervalos normalizados |
| **Gold** | Atributos por bacia, janelas elegíveis, grafos, previsões, métricas e pacotes de evidência |

Tabulares em Parquet; matriciais em Zarr ou NetCDF; geometrias com CRS e datum registrados. Atualizações tardias geram novas
versões. Um benchmark deve ser reconstruível com a versão exata das fontes, ou dizer por que não é mais.

## Módulos (`src/gaia/`)

| Módulo | Responsabilidade |
|---|---|
| `domain` | Station, Catchment, RiverReach, Observation, WeatherGrid, ForecastRun, ForecastValue, FloodExtent, EvidenceBundle |
| `ingestion` | Conectores (CAMELS-BR, CABra, ANA, Cemaden, ERA5-Land, IMERG, HydroSHEDS) com manifesto |
| `quality` | Controles Q01–Q07 e disponibilidade temporal |
| `fusion` | **HDFE**: agregação espacial por bacia e fusão de fontes |
| `graph` | **HGE**: topologia fluvial e consultas a montante |
| `hydrology` | **HME**: baselines, modelo conceitual, LSTM regional e MC-LSTM |
| `forecast` | **PFE**: quantis, ensembles, calibração e excedência |
| `exposure` | **ERE**: extensão inundada e exposição, condicionada a validação |
| `evaluation` | Regimes de avaliação, E01–E11 e métricas |
| `api` / `cli` | Interfaces |
| `mcp` | Ferramentas de leitura para o assistente opcional |

## Contratos entre motores

* **HDFE → HME:** snapshot com janelas de variáveis, máscaras de ausência, atributos e instante de emissão.
* **HGE:** subgrafos versionados com metadados de validade.
* **PFE:** recebe previsões brutas ou ensembles e devolve distribuições calibradas.
* **ERE:** exige uma camada espacial validada e identificada.

Observações e resultados modelados ficam separados: valor inferido nunca é gravado como medição. Uma previsão tem chave composta
por modelo, execução, bacia, emissão e horizonte; uma execução tem vínculo imutável com datasets, parâmetros, commit e ambiente.
Quando o contrato de entrada não é cumprido, a previsão não é publicada e a razão da abstenção volta em formato estruturado.

## API proposta

| Endpoint | Resposta esperada |
|---|---|
| `GET /basins/{id}` | Geometria, área, atributos e fontes |
| `GET /observations` | Série real, flags, unidade e disponibilidade |
| `GET /forecasts/{run_id}` | Quantis, horizonte e condição de validade |
| `GET /benchmarks/{id}` | Métricas, protocolo e artefatos |
| `GET /evidence/{id}` | Manifesto e limitações |
| `POST /research-runs` | Execução autorizada e limitada |

Exemplo de design (não implementado): `gaia forecast --snapshot <id> --model <id> --as-of <timestamp> --horizon 7`.

## Camada auxiliar: LLM, RAG e MCP

<p align="center"><img src="docs/figuras/assistente.png" alt="Pesquisador, assistente com ferramentas autorizadas, RAG de documentação e metodologia, MCP de consultas e experimentos, Gaia Core com resultados versionados, resposta citada ou abstenção" width="55%"></p>

A LLM **não calcula vazões, probabilidades nem rotas de evacuação**. O RAG recupera documentação, dicionário, ADRs, artigos e
protocolos, cita as fontes e separa observação de estimativa. O MCP oferece consultas de leitura e, no máximo, submissão de
experimentos a uma fila autorizada com limite de recursos. O assistente não tem acesso a segredos e não pode emitir avisos
públicos nem alterar limiares.

## Stack

| Camada | Ferramentas candidatas |
|---|---|
| Séries | Polars, DuckDB, PyArrow, Parquet |
| Raster e cubos | Xarray, Zarr, NetCDF, Dask |
| Geoprocessamento | GeoPandas, Rasterio, PyProj, PostGIS |
| Modelagem | PyTorch, NeuralHydrology, scikit-learn |
| Serviço | FastAPI, Pydantic, PostgreSQL |
| Qualidade | pytest, MLflow, OpenTelemetry, Docker, GitHub Actions |
