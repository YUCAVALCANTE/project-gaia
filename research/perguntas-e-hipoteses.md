# Perguntas e hipóteses

## Pergunta central

Em que medida uma arquitetura aberta, baseada em fusão espaço-temporal, modelagem hidrológica híbrida e previsão probabilística,
consegue antecipar excedências de vazão em bacias brasileiras utilizando dados reais, preservando a rastreabilidade e avaliando a
generalização para bacias não observadas no treinamento?

## Hipóteses

| ID | Hipótese |
|---|---|
| H1 | Modelos regionais com atributos estáticos e estados antecedentes superam persistência e climatologia em horizontes úteis |
| H2 | Restrições de balanço hídrico reduzem violações físicas, mas não garantem melhoria de erro |
| H3 | Informações meteorológicas complementares melhoram o desempenho em relação a uma única fonte |
| H4 | Calibração aproxima probabilidades previstas das frequências observadas, sem necessariamente elevar a resolução |
| H5 | A topologia fluvial agrega valor em sub-redes com observações a montante e tempos de trânsito verificáveis |

## Perguntas secundárias

| ID | Pergunta |
|---|---|
| RQ01 | Qual a cobertura e qualidade efetiva por bacia e período? |
| RQ02 | Qual método melhora previsões em bacias conhecidas? |
| RQ03 | O ganho permanece em bacias e anos não vistos? |
| RQ04 | Como a latência de cada fonte altera o desempenho? |
| RQ05 | Como a incerteza muda por horizonte e regime? |
| RQ06 | Qual o valor incremental da topologia e da restrição física? |
| RQ07 | Em quais condições é possível estimar exposição territorial? |

## Experimentos

| ID | Experimento |
|---|---|
| E01 | Persistência × climatologia sazonal |
| E02 | Modelo conceitual × modelo tabular |
| E03 | Modelo tabular × LSTM regional |
| E04 | LSTM × modelo com conservação de massa |
| E05 | Uma fonte de chuva × fusão de fontes |
| E06 | Atributos estáticos presentes × ausentes |
| E07 | Sem topologia × grafo fluvial validado |
| E08 | Bacias conhecidas × grupos não vistos |
| E09 | Dados completos × lacunas reais estratificadas |
| E10 | Previsões brutas × calibradas |
| E11 | Comparador GloFAS/GRRR, se alinhamento e acesso permitirem |

## Protocolo

Recorte estratificado de 20 a 50 bacias (meta sujeita ao perfilamento), critérios congelados antes do treino; reservatórios e
interferências humanas estratificados, não excluídos depois de medir o erro. Treino 1985–2000, validação 2001–2005, teste
2006–2010, se os dados sustentarem. Teste espacial por grupos de bacias, com bacias aninhadas ou adjacentes no mesmo grupo.
Hiperparâmetros e limiares nunca ajustados no teste. Três regimes de avaliação separados: simulação com forçante observada,
previsão só com informação antecedente e previsão com meteorologia arquivada na emissão.

Dimensionamento teórico: 897 bacias × 30 anos × 365 dias ≈ 9,8 milhões de pares bacia-dia antes de lacunas (capacidade, não
contagem de dados ingeridos).
