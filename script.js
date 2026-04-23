console.log("teste geral")


const banana = document.getElementById("mag");
//pega o elemento #mag e cria uma variavel nesse caso banana e coloca ele la ele

const icone = document.getElementById("icone");
//pega o elemento #icone e coloca na variavel icone

const laranja = document.getElementById("henryke");
//pega o elemento #henryke e coloca na variavel laranja

const button = document.getElementById("isa");
//cria uma variavel e coloca o elemento #isa nesse caso um button

const lista = document.getElementById("bela");
//cria uma variavel e coloca o elemenro #bela nesse caso uma lista

let tarefas = [];
//cria um array vazio chamado tarefas, onde vamos guardar todas as tarefas como dados

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
    //salva o array tarefas no localStorage com o nome "tarefas"
    //JSON.stringify transforma o array em texto para poder ser salvo
}

function carregarTarefas() {
    const dados = localStorage.getItem("tarefas");
    //pega do localStorage o que foi salvo com o nome "tarefas"

    if (dados) {
        tarefas = JSON.parse(dados);
        //se existir algo salvo, transforma o texto de volta em array e coloca na variavel tarefas
    }
}

laranja.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        button.click();
    }
});

button.addEventListener("click", function () {
    if (laranja.value == "") {
        return;
    }

tarefas.push({
    id: Date.now(),
    texto: laranja.value,
    feito: false
    });
    //adiciona a tarefa no array (dados)

    salvarTarefas();
    //salva no localStorage

    const item = document.createElement("li");

    item.dataset.id = tarefas[tarefas.length - 1].id;
//guarda o id da tarefa dentro do elemento li

item.addEventListener("click", function () {
    item.classList.toggle("feito");
    //adiciona ou remove a classe "feito" (visual)

   const id = Number(item.dataset.id);

const index = tarefas.findIndex(t => t.id === id);

    if (index !== -1) {
        tarefas[index].feito = !tarefas[index].feito;
        //inverte o valor de feito (true vira false e vice-versa)

        salvarTarefas();
        //salva a mudança no localStorage
    }
});


const apagar = document.createElement("button")
//cria a variavel apagar com o elemento button, criado pelo creatElemnt
apagar.textContent = "❌"
//coloca o texto x dentro da variavel apagar nesse caso do button
item.textContent = laranja.value
//coloca o texto digitado no input dentro da variavel item nesse caso dentro da li

item.appendChild(apagar);
//coloca o button nesse caso a variavel apagar na li

apagar.addEventListener("click", function () {
   const id = Number(item.dataset.id);
//pega o id do elemento

tarefas = tarefas.filter(t => t.id !== id);
//remove só a tarefa com esse id

    salvarTarefas();
    //salva o novo array atualizado

    item.remove();
    //remove o elemento da tela
});

console.log(item.textContent);
lista.appendChild(item);
//coloca a variavel item nesse caso o li dentro da variavel lista nesse caso a lista ou seja oq escrito dentro do li aparece na lista

laranja.value = "";
//limpa o input, zera ele
});

document.body.classList.add("dark");
//adiciona a classe 'dark' no body, fazendo o site começar no modo escuro”

banana.addEventListener("click", function () {
//faz o botão que nesse caso ta na variavel receber um comando nesse caso o click e da uma função pra quando isso acontecer


document.body.classList.toggle("dark");
//faz mudar a condição pra dark ou remover o dark automatico

banana.classList.toggle("ativo");
//“adiciona ou remove a classe 'ativo', que no CSS faz a bolinha se mover”


if (document.body.classList.contains("dark")) {
banana.style.backgroundColor = "gray";
icone.textContent = "☀️";
//verifica se a condição é dark e faz com que o botão mude a cor e o emoji quando mudar a condição dark,

} else {
banana.style.backgroundColor = "black";
icone.textContent = "🌙";
}
//bom if else se if "cinza ☀️" muda pra else "black 🌙" se else muda pra if
 
});

carregarTarefas();
//carrega as tarefas salvas do localStorage

tarefas.forEach(function (tarefa) {
    const item = document.createElement("li");
    //cria um li para cada tarefa salva

    item.textContent = tarefa.texto;
    //coloca o texto da tarefa dentro do li

    item.dataset.id = tarefa.id;
//liga o elemento ao id correto

    if (tarefa.feito) {
        item.classList.add("feito");
        //se a tarefa estava concluída, adiciona a classe "feito"
    }

    item.addEventListener("click", function () {
        item.classList.toggle("feito");
        //altera visualmente

        tarefa.feito = !tarefa.feito;
        //altera no array

        salvarTarefas();
        //salva a mudança
    });

    const apagar = document.createElement("button");
    apagar.textContent = "❌";
    //cria botão de apagar

    apagar.addEventListener("click", function () {
     tarefas = tarefas.filter(t => t.id !== tarefa.id);
//remove pelo id correto 

        salvarTarefas();
        //salva

        item.remove();
        //remove da tela
    });

    item.appendChild(apagar);
    //coloca o botão dentro do li

    lista.appendChild(item);
    //coloca o li na lista
});

