const participantes = {};
const ocupadosSet = new Set();

const select = document.getElementById("numero");

// números 1 a 70
for (let i = 1; i <= 70; i++) {
  const option = document.createElement("option");
  option.value = i;
  option.textContent = i;
  select.appendChild(option);
}

function atualizar() {
  document.getElementById("ocupados").textContent =
    [...ocupadosSet].sort((a,b)=>a-b).join(", ") || "Nenhum";
}

function cadastrar() {
  const nome = document.getElementById("nome").value.trim();
  const numero = parseInt(select.value);

  if (!nome) return alert("Digite seu nome!");
  if (ocupadosSet.has(numero)) return alert("Número já usado!");

  participantes[numero] = nome;
  ocupadosSet.add(numero);

  document.getElementById("nome").value = "";
  atualizar();

  alert("Cadastrado com sucesso!");
}

function embaralhar(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function sortear() {
  const nums = Object.keys(participantes).map(Number);

  if (nums.length < 3) {
    alert("Precisa de pelo menos 3 participantes!");
    return;
  }

  const roleta = document.getElementById("roleta-container");
  const resultado = document.getElementById("resultado");
  const audio = document.getElementById("audioRoleta");

  roleta.style.display = "block";
  audio.play();

  setTimeout(() => {
    roleta.style.display = "none";
    audio.pause();

    const sorteados = embaralhar(nums);

    const n1 = sorteados[0];
    const n2 = sorteados[1];

    resultado.innerHTML = `
      🥇 ${participantes[n1]} ganhou R$200 (nº ${n1})<br>
      🥈 ${participantes[n2]} ganhou R$100 (nº ${n2})
    `;

    confetti();
  }, 3000);
}

function confetti() {
  for (let i = 0; i < 60; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = `hsl(${Math.random()*360},100%,50%)`;
    c.style.animationDuration = (Math.random()*2+2) + "s";

    document.body.appendChild(c);

    setTimeout(() => c.remove(), 3000);
  }
}