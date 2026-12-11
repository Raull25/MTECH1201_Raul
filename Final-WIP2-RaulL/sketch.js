
let state = 1;


function setup() {
  createCanvas(750, 500);
}

// THE RECORD ROOM (CODE BELOW)
function draw() {
  
  if (state == 1){

  background(247, 191, 47);

// COORDINATE HELPER
  textSize(20);
  fill(0);
  text("X: " + mouseX, 20, 30);
  text("Y: " + mouseY, 20, 60);

  //BROWN BARS
  fill (46, 33, 7);
  noStroke();

// X POSITION OF THE BARS
  let barX = [68,290,485];

// Y POSITION OF THE BARS
  let barY = [280,130];

  for( let y of barY){
    for(let x of barX){

  rect(x ,y ,136,10);
    
    }
}

// THE RECORD PLAYER COVER 
  fill(235, 220, 120, 150);
  rect(300, 280, 150, 78);

  // THE RECORD PLAYER BASE
  fill(245);
  rect(293, 358, 164, 8);

  // SLIPMAT
  fill(0);
  ellipse(354, 358, 95, 8);

  // THE RECORD PLAYER LEG
  fill(205, 209, 208);

  rect(296, 366, 10, 6);

  // THE PLAY BUTTON ON THE LEFT OF THE BASE
  rect(308, 361, 5, 4);

//THE NEEDLE HOLDER
  rect(426, 349, 10, 10);
  ellipse(431, 349, 8, 5);

// THE BUTTONS ON THE PLAYER
  ellipse(423, 361, 5, 5);
  ellipse(433, 361, 5, 5);
  ellipse(443, 361, 5, 5);

// OTHER RECORD PLAYER LEG (THE RIGHT)
  rect(445, 366, 11, 6);
  ellipse(451, 368, 7, 7);

  // FRAME OF THE SHELF
  fill(255);
  rect(153, 375, 444, 125);

  // INNER YELLOW SECTION
  fill(255, 204, 76);
  rect(163, 385, 132, 105);
  rect(307, 385, 132, 105);
  rect(450, 385, 137, 105);

  // SHELF DIVIDERS
  fill(255);
  rect(295, 385, 12, 115);
  rect(439, 385, 11, 115);
}

 else if (state == 2){
// STATE 2/CLOSE UP OF RECORD PLAY
  background(245)

  // THE VINYL/RECORDED
  fill(247, 198, 240)
    noStroke
  circle (150, 250, 500)

  // COORDINATE HELPER
  textSize(20);
  fill(0);
  text("X: " + mouseX, 20, 30);
  text("Y: " + mouseY, 20, 60);

  // VINYL LABEL
  fill(0,0,0)
  noStroke
  circle (150,250, 150)

  // GREY CIRCLE IN THE MIDDLE OF THE RECORD
  fill(186, 182, 186)
  noStroke
  circle (150,250,15)

  //NEEDLE PLACEMENT BASE
  fill(219, 219, 219)
  noStroke
  circle(600,112,140)
 }
}

function mousePressed(){
  if (state == 1){
    state = 2;
  }
  else{
    state = 1;
  }
}