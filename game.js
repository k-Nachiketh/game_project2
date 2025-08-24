let userscore=0;
let comscore=0;
let choices=document.querySelectorAll(".choice");
let msg=document.querySelector("#msg");
const user_score=document.querySelector("#user-score");
const com_score=document.querySelector("#com-score");
var gamechoice=document.querySelector(".gamechoice");
const getcomp=()=>{
    const options=["rock","paper","scissor"]
    const idx=Math.floor(Math.random()*3);
    return options[idx]
}
const userWinner=(userWin,userchoice,compchoice)=>{
    if(userWin)
    {
        userscore++;
        user_score.innerText=userscore;
      
        msg.innerText="YOU WON!";
        msg.style.backgroundColor="green";
    }
    else{
          comscore++;
        com_score.innerText=comscore;
       
         msg.innerText="YOU LOSS!";
           msg.style.backgroundColor="red";
    }
}
const playgame= (userchoice)=>{
    console.log("user choice-",userchoice);
    gamechoice.innerText=userchoice;
     
    const compchoice=getcomp();
    console.log("comp choice-",compchoice);
if(userchoice===compchoice)
{
   
     msg.innerText="game draw! play again";
       msg.style.backgroundColor="blue";
}
else{
    let userWin=true;
    if(userchoice==="rock")
    {
        userWin=compchoice==="paper"?false:true;
    }
    else if(userchoice==="paper")
    {
        userWin=compchoice==="scissor"?false:true;
    }
    else{
        userWin=compchoice==="rock"?false:true;
    }
userWinner(userWin);
}
};



choices.forEach((choice) => {
        
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
       
       playgame(userchoice)
    });
    
});