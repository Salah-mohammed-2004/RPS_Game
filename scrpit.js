const choices = ["rock", "paper", "scissors"];

const chooseImages = document.querySelectorAll(".choose img");

const yourChoose = document.getElementById("your_choose");
const computerChoose = document.getElementById("computer_choose");

const yourResult = document.getElementById("your_result");
const computerResult = document.getElementById("computer_result");

const text = document.getElementById("text");

let yourScore = 0;
let computerScore = 0;

chooseImages.forEach((img) => {

    img.addEventListener("click", () => {

        // اختيار اللاعب
        const playerChoice = img.src.split("/").pop().split(".")[0];

        // اختيار الكمبيوتر
        const computerChoice =
            choices[Math.floor(Math.random() * 3)];


        yourChoose.src = `image/${playerChoice}.png`;
        computerChoose.src = `image/${computerChoice}.png`;


        if (playerChoice === computerChoice) {

            text.innerHTML = "Draw!";

        } else if (
            (playerChoice === "rock" && computerChoice === "scissors") ||
            (playerChoice === "paper" && computerChoice === "rock") ||
            (playerChoice === "scissors" && computerChoice === "paper")
        ) {

            yourScore++;
            yourResult.innerHTML = yourScore;
            text.innerHTML = "You Win! ";

        } else {

            computerScore++;
            computerResult.innerHTML = computerScore;
            text.innerHTML = "Computer Wins! ";
        }

    });

});