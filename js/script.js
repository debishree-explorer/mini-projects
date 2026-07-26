let currentQuestion = 0;
let score = 0;
let wrong = 0;

let currentOptions = [];

// Sounds
const correctSound = new Audio("../audio/dragon-studio-correct-472358.mp3");
const wrongSound = new Audio("../audio/floraphonic-brass-fail-8-b-207131.mp3");
const excellentSound = new Audio("../audio/freesound_community-claps-44774.mp3");
const goodJobSound = new Audio("../audio/universfield-wrong-answer-126515.mp3");

function loadQuestion(){

    let current = questions[currentQuestion];

    document.getElementById("question").innerHTML = current.question;

    document.getElementById("questionnumber").innerHTML =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    document.getElementById("score").innerHTML =
        `Score : ${score}`;

    let correctImage = allImages.find(
        image => image.name === current.answer
    );

    currentOptions = [correctImage];

    while(currentOptions.length < 4){

        let randomIndex = Math.floor(Math.random()*allImages.length);

        let randomImage = allImages[randomIndex];

        if(!currentOptions.includes(randomImage)){
            currentOptions.push(randomImage);
        }
    }

    currentOptions.sort(()=>Math.random()-0.5);

    document.getElementById("img1").src=currentOptions[0].src;
    document.getElementById("img2").src=currentOptions[1].src;
    document.getElementById("img3").src=currentOptions[2].src;
    document.getElementById("img4").src=currentOptions[3].src;

    document.getElementById("result").innerHTML="";

    document.querySelectorAll(".images img").forEach(img=>{
        img.style.border="none";
    });

}

function checkAnswer(index){

    let selectedImage=currentOptions[index];

    let clickedImage=document.getElementById("img"+(index+1));

    if(selectedImage.name===questions[currentQuestion].answer){

        score++;

        correctSound.play();

        document.getElementById("result").innerHTML="✅ Correct!";

        clickedImage.style.border="6px solid green";

    }
    else{

        wrong++;

        wrongSound.play();

        document.getElementById("result").innerHTML="❌ Wrong!";

        clickedImage.style.border="6px solid red";

        // Show correct answer

        for(let i=0;i<currentOptions.length;i++){

            if(currentOptions[i].name===questions[currentQuestion].answer){

                document.getElementById("img"+(i+1)).style.border="6px solid green";

            }

        }

    }

    document.getElementById("score").innerHTML="Score : "+score;

    setTimeout(nextQuestion,1500);

}


function nextQuestion(){

    currentQuestion++;

    if(currentQuestion>=questions.length){

        showResult();

        return;
    }

    loadQuestion();

}



function showResult(){

    let percentage=Math.round((score/questions.length)*100);

    let message="";

    if(percentage==100){

        message="🏆 EXCELLENT! PERFECT SCORE!";

        excellentSound.play();

    }

    else if(percentage>=70){

        message="🌟 GOOD JOB!";

        goodJobSound.play();

    }

    else{

        message="😊 KEEP PRACTICING!";

    }

    document.querySelector(".container").innerHTML=`

    <h1>🎉 Game Over 🎉</h1>

    <h2>${message}</h2>

    <h2>✅ Correct : ${score}</h2>

    <h2>❌ Wrong : ${wrong}</h2>

    <h2>⭐ Score : ${percentage}%</h2>

    <button onclick="location.reload()">🔄 Play Again</button>

    `;
}

// Start the game
loadQuestion();