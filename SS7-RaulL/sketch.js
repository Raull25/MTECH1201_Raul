/*
RAUL LUNA
BROKEN TRAFFIC LIGHT
THIS IS AN ORIGNAL/NEW SKETCH
*/
class Ball {

  // SETS THE PROPERTIES FOR EACH BALL
  constructor(x, y, size, color) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.color = color;
  }

  // DISPLAYS THE BALLS
  display() {
    fill(this.color);
    circle(this.x, this.y, this.size);
  }

  // MOVES THE BALL DOWN
  move() {
    this.y += 1;

    // RESETS THE BALL
    if (this.y > height) {
      this.y = 0;
    }
  }
}

// THE THREE BALLS
let ball1 = new Ball(100, 100, 150, "red");
let ball2 = new Ball(250, 150, 150, "yellow");
let ball3 = new Ball(400, 200, 150, "green");

function setup() {
  createCanvas(500, 400);
  
}


function draw() {
  background(240, 192, 0);

  // DISPLAYS AND MOVES THE BALLS 
  ball1.move();
  ball1.display();

  ball2.move();
  ball2.display();

  ball3.move();
  ball3.display();
}
