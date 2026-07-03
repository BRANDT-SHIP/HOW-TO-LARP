let score = 0;
const button = document.getElementById("RightAnswer");
const buttonw1 = document.getElementById("Wrong2");
const buttonw2 = document.getElementById("Wrong3");
const buttonw3 = document.getElementById("Wrong4");
button.addEventListener("click", function() {
    score = score + 1;
    buttonw1.style.display="none";
    buttonw2.style.display="none";
    buttonw3.style.display="none";
})

const buttonw7 = document.getElementById("RightAnswer2");
const buttonw6 = document.getElementById("Wrong5");
const buttonw5 = document.getElementById("Wrong6");
const buttonw4 = document.getElementById("Wrong7");
buttonw7.addEventListener("click", function() {
    score = score + 1;
    buttonw4.style.display="none";
    buttonw5.style.display="none";
    buttonw6.style.display="none";
})

const buttonw8 = document.getElementById("RightAnswer3");
const buttonw9 = document.getElementById("Wrong8");
buttonw8.addEventListener("click", function() {
    score = score + 1;
    buttonw9.style.display="none";
})

const buttonw10 = document.getElementById("RightAnswer4");
const buttonw11 = document.getElementById("Wrong9");
buttonw10.addEventListener("click", function() {
    score = score + 1;
    buttonw11.style.display="none";
})

