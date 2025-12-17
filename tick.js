

console.log("Welcome to Tic Tac Toe");

let music=new Audio("music.mp3");
let audioTurn = new Audio("ting.mp3")
let gameover=new Audio("gameover.mp3")
let isgameover = false;
let turn = "X";
//Function to change the turn
const changeTurn=()=>{
return turn==="X"?"0":"X";
}


//Function to check for a win   

const checkWin=()=>{
    let boxtext=document.getElementsByClassName('boxtext');
let wins=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
[0,4,8],
[2,4,6],
]

wins.forEach(e=>{
if (
    boxtext[e[0]].innerText === boxtext[e[1]].innerText &&
    boxtext[e[1]].innerText === boxtext[e[2]].innerText &&
    boxtext[e[0]].innerText.trim() !== ""
) {

    document.querySelector('.info').innerText=boxtext[e[0]].innerText+ " Won"
isgameover=true;
gameover.play();
document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = "200px";

}
});
}

//Game logic

let boxes=document.getElementsByClassName("box");
Array.from(boxes).forEach(element=>{
    let boxtext=element.querySelector('.boxtext')
    element.addEventListener('click',(e)=>{
       if(!isgameover && boxtext.innerText.trim() === ""){
            boxtext.innerText=turn;
            audioTurn.play();
            checkWin();
           if(!isgameover){
            turn = changeTurn();
            document.querySelector('.info').innerText="Turn for "+turn;
        }
    }
    });
});

// add on click listener to reset button

document.getElementById('reset').addEventListener('click',()=>{
    let boxtexts=document.getElementsByClassName('boxtext');
    Array.from(boxtexts).forEach(el=>{
        el.innerText="";
    });
    turn ="X";
    isgameover=false
        document.getElementsByClassName("info")[0].innerText="Turn for "+turn;
        document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = "0px"; 
    
})