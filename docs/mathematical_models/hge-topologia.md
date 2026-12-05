# HGE: topologia fluvial

<p align="center"><img src="../figuras/topologia.png" alt="Sub-bacias A e B convergem numa confluência, seguem pelo trecho C até a estação, no sentido do escoamento" width="70%"></p>

Grafo dirigido: nós são sub-bacias, trechos e estações; arestas indicam escoamento a jusante, com comprimento, área contribuinte,
tempo de trânsito estimado, origem e indicador de qualidade. **A topologia é uma propriedade física aproximada, não uma relação
inferida da correlação entre séries.**

* Vínculo estação-trecho verificado por área de drenagem, posição e conectividade (HydroSHEDS); distância euclidiana isolada não
  basta, porque uma estação perto do rio no mapa pode estar no afluente errado.
* Ordenação topológica quando o subgrafo é acíclico; bifurcações, canais artificiais, reservatórios e ciclos são tratados à parte
  e nunca eliminados sem registro.
* Consulta a montante por travessia com cache de sub-redes, $O(V + E)$; CSR e índices de bacia comparados com estruturas de
  referência em redes grandes.

**GNN fluvial (depois):** mensagens no sentido do escoamento, respeitando disponibilidade e atraso de trânsito. Informação de
jusante conhecida só depois da emissão é vazamento.

**Avaliação (E07):** sem topologia × grafo fluvial validado.
