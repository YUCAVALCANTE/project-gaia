# PFE: previsão probabilística

<p align="center"><img src="../figuras/previsao.png" alt="Estado conhecido na emissão e previsão meteorológica arquivada alimentam o modelo chuva-vazão com propagação fluvial, distribuição por horizonte, calibração em validação, e terminam em probabilidade de excedência ou abstenção" width="70%"></p>

Probabilidade de a vazão exceder o limiar $u$ no horizonte $h$, dada só a informação disponível na emissão $t$:

$$p_h = \Pr\left(Q_{t+h} > u \mid \mathcal{I}_t\right)$$

Estimada a partir da distribuição preditiva, nunca de uma mediana só. Estratégias: regressão quantílica, ensembles de modelos e
propagação de ensembles meteorológicos; quantis cruzados corrigidos ou prevenidos. Intervalos de métodos diferentes não são
somados sem fundamento estatístico. Calibração num período reservado, separado do teste final.

**Cada previsão contém:** bacia, emissão, horizonte, instante válido, versão do modelo, forçante, quantis, limiar, cobertura dos
dados e condição de abstenção.

## Hidrogramas e extremos

<p align="center"><img src="../figuras/hidrograma.png" alt="Figura ilustrativa: histórico, mediana prevista, intervalo e limiar hipotético em unidades arbitrárias" width="70%"></p>

Além do erro médio: magnitude e atraso do pico, duração acima do limiar e volume excedente. Previsão diária não localiza com
precisão o pico de um evento subdiário. Limiares do MVP são quantis de vazão do treino; cheia de dois anos exige método próprio e
avaliação de não estacionariedade. **Nenhum limiar experimental é rotulado como alerta oficial.**

Eventos: dias consecutivos acima do limiar, janela de associação entre previsto e observado fixada antes do teste, acertos,
omissões e falsos alarmes; um evento não é contado repetidamente.

## Métricas

| Métrica | Uso |
|---|---|
| MAE / RMSE | Erro em unidade física, por horizonte |
| NSE / KGE | Qualidade hidrológica relativa (não intercambiáveis, Knoben et al. 2019) |
| Peak error | Magnitude e tempo do pico |
| POD / FAR / CSI | Detecção, falsos alarmes e acertos críticos |
| Brier / CRPS | Qualidade probabilística |
| Pinball loss | Erro de quantis |
| Coverage / width | Calibração e nitidez do intervalo |

$$NSE = 1 - \frac{\sum (Q_{obs} - Q_{pred})^2}{\sum (Q_{obs} - \overline{Q_{obs}})^2}$$

Séries constantes ou médias próximas de zero: métrica marcada como indefinida. Intervalos de confiança por bootstrap em blocos de
eventos ou grupos de bacias (dias autocorrelacionados não são independentes).
