let body= document.querySelector('body');
let button= document.querySelector('button');
let h2= document.querySelector('h2');

let yellow= document.querySelector('.yellow');
let red= document.querySelector('.red');
let blue= document.querySelector('.blue');
let green= document.querySelector('.green');

let level = 0;
let color = [yellow,red,blue,green];
let colorlist = [];
let playerlist = [];
let started= false;

let start= function(){
    playerlist= [];
    level++;
    h2.innerText= `level ${level}`;
    let randnum= Math.floor(Math.random()*4);
    let randcolor= color[randnum];
    //console.log(randnum);
    randcolor.classList.add('flash');
    setTimeout(function(){
        randcolor.classList.remove('flash');
    },250);
    let randcolorid= randcolor.getAttribute('Id');
    colorlist.push(randcolorid);
    console.log(colorlist);
}

button.addEventListener('click',function(){
    if (started== false){
        started = true;
        level=0;
        start();

    }
});


let allboxes = document.querySelectorAll('.box');
    
 for (let btn of allboxes) {
    btn.addEventListener('click', function(){
        //console.log(this);
        let btn = this;
        btn.classList.add('clicked');
        setTimeout(function(){
            btn.classList.remove('clicked');
        }, 200);
        let usercolor = btn.getAttribute('id')
        console.log(usercolor);
        playerlist.push(usercolor);
        console.log(playerlist);
        check(playerlist.length-1);

    }); 
} 

function check(lev){
    if (colorlist[lev] === playerlist[lev]){
        if (colorlist.length == playerlist.length){
            setTimeout(start,500);
        }
    }else{
        h2.innerText= "GAME OVER";
        body.classList.add('end');
        setTimeout(function(){
            body.classList.remove('end')
        }, 200);
        started= false;
        colorlist=[];
        playerlist=[];
    }
}
