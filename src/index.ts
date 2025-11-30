class FilaCircular {
  private elementos: Array<number | undefined>;
  private capacidade: number;
  private inicio: number;
  private fim: number;
  private tamanho: number;

  constructor() {
    this.capacidade = 5;
    this.elementos = new Array(this.capacidade);
    this.inicio = 0;
    this.fim = 0;
    this.tamanho = 0;
  }

  filaCheia() {
    return this.tamanho === this.capacidade;
  }

  estaVazio() {
    return this.tamanho === 0;
  }

  addFinal(numero: number) {
    if (this.filaCheia()) {
      alert("A fila está cheia");
      return;
    }

    this.elementos[this.fim] = numero;
    this.fim = (this.fim + 1) % this.capacidade;
    this.tamanho++;
    this.exibir();
  }

  remover(): number | null {
    if (this.estaVazio()) {
      alert("A fila está vazia");
      return null;
    }

    let elemento = this.elementos[this.inicio];
    this.elementos[this.inicio] = undefined;
    this.inicio = (this.inicio + 1) % this.capacidade;
    this.tamanho--;

    this.exibir();
    return elemento ?? null;
  }

  verificarInicio() {
    if (this.estaVazio()) {
      alert("A fila está vazia");
      return null;
    }

    alert(`Início da fila: ${this.elementos[this.inicio]}`);
    return this.elementos[this.inicio]!;
  }

  exibir() {
    let valores: (number | undefined)[] = [];

    for (let i = 0; i < this.tamanho; i++) {
      valores.push(this.elementos[(this.inicio + i) % this.capacidade]);
    }

    alert(`Fila lógica: [${valores.join(", ")}]`);
    alert(`Início: ${this.inicio}, Fim: ${this.fim}, tamanho: ${this.tamanho}`);
  }

  quantidadeElementos() {
    alert(`Quantidade de elementos: ${this.tamanho}`);
    return this.tamanho;
  }

  capacidadeMax() {
    alert(`Capacidade máxima: ${this.capacidade}`);
    return this.capacidade;
  }

  disponivelInserir() {
    let disponivel = this.capacidade - this.tamanho;
    alert(`Ainda podem ser inseridos: ${disponivel} elementos`);
    return disponivel;
  }
}

let fila : FilaCircular = new FilaCircular()

fila.addFinal(10);
fila.addFinal(20);
fila.addFinal(30);

fila.remover(); // remove 10

fila.verificarInicio();     // retorna 20
fila.quantidadeElementos(); // retorna 2
fila.disponivelInserir();   // retorna 3