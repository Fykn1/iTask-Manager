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
const lista: Tarefa[] = [];

const tarefasContainer = document.getElementById('tarefasContainer') as HTMLDivElement;

const addTarefaBtn = document.getElementById('addTarefaBtn') as HTMLButtonElement;
addTarefaBtn.addEventListener('click', popUpAddTarefa);

function popUpAddTarefa(): void {
  const popUp = document.createElement('div');
  popUp.classList.add('popUp')
  popUp.innerHTML = `
    <input id="tituloInput" placeholder="Tarefa">
    <textarea id="descricaoInput" placeholder="Descrição (opcional)"></textarea>
    <div id="btnBox">
      <button id="cancelarBtn">Cancelar</button>
      <button id="salvarBtn">Salvar</button>
    </div>`;
  document.body.appendChild(popUp);

  const salvarBtn = document.getElementById('salvarBtn') as HTMLButtonElement;
  salvarBtn.addEventListener('click', () => {
    const valido = addTarefa();
    if (valido === true) {
      popUp.remove();
    }
  });

  const cancelarBtn = document.getElementById('cancelarBtn') as HTMLButtonElement;
  cancelarBtn.addEventListener('click', () => {
    popUp.remove();
  })
}

function addTarefa(): boolean {
  const tituloInput = document.getElementById('tituloInput') as HTMLInputElement;
  if (tituloInput.value === "") {
    return false;
  }
  const descricaoInput = document.getElementById('descricaoInput') as HTMLInputElement;
  const novaTarefa = new Tarefa(tituloInput.value, descricaoInput.value);

  lista.push(novaTarefa);
  console.log(lista);
  renderizar();

  tituloInput.value = "";
  descricaoInput.value = "";

  return true;
}

function renderizar(): void {
  const listaHtml = document.getElementById('listaHtml') as HTMLDivElement;
  listaHtml.innerHTML = "";

  lista.forEach((Tarefa) => {
    const tarefaBox = document.createElement('div');
    tarefaBox.classList.add('tarefaBox');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('checkbox');
    tarefaBox.appendChild(checkbox);


    const titulo = document.createElement('div');
    titulo.classList.add('titulo');
    titulo.textContent = `${Tarefa.titulo}`;
    tarefaBox.appendChild(titulo);

    const descricao = document.createElement('div');
    descricao.classList.add('descricao');
    descricao.textContent = `${Tarefa.descricao}`;
    tarefaBox.appendChild(descricao);

    const dataCriacao = document.createElement('div');
    dataCriacao.classList.add('dataCriacao');
    const dataFormatada = Tarefa.dataCriacao.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
    dataCriacao.textContent = dataFormatada;
    tarefaBox.appendChild(dataCriacao);
    
    const editarTarefaBtn = document.createElement('button');
    editarTarefaBtn.classList.add('editarTarefaBtn');
    editarTarefaBtn.innerHTML = `<img src="assets/edit-icon.svg" alt="edit-icon">`;
    editarTarefaBtn.addEventListener('click', editarTarefa);
    tarefaBox.appendChild(editarTarefaBtn);

    const deletarTarefaBtn = document.createElement('button');
    deletarTarefaBtn.classList.add('deletarTarefaBtn');
    deletarTarefaBtn.innerHTML = `<img src="assets/delete-icon.svg" alt="delete-icon">`;
    deletarTarefaBtn.addEventListener('click', () => {
      deletarTarefa(Tarefa);
    });
    tarefaBox.appendChild(deletarTarefaBtn);

    listaHtml.appendChild(tarefaBox);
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