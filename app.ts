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

const addTarefaBtn = document.getElementById('addTarefaBtn') as HTMLButtonElement;
addTarefaBtn.addEventListener('click', popUpAddTarefa);

function popUpAddTarefa(): void {
  const popUpAdd = document.createElement('div');
  popUpAdd.classList.add('popUp')
  popUpAdd.innerHTML = `
    <input id="tituloInput" placeholder="Tarefa">
    <textarea id="descricaoInput" placeholder="Descrição (opcional)"></textarea>
    <div class="btnBox">
      <button class="cancelarBtn">Cancelar</button>
      <button class="salvarBtn">Salvar</button>
    </div>`;
  document.body.appendChild(popUpAdd);

  const salvarBtn = document.querySelector('.salvarBtn') as HTMLButtonElement;
  salvarBtn.addEventListener('click', () => {
    const valido = addTarefa();
    if (valido === true) {
      popUpAdd.remove();
    }
  });

  const cancelarBtn = document.querySelector('.cancelarBtn') as HTMLButtonElement;
  cancelarBtn.addEventListener('click', () => {
    popUpAdd.remove();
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
    tarefaBox.addEventListener('click', () => {
      detalhesBox.classList.toggle('mostrarDetalhes');
      abrirDetalhesBtn.classList.toggle('rotate');
    })

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('checkbox');
    checkbox.addEventListener('click', (e) => {
      e.stopPropagation();
    })
    tarefaBox.appendChild(checkbox);

    const titulo = document.createElement('p');
    titulo.classList.add('titulo');
    titulo.textContent = `${Tarefa.titulo}`;
    tarefaBox.appendChild(titulo);

    const abrirDetalhesBtn = document.createElement('button');
    abrirDetalhesBtn.classList.add('abrirDetalhesBtn');
    abrirDetalhesBtn.innerHTML = `<img src="assets/seta-icon.svg" alt="seta-icon">`;
    tarefaBox.appendChild(abrirDetalhesBtn);
    
    const editarTarefaBtn = document.createElement('button');
    editarTarefaBtn.classList.add('editarTarefaBtn');
    editarTarefaBtn.innerHTML = `<img src="assets/edit-icon.svg" alt="edit-icon">`;
    editarTarefaBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      editarTarefa(titulo, descricao);
    });
    tarefaBox.appendChild(editarTarefaBtn);

    const deletarTarefaBtn = document.createElement('button');
    deletarTarefaBtn.classList.add('deletarTarefaBtn');
    deletarTarefaBtn.innerHTML = `<img src="assets/delete-icon.svg" alt="delete-icon">`;
    deletarTarefaBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      deletarTarefa(Tarefa);
    });
    tarefaBox.appendChild(deletarTarefaBtn);

    const descricao = document.createElement('p');
    descricao.classList.add('descricao');
    descricao.textContent = `${Tarefa.descricao}`;

    const dataCriacao = document.createElement('p');
    dataCriacao.classList.add('dataCriacao');
    const dataFormatada = Tarefa.dataCriacao.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
    dataCriacao.textContent = dataFormatada;

    const detalhesBox = document.createElement('div');
    detalhesBox.classList.add('detalhesBox');
    detalhesBox.appendChild(descricao);
    detalhesBox.appendChild(dataCriacao);

    const tarefaContainer = document.createElement('div');
    tarefaContainer.classList.add('tarefaContainer');
    tarefaContainer.appendChild(tarefaBox);
    tarefaContainer.appendChild(detalhesBox);

    listaHtml.appendChild(tarefaContainer);
  });
}

function editarTarefa(titulo: HTMLParagraphElement, descricao: HTMLParagraphElement): void {
  let antigoTitulo = titulo.textContent;
  let antigaDescricao = descricao.textContent;
  
  const popUpEdit = document.createElement('div');
  popUpEdit.classList.add('popUp')
  popUpEdit.innerHTML = `
    <input id="novoTituloInput" placeholder="${antigoTitulo}">
    <textarea id="novaDescricaoInput" placeholder="${antigaDescricao}"></textarea>
    <div class="btnBox">
      <button class="cancelarBtn">Cancelar</button>
      <button class="salvarBtn">Salvar</button>
    </div>`;
  document.body.appendChild(popUpEdit);

  const salvarBtn = document.querySelector('.salvarBtn') as HTMLButtonElement;
  salvarBtn.addEventListener('click', () => {
    const novoTituloInput = document.getElementById('novoTituloInput') as HTMLInputElement;
    const novaDescricaoInput = document.getElementById('novaDescricaoInput') as HTMLInputElement;

    if (novoTituloInput.value === "") {
      return;
    }

    titulo.textContent = novoTituloInput.value;
    descricao.textContent = novaDescricaoInput.value;
    popUpEdit.remove();
  });

  const cancelarBtn = document.querySelector('.cancelarBtn') as HTMLButtonElement;
  cancelarBtn.addEventListener('click', () => {
    popUpEdit.remove();
  })
}

function deletarTarefa(tarefaADeletar: Tarefa): void {
  const index = lista.indexOf(tarefaADeletar);
  if (index > -1) {
    lista.splice(index, 1);
    renderizar();
  }
}