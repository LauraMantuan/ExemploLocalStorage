//Validar Nome

let nome = prompt("Digite seu nome:");
localStorage.setItem("nome", nome);

const nomeSalvo = localStorage.getItem("nome");
if(nomeSalvo !== "") {
    const nomeTela = document.querySelector("h2");
    nomeTela.innerHTML = `Bem-vindo de volta, ${nomeSalvo}!`;

console.log("Nome armazenado no Local Storage:", nomeSalvo);
}else {
    const nomeTela = document.querySelector("h2");
     nomeTela.innerHTML = "Nenhum nome foi digitado";
}

// ---------------------------------------------
//Adicionar elementos na lista 

const input = document.getElementById('inputTarefa');
const btnAdicionar = document.getElementById('btnAdicionar');
const listaRTarefas = document.getElementById('lista');

let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

const removerTarefa = (index) => {
  tarefas.splice(index, 1);
  localStorage.setItem('tarefas', JSON.stringify(tarefas));
  atualizarLista();
}

const atualizarLista = () => {
    listaRTarefas.innerHTML = '';
    tarefas.forEach((tarefa, index) => {
        const novaTarefa = document.createElement('li');
        novaTarefa.innerHTML = tarefa;

        const btnRemover = document.createElement('button');
        btnRemover.classList.add('remove');
        btnRemover.innerHTML = 'Remover';
        novaTarefa.appendChild(btnRemover);
        listaRTarefas.appendChild(novaTarefa);

        btnRemover.addEventListener('click', () => removerTarefa(index))
    })
}

btnAdicionar.addEventListener('click', () => {
  const tarefa = input.value;
  if (tarefa) {
    tarefas.push(tarefa);
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
    input.value = '';
    atualizarLista();
  }
})

atualizarLista();

//-------------------------------------------------
//Mudança de tema

const body = document.querySelector("body");
const btnClaro = document.getElementById("light");
const btnEscuro = document.getElementById("dark");

 function atualizarTema(tema) {
    if (tema === "dark") {
        body.classList.add("dark");
    }else{
        body.classList.remove("dark");
    }
    localStorage.setItem("tema", tema);
 }

//carregar o tema salvo ao iniciar a página
const temaSalvo = localStorage.getItem("tema") || "light";
atualizarTema(temaSalvo);

btnEscuro.addEventListener("click", () =>  atualizarTema("dark"));
btnClaro.addEventListener("click",() => atualizarTema("light"));

window.addEventListener("storage", (evento) => {
    if (evento.key === "tema") {
        atualizarTema = (evento.newValue);
       }
});

