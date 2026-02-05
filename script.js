let userScore=0;
let compScore=0;
const choice=document.querySelectorAll(".choices");
const msg=document.querySelector("#msg");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#comp-score");
const genCompChoice=()=>{
    const options=["rock", "paper","scissors"];
    const ranIdx=Math.floor(Math.random()*3);
    return options[ranIdx];
};

const drawGame=()=>{
    console.log("The match is draw");
    msg.innerText="The Match Is Draw, Play Again!"
    msg.style.backgroundColor="grey"
};
const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        console.log("You Won");
        msg.innerText=`You Won,Your ${userChoice} beats Computer's ${compChoice}`
        msg.style.backgroundColor="green"
    }
    else{
        compScore++;
        compScorePara.innerText=compScore;
        console.log("You Lose");
        msg.innerText=`You Lose , Computer's ${compChoice} beats Your ${userChoice}`
        msg.style.backgroundColor="red"
    }
};

const playGame=(userChoice)=>{
    console.log("user choice=",userChoice);
    const compChoice= genCompChoice();
    console.log("comp choice=",compChoice);

    if(userChoice===compChoice){
        drawGame()
    }
    else{
        let userWin=true;
        if(userChoice==="rock"){
            userWin=compChoice==="paper"?false:true;
        }
        else if(userChoice==="paper"){
            userWin=compChoice==="scissors"?false:true;
        }
        else{
            userWin=compChoice==="rock"?false:true
        }
        showWinner(userWin,userChoice,compChoice)
    }
};

 
choice.forEach((choices)=>{
    choices.addEventListener("click",()=>{
     const userChoice=choices.getAttribute("id")
     playGame(userChoice)
    })
})