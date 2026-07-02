class Tarefa {
  titulo: string;
  descricao: string;
  dataCriacao: Date;

  constructor(tituloInput: string, descricaoInput: string) {
    this.titulo = tituloInput;
    this.descricao = descricaoInput;
    this.dataCriacao = new Date();
  }
}

const addTarefaBtn = document.getElementById('addTarefaBtn') as HTMLButtonElement;
addTarefaBtn.addEventListener('click', addTarefa);

const lista: Tarefa[] = [];

function addTarefa() {
  const tituloInput = document.getElementById('tituloInput') as HTMLInputElement;
  if (tituloInput.value === "") {
    return;
  }
  const descricaoInput = document.getElementById('descricaoInput') as HTMLInputElement;
  const novaTarefa = new Tarefa(tituloInput.value, descricaoInput.value);

  lista.push(novaTarefa);

  tituloInput.value = "";
  descricaoInput.value = "";
}