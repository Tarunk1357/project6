const uc=document.getElementById("uc");
const lc=document.getElementById("lc");
const ca=document.getElementById("ca");
const rt=document.getElementById("rt");
const bt=document.getElementById("bt");
const gt=document.getElementById("gt");
const bf=document.getElementById("bf");
const sf=document.getElementById("cf");
const rst=document.getElementById("rst");
const display=document.getElementById("display");
const input=document.getElementById("input")

let currentFontSize = 24;

function displayf(){
    document.getElementById("display").innerHTML=document.getElementById("input").value;
}

function uppercase(){

}




uc.addEventListener("click",uppercase);
lc.addEventListener("click",lowercase);
ca.addEventListener("click",capitalize);
rt.addEventListener("click", () => changeColor('#f44336'));
bt.addEventListener("click",() => changeColor('#2196f3'));
gt.addEventListener("click", () => changeColor('#4caf50'));
bf.addEventListener("click",biggerfont);
sf.addEventListener("click",smallerfont);
rst.addEventListener("click",Reset);
display.addEventListener("click",displayf);
input.addEventListener("click",displayf)