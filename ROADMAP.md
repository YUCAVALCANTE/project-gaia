# Roadmap

Plano de desenvolvimento individual em tempo parcial, de **janeiro a junho de 2029**, depois dos projetos Daedalus (jan–jun 2027),
Veritas (jul–dez 2027), Horizon (jan–jun 2028) e Argus (jul–dez 2028). O horizonte de doze meses é indicativo: os três primeiros meses tratam da
viabilidade de dados e baselines, e o resto depende dos *gates*. A expansão para exposição não é requisito para o motor de
previsão ter valor científico.

<p align="center"><img src="docs/figuras/cronograma.png" alt="Cronograma de 12 meses: pesquisa e dados, topologia e baselines, modelagem híbrida, previsão e calibração, exposição experimental, API e publicação" width="85%"></p>

| Gate | Exige |
|---|---|
| G1 | Dados elegíveis |
| G2 | Avaliação temporal sem vazamento |
| G3 | Comparação e incerteza documentadas |
| G4 | Observações espaciais independentes para exposição |

Falhas podem resultar em revisão ou redução de escopo, sem obrigação de liberar um módulo não validado.

## Releases

### v0.1 Foundation · jan 2029

**Critério de aceite:** Fontes, contratos, manifestos e relatório de qualidade (gate G1: dados elegíveis).

- [ ] Versão do CAMELS-BR fixada, termos de uso e manifesto com hashes
- [ ] Inventário de ANA, Cemaden, SACE, ERA5-Land, IMERG e GloFAS: acesso, credenciais, limites e latência
- [ ] Perfil de unidades, lacunas, datas e flags por bacia
- [ ] Revisão de literatura, inclusive em português e de instituições brasileiras

### v0.2 Hydro Data Engine · jan – fev 2029

**Critério de aceite:** Fusão por bacia com máscaras de ausência e disponibilidade temporal.

- [ ] Medallion: Bronze imutável, Silver canônico (observações, grades, geometrias), Gold (atributos, estados, previsões)
- [ ] Média de chuva por bacia ponderada pela área das células válidas, com cobertura espacial registrada
- [ ] available_at e ingested_at em toda observação; IMERG Early/Late/Final separados
- [ ] Controles Q01–Q07 sem imputação silenciosa

### v0.3 River Graph · fev 2029

**Critério de aceite:** Topologia fluvial validada.

- [ ] Grafo dirigido de sub-bacias, trechos e estações (HydroSHEDS)
- [ ] Vínculo estação-trecho por área de drenagem, posição e conectividade, não só distância
- [ ] Ordenação topológica, consulta a montante O(V+E) com cache e CSR
- [ ] Bifurcações, canais artificiais e reservatórios registrados, não removidos

### v0.4 Baseline · fev – mar 2029

**Critério de aceite:** Baselines sem vazamento (gate G2: avaliação temporal limpa).

- [ ] Persistência e climatologia sazonal (E01)
- [ ] Modelo conceitual de reservatório com balanço hídrico em mm/dia (E02)
- [ ] Modelo tabular (LightGBM/XGBoost) com janelas antecedentes
- [ ] Três regimes de avaliação separados e grupos de bacias congelados

### v0.5 Hybrid Modeling · mar – abr 2029

**Critério de aceite:** LSTM regional, MC-LSTM e ablações.

- [ ] LSTM/GRU/TCN regionais com atributos estáticos (E03)
- [ ] MC-LSTM e correção residual sobre o modelo conceitual (E04)
- [ ] Ablações: fonte de chuva, atributos estáticos, topologia (E05–E07)
- [ ] Bacias não vistas e lacunas reais estratificadas (E08–E09)

### v0.6 Probabilistic Forecast · mar – mai 2029

**Critério de aceite:** Distribuições calibradas por horizonte (gate G3).

- [ ] Regressão quantílica, ensembles e propagação de ensembles meteorológicos
- [ ] Calibração num período reservado, separado do teste final (E10)
- [ ] Probabilidade de excedência a partir da distribuição; avaliação por evento (POD/FAR/CSI)
- [ ] Comparação com GloFAS/reforecasts, se o alinhamento e o acesso permitirem (E11)

### v0.7 Exposure Research (condicional) · abr – mai 2029

**Critério de aceite:** Só com observações independentes de extensão inundada (gate G4).

- [ ] Área piloto com mapas de inundação de referência
- [ ] Curva-chave válida e modelo hidráulico ou aproximação empírica validada (HAND como referência)
- [ ] Interseção com setores censitários, com incerteza; exposição não é dano
- [ ] Se o gate falhar, o módulo é adiado sem afetar o resto

### v0.8 Developer Platform · mai – jun 2029

**Critério de aceite:** API, SDK e CLI.

- [ ] Gaia Core: biblioteca Python com contratos de domínio
- [ ] CLI de aquisição, validação e benchmarks
- [ ] API: basins, observations, forecasts, benchmarks, evidence, research-runs
- [ ] Assistente opcional (RAG + MCP) somente leitura

### v0.9 Workbench · jun 2029

**Critério de aceite:** Interface com incerteza e versão visíveis.

- [ ] Séries observadas e previstas, cobertura, incerteza e evidências
- [ ] Instante de emissão, versão do modelo, unidade, horizonte e origem da forçante sempre visíveis
- [ ] Sem indicador verde/vermelho que pareça alerta oficial
- [ ] Acessível: unidades, texto alternativo, sem depender de cor

### v1.0 Research Release · jun 2029

**Critério de aceite:** Benchmarks, artefatos e relatório.

- [ ] Tabelas pareadas por bacia, horizonte, evento e versão
- [ ] Model cards e data cards com populações excluídas
- [ ] Reprodução com versões, hashes e configuração
- [ ] Relatório de limitações e resultados negativos

## Research Sprint 01 (jan 2029)

**Pergunta:** um modelo regional chuva-vazão com atributos de bacias melhora a estimativa diária e a identificação de
excedências frente à persistência e à climatologia, numa amostra elegível do CAMELS-BR?

| ID | Tarefa | Entregável verificável |
|---|---|---|
| S01 | Fixar versão do CAMELS-BR | Versão e termos de uso registrados |
| S02 | Baixar arquivos reais | Hashes validados e manifesto |
| S03 | Perfilar os dados | Unidades, lacunas, datas e flags |
| S04 | Selecionar bacias | Grupos e protocolo congelados antes do treino |
| S05 | Construir janelas e baselines | Persistência, climatologia e modelo de referência |
| S06 | Avaliar | Vazão e excedência por horizonte |
| S07 | Publicar | Artefatos, erros e decisão go/no-go |

Recorte inicial de 20 a 50 bacias estratificadas, sujeito ao perfilamento. Se a cobertura for insuficiente, o sprint vira um
estudo de qualidade ou de simulação com chuva observada, e o relatório diz explicitamente que não houve validação de previsão
operacional.

## Publicações previstas

1. A engenharia dos dados hidrológicos: fusão, versões e disponibilidade.
2. A geometria das bacias: topologia e agregação espacial.
3. Aprendizado regional chuva-vazão: baselines e generalização.
4. Redes neurais e conservação de massa: modelagem híbrida e ablações.
5. A incerteza das cheias: calibração probabilística e extremos.
6. Gaia: infraestrutura aberta, reprodutibilidade e limites.

## Riscos

| Risco | Prob. / impacto | Mitigação |
|---|---|---|
| Lacunas e revisões | alta / alto | Versionar, perfilar, abster |
| Vazamento de chuva futura | alta / crítico | Separar regimes de avaliação |
| Estações mal vinculadas | média / alto | Área, topologia e revisão |
| Extremos raros | alta / alto | Avaliar eventos, incerteza e regimes |
| Reservatórios não observados | alta / alto | Estratificar e limitar escopo |
| Modelo sofisticado sem ganho | média / médio | Manter baselines |
| Exposição sem validação | alta / crítico | Gate independente (G4) |
| Interpretação como alerta | alta / crítico | Restrição de uso e linguagem |
| Mudança de API ou licença | média / alto | Snapshots e revisão |
| Custo computacional | média / alto | Recortes e perfilamento |
