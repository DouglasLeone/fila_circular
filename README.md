# 🌀 FilaCircular

A classe **FilaCircular** implementa uma fila circular com capacidade fixa.  
Ela usa um array estático e dois ponteiros — **início** e **fim** — que avançam de forma circular com aritmética modular.

Esse tipo de estrutura é ideal para uso em buffers, filas de processamento e situações onde há limitação de memória.

---

## ✨ Funcionalidades

| Método | Descrição |
|--------|-----------|
| `addFinal(numero)` | Insere um elemento no final da fila |
| `remover()` | Remove e retorna o elemento do início |
| `verificarInicio()` | Retorna o valor do primeiro elemento da fila |
| `filaCheia()` | Verifica se a fila está cheia |
| `estaVazio()` | Verifica se a fila está vazia |
| `quantidadeElementos()` | Retorna o número de elementos armazenados |
| `capacidadeMax()` | Retorna a capacidade máxima da fila |
| `disponivelInserir()` | Informa quantos elementos ainda podem ser inseridos |
| `exibir()` | Mostra o estado atual da fila |

Capacidade padrão: **5 elementos**.

---

# 📦 Exemplo de Uso

```ts
import { FilaCircular } from "./FilaCircular";

let fila = new FilaCircular();

fila.addFinal(10);
fila.addFinal(20);
fila.addFinal(30);

fila.remover(); // remove 10

fila.verificarInicio();     // retorna 20
fila.quantidadeElementos(); // retorna 2
fila.disponivelInserir();   // retorna 3
