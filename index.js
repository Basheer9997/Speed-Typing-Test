let speedTypingTestEl = document.getElementById("speedTypingTest");
let timerEl = document.getElementById("timer");
let quoteDisplayEl = document.getElementById("quoteDisplay");
let quoteInputEl = document.getElementById("quoteInput");
let resultEl = document.getElementById("result");
let submitBtnEl = document.getElementById("submitBtn");
let resetBtnEl = document.getElementById("resetBtn");
let spinnerEl = document.getElementById("spinner");
let counter = -1;
let uniqueId = null;
let quote = null;

function setTimer() {

    uniqueId = setInterval(function() {
        counter += 1;
        timerEl.textContent = counter;
    }, 1000);
}

function httpRequestGet() {
    spinnerEl.classList.remove("d-none");

    let url = "https://apis.ccbp.in/random-quote";
    let options = {
        method: "GET"
    };
    fetch(url, options)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsonData) {
            quote = jsonData.content;
            quoteDisplayEl.textContent = jsonData.content;
            spinnerEl.classList.add("d-none");
        });
    setTimer();
}

submitBtnEl.addEventListener("click", function() {
    let userText = quoteInputEl.value;
    let randomText = quote;
    if (userText === randomText) {
        clearInterval(uniqueId);
        resultEl.textContent = "You typed in " + counter + " seconds";
    } else {
        resultEl.textContent = "You typed incorrect sentence";
    }
})

resetBtnEl.addEventListener("click", function() {
    quoteInputEl.value = "";
    timerEl.textContent = 0;
    counter = 0;
    httpRequestGet();

});
httpRequestGet();