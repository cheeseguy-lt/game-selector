
let buttons = [
  {
    name: "CREATE A TOWER GAME",
    url: "https://cheeseguy-lt.github.io/create-a-tower-game/",
    y: 280
  },
  {
    name: "PET CAT SIMULATOR",
    url: "https://cheeseguy-lt.github.io/pet-cat-simulator/",
    y: 390
  },
  {
    name: "PAINTING SOFTWARE",
    url: "https://cheeseguy-lt.github.io/painting-software/",
    y: 500
  }
];

function setup() {
  createCanvas(1000, 800);
  textFont("monospace");
}

function draw() {
  background(255, 220, 80);

  // Header
  fill(230, 115, 20);
  rect(70, 55, 860, 180);

  fill(255, 245, 180);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);

  textSize(65);
  text("CHEESEGUY GAMES", 500, 125);

  textSize(22);
  text("YOUR GAME COLLECTION", 500, 190);

  // Game buttons
  for (let b of buttons) {
    let hovering =
      mouseX > 150 && mouseX < 850 &&
      mouseY > b.y && mouseY < b.y + 85;

    // Shadow
    fill(180, 90, 15);
    rect(160, b.y + 8, 690, 85);

    // Button
    if (hovering) {
      fill(255, 175, 35);
    } else {
      fill(255, 245, 190);
    }

    rect(150, b.y, 690, 85);

    // Text
    fill(130, 65, 10);
    textSize(27);
    text(b.name, 495, b.y + 43);
  }

  // Footer
  fill(150, 75, 10);
  textSize(20);
  textStyle(NORMAL);
  text("MORE GAMES COMING SOON!", 500, 700);

  textSize(15);
  text("MADE BY CHEESEGUY", 500, 750);
}

function mousePressed() {
  for (let b of buttons) {
    if (
      mouseX > 150 && mouseX < 840 &&
      mouseY > b.y && mouseY < b.y + 85
    ) {
      window.open(b.url, "_blank");
    }
  }
}
