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
addTarefaBtn.addEventListener('click', renderizar);

const lista: Tarefa[] = [];

function addTarefa(): void {
  const tituloInput = document.getElementById('tituloInput') as HTMLInputElement;
  if (tituloInput.value === "") {
    return;
  }
  const descricaoInput = document.getElementById('descricaoInput') as HTMLInputElement;
  const novaTarefa = new Tarefa(tituloInput.value, descricaoInput.value);

  lista.push(novaTarefa);
  console.log(lista)

  tituloInput.value = "";
  descricaoInput.value = "";
}

function renderizar(): void {
  const listaHtml = document.getElementById('listaHtml') as HTMLDivElement;
  listaHtml.innerHTML = "";

  lista.forEach((Tarefa) => {
    const li = document.createElement('li');
    li.innerHTML = `${Tarefa.titulo} ${Tarefa.descricao} ${Tarefa.dataCriacao}`;    
    listaHtml.appendChild(li);
  });
}