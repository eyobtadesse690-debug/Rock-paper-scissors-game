function getComputerChoice(){
    num = Math.random()*100+1
    if (num<33){
        return "rock"
    } else if (num <66){
        return "paper"
    } else {
        return "scissors"
    }
}

function getHumanChoice(){
let choice= prompt("Choose either:Rock,Paper or Scissor")
    return choice
}



function playGame(){
  let humanScore = 0;
  let computerScore =0;
  
  function playRound(humanChoice,computerChoice){
        humanChoice = humanChoice.toLowerCase();
 if(humanChoice==="rock" && computerChoice==="scissor"){
        humanScore++;
        console.log("You win! rock beats scissor","your score is "
        +humanScore +" and computer score is " + computerScore )}
    else if(humanChoice==="paper" && computerChoice==="rock" ){
        humanScore++;
        console.log("You win! paper beats rock","your score is "
        +humanScore +" and computer score is " + computerScore )
    }
    else  if(humanChoice==="scissor" && computerChoice==="paper" ){
        humanScore++;
        console.log("You win! scissor beats paper","your score is "
        +humanScore +" and computer score is " + computerScore )
    }
    else  if(humanChoice==="scissor" && computerChoice==="rock"){
        computerScore++;
        console.log("You Lose! rock beats scissor","your score is "
        +humanScore +" and computer score is " + computerScore )
    }
    else if(humanChoice==="rock" && computerChoice==="paper" ){
        computerScore++;
        console.log("You Lose! paper beats rock","your score is "
        +humanScore +"  and computer score is " + computerScore )
    }
    else  if(humanChoice==="paper" && computerChoice==="scissor" ){
        computerScore++;
         console.log("You Lose! scissor beats paper","your score is "
        +humanScore +" and computer score is " + computerScore )
    }
     else  if(humanChoice==="scissor" && computerChoice==="scisor"){
        console.log("Its a tie your score is "
        +humanScore +" and computer score is " + computerScore )
    }
    else if(humanChoice==="rock" && computerChoice==="rock" ){
        console.log("Its a tie your score is "
        +humanScore +" and computer score is " + computerScore )
    }
    else {
        console.log("Its a tie your score is "
        +humanScore +" and computer score is " + computerScore )
    }
}
playRound(getHumanChoice(),getComputerChoice());
playRound(getHumanChoice(),getComputerChoice());
playRound(getHumanChoice(),getComputerChoice());
playRound(getHumanChoice(),getComputerChoice());
playRound(getHumanChoice(),getComputerChoice());


if (humanScore > computerScore){
     console.log('You win,'+ ` your overall score is ${humanScore} and computer score is ${computerScore}`)
    } else if (computerScore > humanScore){
        console.log('You lose,'+ ` your overall score is ${humanScore} and computer score is ${computerScore}`)
    } else {
        console.log(`Tie, your overall score is ${humanScore} and computer score is ${computerScore}`)
    }
}
playGame()
    
