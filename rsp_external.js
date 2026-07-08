/* function called getComputerChoice*/
function getcomputerchoice()  {
   let computerchoice = Math.random();
  if (computerchoice>=0 && computerchoice<=0.333) {
    return "rock";
  } 
  else if (computerchoice > 0.333 && computerchoice <= 0.666) {
        return "paper";
  } 
  else {
        return "scissors";
    }
    
  

/* function for human choice */
function gethumanchoice() {
    let humanchoice = prompt("Enter one of the following: Rock, Paper, Scissors")
    return humanchoice.toLowerCase();

}

/* declare variables to keep score*/
let humanscore = 0;
let computerscore = 0;
let rounds = 0;



/* math.random : if result less than 0.333 = rock, >=0.333<=0.666=paper,<=0.667<=1 =scissors*/
function playgame () 
{
    const humanchoice = gethumanchoice();
    const computerchoice = getcomputerchoice(); 
    console.log("you Chose: " + humanchoice);
    console.log("The Computer chose: " + computerchoice);

    if (humanchoice === computerchoice) {
        console.log ("It's a tie!");
    }
    if (humanchoice === "rock" && computerchoice === "scissors") 
        {console.log("You win! Rock beats Scissors.");  
            humanscore++;
    }
    if (humanchoice === "paper" && computerchoice === "rock") {
        console.log("You win! Paper beats Rock.");
        humanscore++;
    }
    if(humanchoice === "scissors" && computerchoice === "paper") {
        console.log("You win! Scissors beats Paper.");
        humanscore++;
    }
    if (computerchoice === "rock" && humanchoice === "scissors") {
        console.log("You lose! Rock beats Scissors.");
        computerscore++;
    }
    if (computerchoice === "paper" && humanchoice === "rock") {
        console.log("You lose! Paper beats Rock.");
        computerscore++;
    }   
    if(computerchoice === "scissors" && humanchoice === "paper") {
        console.log("You lose! Scissors beats Paper.");
        computerscore++;
    }  
}
playgame();

