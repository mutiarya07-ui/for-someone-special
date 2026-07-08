/* =========================
   MUSIC
========================= */

const music = document.getElementById("bgMusic");


// mencoba autoplay
window.addEventListener("load",()=>{

    music.play()
    .catch(()=>{

        console.log(
        "Autoplay diblokir browser"
        );

    });

});



/* =========================
   STAR GENERATOR
========================= */

const stars = document.getElementById("stars");


for(let i=0;i<120;i++){

    let star=document.createElement("div");

    star.className="star";


    star.style.left=
    Math.random()*100+"%";


    star.style.top=
    Math.random()*100+"%";


    star.style.animationDelay=
    Math.random()*5+"s";


    star.style.opacity=
    Math.random();


    stars.appendChild(star);

}



/* =========================
   FLOATING HEART
========================= */


const hearts=
document.getElementById("hearts");


function createHeart(){


    let heart=
    document.createElement("div");


    heart.className="heart";


    heart.innerHTML="❤";


    heart.style.left=
    Math.random()*100+"%";


    heart.style.fontSize=
    (15+Math.random()*25)+"px";


    heart.style.animationDuration=
    (5+Math.random()*8)+"s";


    hearts.appendChild(heart);



    setTimeout(()=>{

        heart.remove();

    },12000);


}



setInterval(createHeart,500);





/* =========================
   PREMIUM FLOWER CANVAS
========================= */


const canvas =
document.getElementById("flowerCanvas");

const ctx =
canvas.getContext("2d");


function resizeCanvas(){

    canvas.width =
    window.innerWidth;

    canvas.height =
    window.innerHeight;

}

resizeCanvas();


window.addEventListener(
"resize",
resizeCanvas
);



let flowers=[];



class PremiumFlower{


constructor(x){

    this.x=x;

    this.baseY=
    canvas.height+20;


    this.height=0;


    this.maxHeight=
    80 + Math.random()*180;


    this.growSpeed=
    0.5 + Math.random()*0.8;


    this.size=
    0.6 + Math.random()*0.8;


    this.petals=
    5 + Math.floor(Math.random()*4);


    this.angle=
    Math.random()*Math.PI;


    this.opacity=0;


    this.color=[
        "#ff8fcf",
        "#ffc1e3",
        "#ff6fae",
        "#ffd1ec"
    ][
        Math.floor(
        Math.random()*4
        )
    ];

}



draw(){

ctx.save();


ctx.translate(
this.x,
this.baseY
);



ctx.globalAlpha=
this.opacity;



/* BATANG */


ctx.beginPath();


ctx.moveTo(
0,
0
);


ctx.quadraticCurveTo(

20*Math.sin(this.angle),

-this.height/2,

0,

-this.height

);



ctx.strokeStyle=
"#75d66b";


ctx.lineWidth=
4;


ctx.shadowBlur=10;

ctx.shadowColor=
"#75ff88";


ctx.stroke();




/* DAUN */


if(this.height>50){


ctx.fillStyle=
"#55c95b";


ctx.beginPath();


ctx.ellipse(

-12,

-this.height*0.45,

12,

5,

-0.5,

0,

Math.PI*2

);


ctx.fill();



ctx.beginPath();


ctx.ellipse(

12,

-this.height*0.65,

12,

5,

0.5,

0,

Math.PI*2

);


ctx.fill();


}




/* BUNGA MEKAR */


if(this.height >= this.maxHeight){


let bloom =
Math.min(
(this.height-this.maxHeight+20)/20,
1
);



for(
let i=0;
i<this.petals;
i++
){


let angle =
(i*Math.PI*2)/
this.petals;


ctx.beginPath();


ctx.fillStyle=
this.color;


ctx.shadowBlur=
20;


ctx.shadowColor=
this.color;



ctx.ellipse(

Math.cos(angle)*18*bloom,

-this.height+
Math.sin(angle)*18*bloom,

18*bloom,

10*bloom,

angle,

0,

Math.PI*2

);



ctx.fill();



}




/* PUTIK */


ctx.beginPath();


ctx.fillStyle=
"#ffe66d";


ctx.shadowBlur=15;


ctx.arc(

0,

-this.height,

8,

0,

Math.PI*2

);


ctx.fill();



}



ctx.restore();


}




update(){



if(
this.height<
this.maxHeight
){

this.height +=
this.growSpeed;

}



else{


this.opacity+=0.01;


if(this.opacity>1)
this.opacity=1;


}



this.draw();



}



}




function createFlower(){


flowers.push(

new PremiumFlower(

Math.random()*
canvas.width

)

);


}




setInterval(
createFlower,
1800
);




function flowerAnimation(){



ctx.clearRect(

0,

0,

canvas.width,

canvas.height

);



flowers.forEach(

flower=>{

flower.update();

}

);



requestAnimationFrame(
flowerAnimation
);



}



flowerAnimation();

/* =========================
   PAGE TRANSITION
========================= */


const startBtn=
document.getElementById("startBtn");


const messagePage=
document.getElementById("messagePage");



startBtn.onclick=()=>{


document.querySelector(".hero")
.style.display="none";


messagePage
.classList.remove("hidden");


messagePage
.classList.add("fade");


};



const nextBtn=
document.getElementById("nextBtn");


const endingPage=
document.getElementById("endingPage");



nextBtn.onclick=()=>{


messagePage
.style.display="none";


endingPage
.classList.remove("hidden");


endingPage
.classList.add("fade");



};





/* =========================
   FIRST CLICK UNLOCK AUDIO
========================= */


document.body.addEventListener(
"click",
()=>{


if(music.paused){

music.play();

}


},
{
once:true
}

);