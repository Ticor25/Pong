const canvas = document.getElementById("pong");
const ctx = canvas.getContext("2d");

const paddleWidth = 10, paddleHeight = 100;
const ballRadius = 8;

let leftPaddle = { x: 0, y: canvas.height/2 - paddleHeight/2 };
let rightPaddle = { x: canvas.width - paddleWidth, y: canvas.height/2 - paddleHeight/2 };
let ball = { x: canvas.width/2, y: canvas.height/2, dx: 4, dy: 4 };

let scoreLeft = 0;
let scoreRight = 0;

// Controles
document.addEventListener("keydown", e => {
  if (e.key === "w" && leftPaddle.y > 0) leftPaddle.y -= 20;
  if (e.key === "s" && leftPaddle.y < canvas.height - paddleHeight) leftPaddle.y += 20;
  if (e.key === "ArrowUp" && rightPaddle.y > 0) rightPaddle.y -= 20;
  if (e.key === "ArrowDown" && rightPaddle.y < canvas.height - paddleHeight) rightPaddle.y += 20;
});

// Dibujar paletas
function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

// Dibujar pelota amarilla
function drawBall(x, y, radius) {
  ctx.fillStyle = "yellow";
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
}

// Dibujar marcador
function drawScore() {
  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText(scoreLeft, canvas.width/4, 20);
  ctx.fillText(scoreRight, 3*canvas.width/4, 20);
}

// Resetear pelota al centro
function resetBall() {
  ball.x = canvas.width/2;
  ball.y = canvas.height/2;
  ball.dx = -ball.dx;
  ball.dy = 4 * (Math.random() > 0.5 ? 1 : -1);
}

// Loop principal
function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Dibujar paletas y pelota
  drawRect(leftPaddle.x, leftPaddle.y, paddleWidth, paddleHeight, "lime");
  drawRect(rightPaddle.x, rightPaddle.y, paddleWidth, paddleHeight, "red");
  drawBall(ball.x, ball.y, ballRadius);

  // Dibujar marcador
  drawScore();

  // Movimiento pelota
  ball.x += ball.dx;
  ball.y += ball.dy;

  // Rebote arriba/abajo
  if (ball.y - ballRadius <= 0 || ball.y + ballRadius >= canvas.height) {
    ball.dy *= -1;
  }

  // Colisión con paleta izquierda
  if (
    ball.x - ballRadius <= leftPaddle.x + paddleWidth &&
    ball.y >= leftPaddle.y &&
    ball.y <= leftPaddle.y + paddleHeight
  ) {
    ball.dx *= -1;
  }

  // Colisión con paleta derecha
  if (
    ball.x + ballRadius >= rightPaddle.x &&
    ball.y >= rightPaddle.y &&
    ball.y <= rightPaddle.y + paddleHeight
  ) {
    ball.dx *= -1;
  }

  // Punto
  if (ball.x - ballRadius < 0) {
    scoreRight++;
    resetBall();
  }
  if (ball.x + ballRadius > canvas.width) {
    scoreLeft++;
    resetBall();
  }

  requestAnimationFrame(update);
}

update();