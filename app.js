const form = document.getElementById("formJogo");
form.addEventListener("submit", function (event){
  event.preventDefault();

  const jogo = document.getElementById("jogo").value;
  const plataforma = document.getElementById("plataforma").value;
  const status = document.getElementById("status").value;
  const nota = document.getElementById("nota").value;
  const motivo = document.getElementById("motivo").value;

  const novoJogo = {
  jogo: jogo,
  plataforma: plataforma,
  status: status,
  nota:Number(nota),
  motivo: motivo,
  };

  jogos.push(novoJogo);
  MostrarJogo();
});

const jogos = [];

function MostrarJogo(){
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  jogos.forEach(function(item){
    const card = document.createElement("div");
    card.classList.add("card");
    lista.appendChild(card);

    const titulo = document.createElement("h3");
    titulo.textContent = item.jogo;
    lista.appendChild(titulo);

    const plataforma = document.createElement("span");
    plataforma.textContent = item.plataforma;
    lista.appendChild(plataforma);

    const status = document.createElement("span");
    status.textContent = item.status;
    lista.appendChild(status);

    const nota = document.createElement("span");
    nota.textContent = item.nota;
    lista.appendChild(nota);

    const motivo = document.createElement("p");
    motivo.textContent = item.motivo;
    lista.appendChild(motivo);


    lista.appendChild(card);
  });
}
