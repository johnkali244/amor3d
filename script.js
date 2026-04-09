const space = document.getElementById("space");

const palavras = [
  "Te amo infinitamente ❤️",
  "Você é meu universo 🌌",
  "Minha vida é você 💖",
  "Pra sempre nós 💕",
  "Amor da minha vida 💘",
  "Meu coração é seu ❤️"
];

for (let i = 0; i < 100; i++) {
  let span = document.createElement("span");
  span.className = "word";

  span.innerText = palavras[Math.floor(Math.random() * palavras.length)];

  let x = (Math.random() - 0.5) * 2000;
  let y = (Math.random() - 0.5) * 2000;
  let z = Math.random() * -2000;

  span.style.transform = `translate3d(${x}px, ${y}px, ${z}px)`;

  space.appendChild(span);
}