const colours=['green','blue','red'];

function randomColour(){
 return colours[Math.floor(Math.random()*colours.length)];
}

document.querySelectorAll('h5').forEach(h=>{
 h.addEventListener('click',()=>{
   h.style.color=randomColour();
 });
});
