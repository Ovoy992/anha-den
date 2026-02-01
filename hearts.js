for (let i = 0; i < 30; i++) {
  let heart = document.createElement("div");
  heart.innerHTML = "💗";
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = Math.random() * 100 + "vh";
  heart.style.fontSize = "24px";
  heart.style.animation = "float 5s linear infinite";
  document.body.appendChild(heart);
}
