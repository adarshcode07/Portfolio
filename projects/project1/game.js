// Buttons
const snakeBtn = document.getElementById("snakeBtn");
const waterBtn = document.getElementById("waterBtn");
const gunBtn = document.getElementById("gunBtn");
const resetBtn = document.getElementById("resetBtn");
// Score display
const playerScoreEl = document.getElementById("playerScore");
const compScoreEl = document.getElementById("compScore");

// Result text
const resultText = document.getElementById("resultText");
const subText = document.getElementById("subText");

// Score variables
let playerScore = 0;
let compScore = 0;

// Choices array
const choices = ["snake", "water", "gun"];

// Computer's random choice
function getComputerChoice() {
    return choices[Math.floor(Math.random() * 3)];
}

// Game logic function
function play(playerChoice) {
    const compChoice = getComputerChoice();

    // Highlight selected button
    highlightButton(playerChoice);

    let result = "";

    if (playerChoice === compChoice) {
        result = "It's a Draw!";
    } 
    else if (
        (playerChoice === "snake" && compChoice === "water") ||
        (playerChoice === "water" && compChoice === "gun") ||
        (playerChoice === "gun" && compChoice === "snake")
    ) {
        result = "You Won!";
        playerScore++;
    } 
    else {
        result = "You Lost!";
        compScore++;
    }

    // Update UI text
    resultText.textContent = `${result}`;
    subText.textContent = `You chose ${playerChoice} • Computer chose ${compChoice}`;

    // Update score on screen
    playerScoreEl.textContent = playerScore;
    compScoreEl.textContent = compScore;
}
resetBtn.addEventListener("click", function () {

    playerScore = 0;
    compScore = 0;

    playerScoreEl.textContent = 0;
    compScoreEl.textContent = 0;

    resultText.textContent = "Game Reset!";
    subText.textContent = "Make your move";

    // remove button highlights
    snakeBtn.classList.remove("selected");
    waterBtn.classList.remove("selected");
    gunBtn.classList.remove("selected");

});
// Highlight the clicked button
function highlightButton(choice) {
    snakeBtn.classList.remove("selected");
    waterBtn.classList.remove("selected");
    gunBtn.classList.remove("selected");

    if (choice === "snake") snakeBtn.classList.add("selected");
    if (choice === "water") waterBtn.classList.add("selected");
    if (choice === "gun") gunBtn.classList.add("selected");
}

// Event listeners
snakeBtn.addEventListener("click", () => play("snake"));
waterBtn.addEventListener("click", () => play("water"));
gunBtn.addEventListener("click", () => play("gun"));

