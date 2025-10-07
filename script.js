//todo === CANVAS AYARLARI ===
const fireworksCanvas = document.getElementById("fireworks");
const confettiCanvas = document.getElementById("confetti");
const fCtx = fireworksCanvas.getContext("2d");
const cCtx = confettiCanvas.getContext("2d");

fireworksCanvas.width = confettiCanvas.width = window.innerWidth;
fireworksCanvas.height = confettiCanvas.height = window.innerHeight;

window.addEventListener("resize", () => {
  fireworksCanvas.width = confettiCanvas.width = window.innerWidth;
  fireworksCanvas.height = confettiCanvas.height = window.innerHeight;
});

//todo === HAVAİ FİŞEK SINIFI ===
let fireworks = [];
let particles = [];
let confettis = [];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

class Firework {
  constructor() {
    this.x = random(0, fireworksCanvas.width);
    this.y = fireworksCanvas.height;
    this.targetY = random(100, fireworksCanvas.height / 2);
    this.speed = random(3, 6);
    this.color = `hsl(${random(0, 360)}, 100%, 60%)`;
    this.exploded = false;
  }

  update() {
    this.y -= this.speed;
    if (this.y <= this.targetY && !this.exploded) {
      this.explode();
      this.exploded = true;
    }
  }

  draw() {
    fCtx.beginPath();
    fCtx.arc(this.x, this.y, 3, 0, Math.PI * 2);
    fCtx.fillStyle = this.color;
    fCtx.fill();
  }

  explode() {
    for (let i = 0; i < 50; i++) {
      particles.push(new Particle(this.x, this.y, this.color));
    }
    createConfettiBurst(this.x, this.y);
  }
}

class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.size = random(1, 3);
    this.color = color;
    this.speedX = random(-5, 5);
    this.speedY = random(-5, 5);
    this.alpha = 1;
    this.decay = random(0.015, 0.03);
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.alpha -= this.decay;
  }

  draw() {
    fCtx.save();
    fCtx.globalAlpha = this.alpha;
    fCtx.beginPath();
    fCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    fCtx.fillStyle = this.color;
    fCtx.fill();
    fCtx.restore();
  }
}

//todo === KONFETİ SINIFI ===
class Confetti {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = random(5, 10);
    this.color = `hsl(${random(0, 360)}, 100%, 60%)`;
    this.speedY = random(2, 5);
    this.speedX = random(-2, 2);
    this.rotation = random(0, 360);
    this.rotationSpeed = random(-5, 5);
    this.alpha = 1;
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.rotation += this.rotationSpeed;
    this.alpha -= 0.005;
  }

  draw() {
    cCtx.save();
    cCtx.globalAlpha = this.alpha;
    cCtx.translate(this.x, this.y);
    cCtx.rotate((this.rotation * Math.PI) / 180);
    cCtx.fillStyle = this.color;
    cCtx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    cCtx.restore();
  }
}

//todo === KONFETİ OLUŞTUR ===
function createConfettiBurst(x, y) {
  for (let i = 0; i < 40; i++) {
    confettis.push(new Confetti(random(0, fireworksCanvas.width), random(-50, y / 2)));
  }
}

//todo === ANİMASYON ===
function animate() {
  fCtx.fillStyle = "rgba(0, 0, 0, 0.15)";
  fCtx.fillRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

  if (Math.random() < 0.05) {
    fireworks.push(new Firework());
  }

  fireworks.forEach((fw, i) => {
    fw.update();
    fw.draw();
    if (fw.exploded) fireworks.splice(i, 1);
  });

  particles.forEach((p, i) => {
    p.update();
    p.draw();
    if (p.alpha <= 0) particles.splice(i, 1);
  });

  cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettis.forEach((c, i) => {
    c.update();
    c.draw();
    if (c.alpha <= 0) confettis.splice(i, 1);
  });

  requestAnimationFrame(animate);
}

animate();
