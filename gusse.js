const inp = document.getElementById("guessInput");
const Btn = document.getElementById("guessBtn");
const mystery = document.getElementById("mystery");
const message = document.getElementById("message");
const restartBtn = document.getElementById("restartBtn");
const attempts = document.getElementById("attempts");
const dots = document.querySelectorAll(".dot");
let x = Math.floor(Math.random() * 10) + 1;
let count = 0;
let won = false;
Btn.addEventListener("click", () => {
    if (inp.value.trim() !== "") { count++; }
    if (count > 5) {
        message.innerHTML = "ها شبيج عم نقلك ابدأ من جديد";
        return;
    }
    if (won) {
        message.innerHTML = "خلص ربحناك ذوق بقا";
        return;
    }
    if (inp.value.trim() === "") {
        message.innerHTML = "ادخل رقم يا اهبل";
    }
    if (inp.value.trim() == x && inp.value.trim() !== "") {
        won = true;
        message.innerHTML = "يا وحش";
        mystery.innerHTML = x;
        dots[count - 1].style.backgroundColor = "green";
        restartBtn.style = "display : block";


        if (count <= 5 && countwin > 1) {
            message.innerHTML = "خلص ربحناك ذوق بقا";
        }
    }
    else if (inp.value.trim() != x && inp.value.trim() !== "") {
        for (let i = 0; i < count; i++) {

            dots[i].style.backgroundColor = "red";
        }
        if (inp.value.trim() > x) {
            message.innerHTML = "أصغر";
        }
        else if (inp.value.trim() < x) {
            message.innerHTML = "أعلى";
        }
    }

    if (count >= 5 && inp.value !== "" && inp.value.trim() != x) {
        mystery.innerHTML = x;
        message.innerHTML = "يا معود ما تعرف تخمن؟";
        restartBtn.style = "display : block";
    }

});
restartBtn.addEventListener("click", () => {
    for (let i = 0; i < 5; i++) {
        dots[i].style.backgroundColor = "#ffff";
    }
    count = 0;
    mystery.innerHTML = "?";
    inp.value = "";
    x = Math.floor(Math.random() * 10) + 1;
    restartBtn.style = "display : none";
    message.innerHTML = "";
    won = false;
});