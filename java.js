const envelope = document.getElementById("envelope");
const flap = envelope.querySelector(".flap");
const letter = document.getElementById("letter");
const envelopePage = document.getElementById("envelopePage");
const mainPage = document.getElementById("mainPage");
const music = document.getElementById("birthdayMusic");

envelope.addEventListener("click", function(){
    // flap opens
    flap.style.transform = "rotateX(180deg)";
    // letter slides out
    letter.style.transform = "translateY(-60px)";

    // try to play music safely
    music.pause();       // stop any existing playback
    music.currentTime = 0;  // start from beginning
    let playPromise = music.play();

    if (playPromise !== undefined) {
        playPromise.then(_ => {
            // autoplay started
        }).catch(error => {
            console.log("Music play failed:", error);
        });
    }

    // after 1s, show the card
    setTimeout(function(){
        envelopePage.style.display = "none";
        mainPage.style.display = "block";

        for(let i=0; i<40; i++){
            let heart = document.createElement("span");
            heart.innerHTML = "🤍";
            heart.style.left = Math.random()*100 + "vw";
            heart.style.animationDuration = (4 + Math.random()*3) + "s";
            document.querySelector(".hearts").appendChild(heart);
        }

    }, 1000);
});