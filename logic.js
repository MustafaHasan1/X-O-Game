let gridItems = document.getElementsByClassName("square");
let currentPlayer = "X";
let boardArray = ["","","","","","","","",""];

const instruction = document.getElementById("instruction");
const modal = document.getElementById("winnerModal");
const winnerText = document.getElementById("winnerText");
const restartBtn = document.getElementById("restartBtn");
const resetBtn = document.getElementById("reset-button");

function evaluateBoard() {
    const lines = [
        [0,1,2],[3,4,5],[6,7,8], // صفوف
        [0,3,6],[1,4,7],[2,5,8], // أعمدة
        [0,4,8],[2,4,6]          // أقطار
    ];

    for(const [a,b,c] of lines){
        if(boardArray[a] && boardArray[a] === boardArray[b] && boardArray[a] === boardArray[c]){
            return {winner: boardArray[a], squares:[a,b,c]};
        }
    }

    if(!boardArray.includes("")) return {winner:"Tie", squares:[]};
    return {winner:null, squares:[]};
}

function showWinner(result) {
    const {winner, squares} = result;
    if(winner === "Tie"){
        winnerText.textContent = "🤝 It's a Tie!";
    } else {
        winnerText.textContent = `🎉 Player ${winner} Wins! 🎉`;
        squares.forEach(i => gridItems[i].classList.add('winner'));
    }
    modal.style.display = "flex";
}

function restartGame() {
    boardArray = ["","","","","","","","",""];
    for(const item of gridItems){
        item.innerHTML = "";
        item.classList.remove('winner');
    }
    currentPlayer = "X";
    instruction.textContent = currentPlayer + " turn";
    modal.style.display = "none";
}

restartBtn.addEventListener("click", restartGame);
resetBtn.addEventListener("click", restartGame);

for(const item of gridItems){
    item.addEventListener("click", function(){
        let index = Number(item.getAttribute("value"))-1;
        if(boardArray[index] !== "") return;

        boardArray[index] = currentPlayer;
        item.innerHTML = `<span class="square-content ${currentPlayer.toLowerCase()}">${currentPlayer}</span>`;

        const result = evaluateBoard();
        if(result.winner){
            showWinner(result);
            return;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";
        instruction.textContent = currentPlayer + " turn";
    });
}
