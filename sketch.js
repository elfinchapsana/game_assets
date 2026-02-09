let heartX, heartY;
let heartSize = 30;

// Button dimensions
const btnW = 100;
const btnH = 40;
let meetX, leaveX, btnY;

let mapImg, finalImg;
let tvmX = 192;
let tvmY = 550;

let gameState = "START"; 

function preload() {
  mapImg = loadImage("https://raw.githubusercontent.com/elfinchapsana/game_assets/main/map.jpg");
  finalImg = loadImage("https://raw.githubusercontent.com/elfinchapsana/game_assets/main/final.jpg");
}

function setup() {
  createCanvas(600, 600);
  heartX = width / 2;
  heartY = height / 2;
  
  // Calculate button positions based on canvas size
  btnY = height / 2 + 20;
  meetX = width / 2 - 110; // Left side of center
  leaveX = width / 2 + 10;  // Right side of center
}

function draw() {
  background(0);

  if (gameState === "START") {
    drawStartUI();
    return;
  }

  if (gameState === "PLAY" || gameState === "POPUP" || gameState === "STAY") {
    image(mapImg, 0, 0, width, height);
    drawHeart(heartX, heartY, heartSize);
    
    if (gameState === "PLAY") {
      handleMovement();
      // Check for destination
      if (dist(heartX, heartY, tvmX, tvmY) < 25) {
        gameState = "POPUP";
      }
    }
  }

  if (gameState === "POPUP") {
    drawOverlay("You found your love 💖", "MEET", "LEAVE");
  }

  if (gameState === "STAY") {
    drawOverlay("Please don’t leave 🥺", "MEET", "");
  }

  if (gameState === "FINAL") {
    image(finalImg, 0, 0, width, height);
  }
}

function mousePressed() {
  // START logic
  if (gameState === "START") {
    if (mouseX > width/2 - 75 && mouseX < width/2 + 75 &&
        mouseY > height/2 && mouseY < height/2 + 50) {
      gameState = "PLAY";
    }
  }

  // POPUP / STAY logic
  if (gameState === "POPUP" || gameState === "STAY") {
    // MEET button detection
    if (mouseX > meetX && mouseX < meetX + btnW &&
        mouseY > btnY && mouseY < btnY + btnH) {
      gameState = "FINAL";
    }

    // LEAVE button detection (only active in POPUP state)
    if (gameState === "POPUP" &&
        mouseX > leaveX && mouseX < leaveX + btnW &&
        mouseY > btnY && mouseY < btnY + btnH) {
      gameState = "STAY";
    }
  }
}

function handleMovement() {
  if (mouseIsPressed) {
    // Only drag if the mouse is near the heart
    if (dist(mouseX, mouseY, heartX, heartY) < 50) {
      heartX = mouseX;
      heartY = mouseY;
    }
  }
}

function drawHeart(x, y, size) {
  fill(220, 20, 60);
  noStroke();
  beginShape();
  vertex(x, y);
  bezierVertex(x - size, y - size, x - size * 1.5, y + size / 3, x, y + size);
  bezierVertex(x + size * 1.5, y + size / 3, x + size, y - size, x, y);
  endShape(CLOSE);
}

function drawStartUI() {
  background(200, 230, 255);
  textAlign(CENTER, CENTER);
  textSize(28);
  fill(50);
  text("A Special Gift for You 💙", width / 2, height / 2 - 60);

  fill(46, 204, 113);
  rectMode(CENTER);
  rect(width / 2, height / 2 + 25, 150, 50, 12);
  rectMode(CORNER); // Reset to default

  fill(255);
  textSize(20);
  text("START", width / 2, height / 2 + 25);
}

function drawOverlay(msg, btn1, btn2) {
  // Darken background
  fill(0, 0, 0, 150);
  rect(0, 0, width, height);

  // Popup Box
  fill(255);
  stroke(200);
  rectMode(CENTER);
  rect(width / 2, height / 2, 300, 180, 15);
  rectMode(CORNER);

  // Message
  noStroke();
  fill(0);
  textAlign(CENTER, CENTER);
  textSize(20);
  text(msg, width / 2, height / 2 - 30);

  // Button 1 (MEET)
  fill(46, 204, 113);
  rect(meetX, btnY, btnW, btnH, 8);
  fill(255);
  textSize(16);
  text(btn1, meetX + btnW / 2, btnY + btnH / 2);

  // Button 2 (LEAVE)
  if (btn2 !== "") {
    fill(231, 76, 60);
    rect(leaveX, btnY, btnW, btnH, 8);
    fill(255);
    text(btn2, leaveX + btnW / 2, btnY + btnH / 2);
  }
}