# HDFE: fusão de dados hidrológicos

<p align="center"><img src="../figuras/fusao-dados.png" alt="Pluviômetros, IMERG/ERA5-Land e vazão e cota passam por unidades, relógios e disponibilidade, interseção espacial e controle de qualidade, agregados por bacia com máscara de ausência, e terminam num snapshot point-in-time" width="70%"></p>

Precipitação média da bacia $B$ no intervalo $t$, ponderada pela área $a_i$ da interseção entre cada célula **válida** $i$ e o
polígono da bacia:

$$P_B(t) = \frac{\sum_i a_i \, P_i(t)}{\sum_i a_i}$$

A cobertura espacial ($\sum a_i$ válidas / área da bacia) é registrada à parte e pode bloquear o cálculo. Dado ausente nunca vira
zero. Quando sensores independentes divergem, os valores e os flags ficam guardados.

**Tempo:** a primeira versão é diária; produtos subdiários são agregados pelo intervalo efetivamente coberto, preservando o dia
hidrológico e o fuso de origem. Variantes IMERG Early, Late e Final têm latências e insumos diferentes e ficam separadas.

**Fusão:** média ponderada; depois correção de viés estimada só no treino; assimilação numa etapa posterior. Validação com
estações independentes sempre que possível (IMERG Final e reanálises podem compartilhar observações de referência).

## Qualidade

| Controle | Política |
|---|---|
| Q01 | Chave única por fonte, versão e intervalo |
| Q02 | Chuva e vazão não negativas quando fisicamente aplicável |
| Q03 | Ausência, zero e dado duvidoso distintos |
| Q04 | Unidades, CRS, datum e fuso obrigatórios |
| Q05 | Disponibilidade temporal anterior à emissão |
| Q06 | Cobertura espacial e temporal registrada |
| Q07 | Revisões preservam valores anteriores |
