# HME: modelagem hidrológica híbrida

Balanço agregado da bacia, todos os termos na mesma unidade (mm por intervalo):

$$\Delta S = P - ET - q + I - O$$

$S$ armazenamento (solo, aquíferos, reservatórios), $P$ precipitação, $ET$ evapotranspiração, $q$ escoamento, $I$ e $O$
transferências, captações e retornos quando relevantes e disponíveis. Nem todo resíduo é erro do modelo.

Conversão de vazão média $Q$ (m³/s) em lâmina diária numa bacia de área $A$ (km²), supondo média de 24 horas:

$$q = 86{,}4 \, \frac{Q}{A} \ \text{mm/dia}$$

## Sequência de modelos

| Família | Implementação candidata |
|---|---|
| Baselines | Persistência, climatologia, regressão |
| Conceitual | Reservatório de solo (capacidade $C$, armazenamento $S$, drenagem $k$); GR4J como referência a investigar |
| Tabular | LightGBM ou XGBoost com janelas antecedentes |
| Temporal | LSTM, GRU, TCN regionais |
| Híbrida | Correção residual aprendida e MC-LSTM (conservação de massa) |
| Grafo | Message passing dirigido em sub-redes validadas |

Tensor de entrada `[lote, janela, variáveis]`, atributos estáticos concatenados ou condicionando a rede, alvo `[lote, horizontes]`;
perda só sobre alvos observados elegíveis. Normalização, imputação e seleção de atributos ajustadas só no treino. Em bacias não
monitoradas, o modelo não recebe vazões que não existiriam no cenário. Restrições físicas avaliadas por ablação (E04), nunca
ajustadas olhando o teste. Hiperparâmetros com orçamento de computação, registrados no MLflow.
