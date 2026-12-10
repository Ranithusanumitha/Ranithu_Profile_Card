const greeting = document.getElementById("greeting");
const dateText = document.getElementById("date");
const timeText = document.getElementById("time");

function showTime() {
    const now = new Date();
    const hour = now.getHours();
    let msg = "Good evening";

    if (hour < 12) {
        msg = "Good morning";
    } else if (hour < 18) {
        msg = "Good afternoon";
    }

    greeting.textContent = msg;

    dateText.textContent = now.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric"
    });

    timeText.textContent = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit"
    });
}

showTime();
setInterval(showTime, 1000);

const themeBtn = document.getElementById("theme");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

const likeBtn = document.getElementById("like");
const counter = document.getElementById("count");
const likeLabel = document.getElementById("like-label");
let count = 0;

likeBtn.addEventListener("click", () => {
    count = count + 1;
    counter.textContent = count;

    if (count >= 10) {
        likeLabel.textContent = "Liked!";
    }
});

const facts = [
    "I AM A GRADE 10-F STUDENT AT RICHMOND COLLEGE IN GALLE.",
    "I AM PASSIONATE ABOUT ART, DRAWING, GRAPHIC DESIGN, AND WEB DESIGN.",
    "I AM BUILDING MY OWN PORTFOLIO WEBSITE WITH HTML, CSS, AND JAVASCRIPT.",
    "I ENJOY LEARNING NEW CODING TRICKS IN VS CODE.",
    "MY FUTURE GOAL IS TO BECOME A SOFTWARE ENGINEER.",
];

const factBtn = document.getElementById("fact-btn");
const factText = document.getElementById("fact-text");

factBtn.addEventListener("click", () => {
    let randomIndex = Math.floor(Math.random() * facts.length);
    factText.textContent = facts[randomIndex];
});