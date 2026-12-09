// =====================================
// Tic Tac Toe Game
// =====================================


// =============================
// DOM Elements
// =============================

const cells = document.querySelectorAll(".cell");

const turnText = document.getElementById("turn");

const resultText = document.getElementById("result");

const buttons = document.querySelector(".buttons");

const playAgain = document.getElementById("playAgain");

const continueBtn = document.getElementById("continue");

const playerScoreText = document.getElementById("playerScore");

const robotScoreText = document.getElementById("robotScore");




// =============================
// Game Variables
// =============================

let board = [
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    "",
    ""
];


let gameOver = false;


let playerScore = 0;

let robotScore = 0;



const PLAYER = "👦";

const ROBOT = "🤖";





// Winning positions

const winningPatterns = [

    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]

];







// =============================
// Player Click
// =============================


cells.forEach((cell,index)=>{


    cell.addEventListener("click",()=>{


        if(gameOver)
            return;



        if(board[index] !== "")
            return;



        makeMove(index,PLAYER);



        if(checkWinner()){

            finishGame(PLAYER);

            return;

        }



        if(checkDraw()){

            finishGame("draw");

            return;

        }



        robotMove();


    });


});









// =============================
// Make Move
// =============================


function makeMove(index,symbol){


    board[index] = symbol;


    cells[index].innerHTML =

    `
    <span class="symbol">
        ${symbol}
    </span>
    `;


}









// =============================
// Robot Turn
// =============================


function robotMove(){


    gameOver = true;


    turnText.innerHTML =
    "Robot turn 🤖";



    setTimeout(()=>{


        let emptyCells = board

        .map((value,index)=>

            value === "" ? index : null

        )

        .filter(index=>index !== null);





        if(emptyCells.length > 0){


            let randomIndex =

            emptyCells[

                Math.floor(
                    Math.random()*emptyCells.length
                )

            ];



            makeMove(randomIndex,ROBOT);


        }





        gameOver = false;





        if(checkWinner()){


            finishGame(ROBOT);

            return;


        }





        if(checkDraw()){


            finishGame("draw");

            return;


        }




        turnText.innerHTML =
        "Your turn 👦💻";



    },700);



}









// =============================
// Check Winner
// =============================


function checkWinner(){


    return winningPatterns.some(pattern=>{


        const a = pattern[0];

        const b = pattern[1];

        const c = pattern[2];



        return (

            board[a] !== "" &&

            board[a] === board[b] &&

            board[a] === board[c]

        );


    });


}









// =============================
// Check Draw
// =============================


function checkDraw(){


    return board.every(

        cell => cell !== ""

    );


}









// =============================
// Finish Game
// =============================


function finishGame(winner){


    gameOver = true;



    buttons.style.display = "flex";




    if(winner === PLAYER){


        resultText.innerHTML =
        "You Win 🎉";


        playerScore++;


    }



    else if(winner === ROBOT){


        resultText.innerHTML =
        "Robot Wins 🤖";


        robotScore++;


    }



    else{


        resultText.innerHTML =
        "Draw 🤝";


    }



    updateScore();


}









// =============================
// Update Score
// =============================


function updateScore(){


    playerScoreText.innerHTML =
    playerScore;


    robotScoreText.innerHTML =
    robotScore;


}









// =============================
// Continue Playing
// Clears Board Only
// Keeps Score
// =============================


function resetRound(){


    board = [

        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        ""

    ];



    cells.forEach(cell=>{


        cell.innerHTML = "";


    });



    resultText.innerHTML = "";



    buttons.style.display = "none";



    gameOver = false;



    turnText.innerHTML =
    "Your turn 👦💻";


}









// =============================
// Play Again
// Clears Everything
// =============================


function resetGame(){


    resetRound();



    playerScore = 0;

    robotScore = 0;



    updateScore();


}









// =============================
// Buttons Events
// =============================


// 🔄 Play Again

playAgain.addEventListener("click",()=>{


    resetGame();


});






// ➡ Continue Playing

continueBtn.addEventListener("click",()=>{


    resetRound();


});