/* FLOATING HEARTS */
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 300);

/* NO BUTTON RUN AWAY */
const noBtn = document.getElementById("noBtn");

function moveNo() {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

noBtn.addEventListener("mouseover", moveNo);
noBtn.addEventListener("touchstart", moveNo);
noBtn.addEventListener("click", e => e.preventDefault());

/* YES BUTTON MAGIC */
document.getElementById("yesBtn").onclick = () => {
  document.getElementById("result").style.display = "block";
  explodeGraffiti();
};

/* GRAFFITI EXPLOSION */
function explodeGraffiti() {
  const icons = ["🎨", "🔥", "💖", "✨", "💘", "🖤", "😍"];
  for (let i = 0; i < 30; i++) {
    const g = document.createElement("div");
    g.className = "graffiti";
    g.innerText = icons[Math.floor(Math.random() * icons.length)];
    g.style.left = Math.random() * 100 + "vw";
    g.style.top = Math.random() * 100 + "vh";
    document.body.appendChild(g);
    setTimeout(() => g.remove(), 2000);
  }
}