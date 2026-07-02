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

function addTarefa(): void {
  const tituloInput = document.getElementById('tituloInput') as HTMLInputElement;
  if (tituloInput.value === "") {
    return;
  }
  const descricaoInput = document.getElementById('descricaoInput') as HTMLInputElement;
  const novaTarefa = new Tarefa(tituloInput.value, descricaoInput.value);

  lista.push(novaTarefa);
  console.log(lista)
  renderizar();

  tituloInput.value = "";
  descricaoInput.value = "";
}

function renderizar(): void {
  const listaHtml = document.getElementById('listaHtml') as HTMLDivElement;
  listaHtml.innerHTML = "";

  lista.forEach((Tarefa) => {
    const li = document.createElement('li');

    const titulo = document.createElement('div');
    titulo.textContent = `${Tarefa.titulo}`
    li.appendChild(titulo);

    const descricao = document.createElement('div');
    descricao.textContent = `${Tarefa.descricao}`
    li.appendChild(descricao);

    const dataCriacao = document.createElement('div');
    dataCriacao.textContent = `${Tarefa.dataCriacao}`
    li.appendChild(dataCriacao);
    
    const editarTarefaBtn = document.createElement('button');
    editarTarefaBtn.textContent = "Editar";
    editarTarefaBtn.addEventListener('click', editarTarefa);
    li.appendChild(editarTarefaBtn);

    const deletarTarefaBtn = document.createElement('button');
    deletarTarefaBtn.textContent = "Deletar";
    deletarTarefaBtn.addEventListener('click', () => {
      deletarTarefa(Tarefa);
    });
    li.appendChild(deletarTarefaBtn);

    listaHtml.appendChild(li);
  });
}

function editarTarefa(): void {

}

function deletarTarefa(tarefaADeletar: Tarefa): void {
  const index = lista.indexOf(tarefaADeletar);
  if (index > -1) {
    lista.splice(index, 1);
    renderizar();
  }
}