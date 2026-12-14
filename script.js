let box1 = document.getElementById("box1")
let box2 = document.getElementById("box2")
let box3 = document.getElementById("box3")

let bx1 = box1.textContent = 18;
let bx2 = box2.textContent = 0;
let bx3 = box3.textContent = 0;

setInterval(() => {
   bx3++;

   if (bx3 == 60) {
      bx3 = 0;
      bx2++;
   }

   if (bx2 == 60) {
      bx2 = 0;
      bx1++;
   }

   box1.textContent = bx1;
   box2.textContent = bx2;
   box3.textContent = bx3;

}, 1000);