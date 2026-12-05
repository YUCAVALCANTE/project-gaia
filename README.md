<p align="center"><img src="docs/figuras/capa.png" alt="Rede fluvial: duas sub-bacias convergem numa confluência, com um pluviômetro e um afluente sem dado tracejados, até uma estação em destaque, de onde sai a previsão" width="100%"></p>

<h1 align="center">Project Gaia</h1>

<p align="center"><b>Open Distributed Climate &amp; Hydrological Intelligence Engine</b><br>
Infraestrutura aberta de inteligência hidrológica: fusão espaço-temporal de dados, topologia fluvial, modelos híbridos e previsão probabilística de cheias em bacias brasileiras, com a incerteza explícita.</p>

<p align="center">
<img alt="status" src="https://img.shields.io/badge/status-proposta%20de%20pesquisa-5856d6">
<img alt="início" src="https://img.shields.io/badge/in%C3%ADcio-jan%2F2031-007aff">
<img alt="v1.0" src="https://img.shields.io/badge/v1.0-dez%2F2031-34c759">
<img alt="licença" src="https://img.shields.io/badge/licen%C3%A7a-Apache%202.0-8e8e93">
</p>

<p align="center"><a href="https://yucavalcante.com/project-gaia/"><b>Página do projeto</b></a> · <a href="ROADMAP.md">Roadmap</a> · <a href="ARCHITECTURE.md">Arquitetura</a> · <a href="research/proposta/Project_Gaia_v0.1.docx">Proposta técnica (v0.1)</a></p>

> **Status: proposta de pesquisa (v0.1, dez/2026).** Este repositório guarda a concepção, a arquitetura e o plano. Ainda não há implementação nem resultado. **O Gaia não é sistema oficial de alerta** nem instrumento validado para decisões de emergência; não substitui a Defesa Civil, o Cemaden, a ANA ou o SGB. O desenvolvimento começa em **janeiro de 2031**.

---

## O problema

A resposta de um rio a uma tempestade depende de quanto e onde choveu, da umidade antecedente do solo, da topografia, da cobertura da terra e do armazenamento. A mesma chuva produz cheias diferentes em bacias diferentes, ou na mesma bacia em outra estação do ano. Volume de chuva sozinho não explica cheia fluvial.

E há um problema de engenharia: estações têm lacunas e revisões, produtos de satélite têm resolução e latência diferentes, limites de bacia não coincidem com grades meteorológicas, e os modelos são sensíveis ao **momento em que cada informação ficou disponível**. Vazão, cota, área inundada, exposição e impacto são coisas diferentes, e passar de uma para a outra exige modelos e observações próprios.

> **Princípio central:** separar o que é observado, estimado e previsto; nunca usar chuva futura como se fosse conhecida na hora da previsão; e se abster quando o contrato de entrada não for cumprido.

## Pergunta central

> Em que medida uma arquitetura aberta de **fusão espaço-temporal**, **modelagem hidrológica híbrida** e **previsão probabilística** consegue antecipar excedências de vazão em bacias brasileiras com dados reais, preservando a rastreabilidade e avaliando a generalização para **bacias não vistas no treino**?

| Hipótese | O que testar |
|---|---|
| **H1 · regional** | Modelos regionais com atributos estáticos e estados antecedentes superam persistência e climatologia em horizontes úteis |
| **H2 · física** | Restrições de balanço hídrico reduzem violações físicas, mas não garantem menor erro |
| **H3 · fusão** | Fontes meteorológicas complementares melhoram o desempenho frente a uma única fonte |
| **H4 · calibração** | Calibração aproxima probabilidades previstas das frequências observadas, sem necessariamente aumentar a resolução |
| **H5 · topologia** | A rede fluvial agrega valor em sub-redes com observações a montante e tempos de trânsito verificáveis |

As sete perguntas secundárias (RQ01–RQ07) estão em [research/perguntas-e-hipoteses.md](research/perguntas-e-hipoteses.md). Conclusões negativas serão publicadas.

## Os cinco motores

<p align="center"><img src="docs/figuras/arquitetura.png" alt="Arquitetura: ANA/Cemaden, CAMELS-BR/CABra e meteorologia/satélites alimentam o HDFE; dele sai o HGE (topologia), que alimenta HME (balanço hídrico e modelos) e PFE (previsão probabilística); ambos chegam ao ERE (exposição e evidências), exposto por API/SDK/CLI e Hydro Intelligence Workbench" width="80%"></p>

| Motor | O que faz | Pasta |
|---|---|---|
| **HDFE** · Hydro Data Fusion Engine | Harmoniza estações e grades sem apagar diferenças entre fontes; média de chuva por bacia ponderada por área; ausência nunca vira zero | [`fusion/`](src/gaia/fusion) |
| **HGE** · Hydrograph Graph Engine | Grafo dirigido de sub-bacias, trechos e estações no sentido do escoamento; consulta a montante com cache | [`graph/`](src/gaia/graph) |
| **HME** · Hybrid Hydrology Modeling Engine | Persistência, climatologia e modelo conceitual primeiro; depois LSTM regional e MC-LSTM com conservação de massa | [`hydrology/`](src/gaia/hydrology) |
| **PFE** · Probabilistic Forecast Engine | Distribuições de vazão por horizonte, calibração e probabilidade de excedência, ou abstenção estruturada | [`forecast/`](src/gaia/forecast) |
| **ERE** · Exposure & Risk Evidence Engine | Só depois de validar a previsão: área inundável e setores censitários expostos, com incerteza; exposição não é dano | [`exposure/`](src/gaia/exposure) |

A matemática de cada motor está em [docs/mathematical_models/](docs/mathematical_models) e as decisões de arquitetura em [docs/adr/](docs/adr).

## Roadmap e prazos

Desenvolvimento individual em tempo parcial, de **janeiro a dezembro de 2031**. Os três primeiros meses são de viabilidade de dados e baselines; o resto depende de quatro *gates*:

| Gate | Exige |
|---|---|
| **G1** | Dados elegíveis |
| **G2** | Avaliação temporal sem vazamento |
| **G3** | Comparação e incerteza documentadas |
| **G4** | Observações espaciais independentes para exposição |

| Período | Release | Critério de aceite |
|---|---|---|
| jan – fev 2031 | **v0.1 Foundation** | Fontes, contratos, manifestos e relatório de qualidade (G1) |
| fev – mar 2031 | **v0.2 Hydro Data Engine** | Fusão por bacia com máscaras de ausência |
| mar – abr 2031 | **v0.3 River Graph** | Topologia fluvial validada |
| abr – mai 2031 | **v0.4 Baseline** | Persistência, climatologia e modelo conceitual sem vazamento (G2) |
| mai – jul 2031 | **v0.5 Hybrid Modeling** | LSTM regional, MC-LSTM e ablações |
| jun – set 2031 | **v0.6 Probabilistic Forecast** | Distribuições calibradas por horizonte (G3) |
| ago – out 2031 | **v0.7 Exposure Research** *(condicional)* | Só com observações independentes de inundação (G4) |
| out – nov 2031 | **v0.8 Developer Platform** | API, SDK e CLI |
| nov – dez 2031 | **v0.9 Workbench** | Interface com incerteza e versão visíveis |
| dez 2031 | **v1.0 Research Release** | Benchmarks, artefatos e relatório |

Detalhes e o primeiro sprint em [ROADMAP.md](ROADMAP.md). Cada release é um *milestone* no GitHub.

### Primeira entrega (Research Sprint 01, jan–fev 2031)

> Um modelo regional chuva-vazão com atributos de bacias melhora a estimativa diária e a identificação de excedências frente à persistência e à climatologia, numa amostra elegível do CAMELS-BR?

Versão do CAMELS-BR fixada, arquivos reais com hash, perfil de lacunas e flags, grupos de bacias congelados antes do treino e baselines avaliados por horizonte. Sem sensores em tempo real nessa etapa.

## Dados

| Fonte | Papel |
|---|---|
| [CAMELS-BR](https://doi.org/10.5281/zenodo.3709337) | 897 bacias com séries meteorológicas e 65 atributos ([artigo](https://doi.org/10.5194/essd-12-2075-2020)) |
| [CABra](https://zenodo.org/records/7612350) | 735 bacias, 1980–2010, comparação de atributos ([artigo](https://doi.org/10.5194/hess-25-3105-2021)) |
| [ANA HidroWeb](https://www.ana.gov.br/hidrowebservice/swagger-ui/index.html) | Cota, vazão e chuva |
| [Cemaden](https://mapainterativo.cemaden.gov.br/) | Pluviômetros |
| [ERA5-Land](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-land) / [IMERG](https://gpm.nasa.gov/data/imerg) | Reanálise e chuva por satélite, com versão e latência controladas |
| [HydroSHEDS](https://www.hydrosheds.org/products) | Bacias e trechos fluviais |
| [MapBiomas](https://brasil.mapbiomas.org/downloads/) / [IBGE Censo 2022](https://www.ibge.gov.br/estatisticas/sociais/populacao/22827-censo-demografico-2022.html) | Uso da terra e setores censitários (só na etapa de exposição) |
| [GloFAS](https://ewds.climate.copernicus.eu/datasets/cems-glofas-reforecast) / [Flood Hub](https://developers.google.com/flood-forecasting) | Comparadores externos, quando alinháveis |

Escopo inicial: **cheias fluviais em séries diárias**, horizonte de 1 a 7 dias a investigar. Fora do MVP: alertas públicos, enxurradas urbanas, deslizamentos, barragens, evacuação e perdas. Só dados reais; CAMELS-BR e CABra não são somados como amostras independentes sem deduplicação.

## Validação

<p align="center"><img src="docs/figuras/protocolo-validacao.png" alt="Treino no passado, validação em período posterior, teste com período e bacias reservados; ajuste só no treino, calibração e limiares só na validação, avaliação cega por evento, bacia e horizonte" width="70%"></p>

* **Três regimes separados:** simulação com chuva observada; previsão só com informação antecedente; previsão com meteorologia arquivada na data de emissão. Só o terceiro é desempenho operacional.
* **Divisão temporal e espacial:** treino 1985–2000, validação 2001–2005, teste 2006–2010 (se os dados sustentarem) e grupos de bacias não vistos; bacias aninhadas ficam no mesmo grupo.
* **Onze experimentos (E01–E11)**, de persistência × climatologia até comparação com GloFAS.
* **Métricas:** MAE/RMSE, NSE/KGE, erro de pico, POD/FAR/CSI, Brier, CRPS, pinball, cobertura e largura dos intervalos.

## Princípios

1. **Disponível na hora certa:** uma observação só entra numa previsão emitida em *t* se `available_at ≤ t`.
2. **Ausência não é zero:** lacuna, zero e dado duvidoso são estados diferentes; extremos plausíveis não são descartados.
3. **Baselines primeiro:** persistência, climatologia e modelo conceitual antes de qualquer rede neural.
4. **Incerteza é o produto:** distribuições por horizonte, nunca um número só; limiar experimental não é nível oficial de alerta.
5. **Exposição só com validação:** uma vazão alta não diz quais casas alagaram.
6. **Não é alerta:** sem semáforo verde/vermelho, sem instruções a moradores; em conflito com a informação oficial, vale a oficial.

## Estrutura

```
project-gaia/
├── research/          # pergunta, hipóteses, revisão de literatura, proposta técnica
├── docs/              # arquitetura, ADRs, modelos matemáticos, dicionário, página
├── configs/           # fontes, bacias, experimentos e limiares (declarativo)
├── src/gaia/          # pacote Python, um subpacote por domínio (ainda só a estrutura)
│   ├── domain/  ingestion/  quality/  fusion/  graph/  hydrology/
│   └── forecast/  exposure/  evaluation/  api/  cli/  mcp/
├── notebooks/  benchmarks/  apps/workbench/
├── tests/
└── data/              # fora do Git; só manifestos
```

## Stack prevista

Python · Polars · DuckDB · PyArrow/Parquet · Xarray · Zarr/NetCDF · Dask · GeoPandas · Rasterio · PyProj · PostGIS · SciPy · NetworkX · PyTorch · NeuralHydrology · scikit-learn · LightGBM · FastAPI · Pydantic · React · MapLibre · MLflow · OpenTelemetry · Docker · GitHub Actions

## Referências principais

* Chagas et al. (2020). [CAMELS-BR](https://doi.org/10.5194/essd-12-2075-2020). *Earth System Science Data*.
* Almagro et al. (2021). [CABra](https://doi.org/10.5194/hess-25-3105-2021). *Hydrology and Earth System Sciences*.
* Kratzert et al. (2018). [Rainfall–runoff modelling using LSTM networks](https://doi.org/10.5194/hess-22-6005-2018). *HESS*.
* Hoedt et al. (2021). [MC-LSTM: Mass-Conserving LSTM](https://proceedings.mlr.press/v139/hoedt21a.html). *ICML*.
* Nearing et al. (2024). [Global prediction of extreme floods in ungauged watersheds](https://doi.org/10.1038/s41586-024-07145-1). *Nature*.
* Knoben et al. (2019). [Inherent benchmark or not? Comparing NSE and KGE](https://doi.org/10.5194/hess-23-4323-2019). *HESS*.

Lista completa em [research/revisao-literatura.md](research/revisao-literatura.md).

---

Apache 2.0 (código próprio; dados e dependências têm licenças próprias) · Yury Cavalcante · [yucavalcante.com](https://yucavalcante.com) · [LinkedIn](https://www.linkedin.com/in/yucavalcante/)
