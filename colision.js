const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const window_height = window.innerHeight;
const window_width = window.innerWidth;

canvas.height = window_height;
canvas.width = window_width;

// Fondo estilo wallpaper
const gradient = ctx.createLinearGradient(0,0,0,window_height);
gradient.addColorStop(0,"#1e3c72");
gradient.addColorStop(1,"#2a5298");

let score = 0;
let objects = [];
const totalObjects = 20;

// Imagen del objeto
const img = new Image();
img.src = "https://cdn-icons-png.flaticon.com/512/616/616408.png";

class FallingObject {

constructor(x,y,size,speed){

this.posX = x;
this.posY = y;
this.size = size;
this.speed = speed;

}

draw(context){

context.drawImage(img,this.posX,this.posY,this.size,this.size);

}

update(context){

this.posY += this.speed;

if(this.posY > window_height){

this.reset();

}

this.draw(context);

}

reset(){

this.posY = -this.size;
this.posX = Math.random() * (window_width - this.size);
this.speed = getSpeed();

}

isClicked(mouseX,mouseY){

return (
mouseX >= this.posX &&
mouseX <= this.posX + this.size &&
mouseY >= this.posY &&
mouseY <= this.posY + this.size
);

}

}

// control de velocidades
function getSpeed(){

if(score > 15){
return Math.random()*4 + 6;
}

if(score > 10){
return Math.random()*3 + 4;
}

return Math.random()*2 + 2;

}

// generar objetos
function generateObjects(n){

for(let i=0;i<n;i++){

let size = Math.random()*40 + 40;
let x = Math.random()*(window_width-size);
let y = Math.random()*-window_height;
let speed = getSpeed();

objects.push(new FallingObject(x,y,size,speed));

}

}

// dibujar contador
function drawScore(){

ctx.fillStyle = "white";
ctx.font = "28px Arial";
ctx.textAlign = "right";

ctx.fillText("Objetos eliminados: "+score, window_width-20,40);

}

// animación
function animate(){

ctx.fillStyle = gradient;
ctx.fillRect(0,0,window_width,window_height);

objects.forEach(obj=>{
obj.update(ctx);
});

drawScore();

requestAnimationFrame(animate);

}

// evento click
canvas.addEventListener("click",function(event){

const rect = canvas.getBoundingClientRect();

const mouseX = event.clientX - rect.left;
const mouseY = event.clientY - rect.top;

for(let i = objects.length-1; i >= 0; i--){

if(objects[i].isClicked(mouseX,mouseY)){

score++;

// eliminar objeto
objects.splice(i,1);

// crear uno nuevo arriba
let size = Math.random()*40 + 40;
let x = Math.random()*(window_width-size);
let y = -size;
let speed = getSpeed();

objects.push(new FallingObject(x,y,size,speed));

break;

}

}

});

// iniciar
generateObjects(totalObjects);
animate();