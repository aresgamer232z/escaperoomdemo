const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Cargar imágenes
const puerta = new Image();
puerta.src = "img/puerta.png";

const personaje = new Image();
personaje.src = "img/personaje.png";

puerta.onload = () => {
  ctx.drawImage(puerta, 350, 250, 100, 150);
};

personaje.onload = () => {
  ctx.drawImage(personaje, 100, 100, 50, 50);
};
