// ===============================
// AMILY SOLAR SYSTEM
// ===============================

const centerX = 350;
const centerY = 350;


// Planet Data

const planets = [

{
id:"mercury",
radius:60,
speed:0.035,
angle:Math.random()*Math.PI*2
},

{
id:"venus",
radius:85,
speed:0.028,
angle:Math.random()*Math.PI*2
},

{
id:"earth",
radius:110,
speed:0.022,
angle:Math.random()*Math.PI*2
},

{
id:"mars",
radius:140,
speed:0.018,
angle:Math.random()*Math.PI*2
},

{
id:"jupiter",
radius:180,
speed:0.013,
angle:Math.random()*Math.PI*2
},

{
id:"saturn",
radius:220,
speed:0.010,
angle:Math.random()*Math.PI*2
},

{
id:"uranus",
radius:260,
speed:0.007,
angle:Math.random()*Math.PI*2
},

{
id:"neptune",
radius:305,
speed:0.005,
angle:Math.random()*Math.PI*2
}

];


// Store planet elements

planets.forEach(planet=>{
    planet.element = document.getElementById(planet.id);
});



// ===============================
// PLANET ORBITS
// ===============================


function animate(){

    planets.forEach(planet=>{

        planet.angle += planet.speed;


        const x =
        centerX +
        Math.cos(planet.angle) *
        planet.radius;


        const y =
        centerY +
        Math.sin(planet.angle) *
        planet.radius;



        if(planet.element){

            planet.element.style.left =
            x + "px";


            planet.element.style.top =
            y + "px";

        }

    });


    requestAnimationFrame(animate);

}


animate();




// ===============================
// CREATE STARS
// ===============================


const stars =
document.getElementById("stars");


for(let i=0;i<250;i++){


    const star =
    document.createElement("div");


    star.style.position="absolute";


    const size =
    Math.random()*3+1;


    star.style.width =
    size+"px";


    star.style.height =
    size+"px";


    star.style.borderRadius="50%";


    star.style.background="white";


    star.style.left =
    Math.random()*100+"vw";


    star.style.top =
    Math.random()*100+"vh";


    star.style.opacity =
    Math.random();


    star.style.boxShadow =
    "0 0 10px white";


    star.style.animation =
    "twinkle " +
    (2+Math.random()*4) +
    "s infinite alternate";


    stars.appendChild(star);

}