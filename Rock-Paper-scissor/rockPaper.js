 let choices=document.querySelectorAll(".choice")
    let userScorePara=document.querySelector("#user-score")
    let compScorePara=document.querySelector("#comp-score ")
     let drawScorePara=document.querySelector("#draw-score")
    let msg=document.querySelector("#msg");
    let reset = document.querySelector("#reset")
    let userscore=0;
    let compscore=0;
    let drawscore=0;

    let gencomp = () => {
        const option = ["rock" , "paper" , "scissors"]
       const randChoice= Math.floor(Math.random()*3);
       return option[randChoice];
    };

    let drawgame = () => {
         drawscore++;
        drawScorePara.innerText = drawscore;
        msg.innerText = "Game was Draw! Play Again"
          msg.style.backgroundColor="#081b31";
    };



    let showWinner = (userWin,userChoice,compChoice) => {
        if(userWin){
            userscore++;
            userScorePara.innerText = userscore;
            msg.innerText=`You Won! Your ${userChoice} beats ${compChoice}`;
            msg.style.backgroundColor="darkgreen"
        }else{
             compscore++;
              compScorePara.innerText = compscore;
            msg.innerText=`You lost! ${compChoice} beats your ${userChoice}`;
             msg.style.backgroundColor="darkred";
            
        }
    }

    let playGame = (userChoice) => {
   let compChoice = gencomp();

      if(userChoice === compChoice){
         drawgame();
         }else{
            let userWin=true;
            if(userChoice === "rock"){
              userWin= compChoice === "paper"?false:true
           }
           else if(userChoice === "paper"){
              userWin= compChoice === "scissors"?false:true
           }
            else if(userChoice === "scissors"){
              userWin= compChoice === "rock"?false:true
           }
           showWinner(userWin,userChoice,compChoice);
        }
    };

  reset.addEventListener('click', () => {
  drawscore = 0;
  userscore = 0;
  compscore = 0;

  drawScorePara.innerText = drawscore;
  userScorePara.innerText = userscore;
  compScorePara.innerText = compscore;

  msg.innerText = "Play Your Move!";
  msg.style.backgroundColor = "#081b31";
});

    choices.forEach((choice) => {
        choice.addEventListener('click' , () => {
        const userChoice = choice.getAttribute("id")
         playGame(userChoice); 
         
        });
    });