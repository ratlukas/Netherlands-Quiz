const htmlQuestions = [document.getElementById("q1-text"), document.getElementById("q2-text"), document.getElementById("q3-text"), document.getElementById("q4-text"), document.getElementById("q5-text")];
const htmlOptions = [
  [{input: document.getElementById("q1-a1"), label: document.getElementById("q1-a1-label")}, {input: document.getElementById("q1-a2"), label: document.getElementById("q1-a2-label")}, {input: document.getElementById("q1-a3"), label: document.getElementById("q1-a3-label")}],
  [{input: document.getElementById("q2-a1"), label: document.getElementById("q2-a1-label")}, {input: document.getElementById("q2-a2"), label: document.getElementById("q2-a2-label")}, {input: document.getElementById("q2-a3"), label: document.getElementById("q2-a3-label")}],
  [{input: document.getElementById("q3-a1"), label: document.getElementById("q3-a1-label")}, {input: document.getElementById("q3-a2"), label: document.getElementById("q3-a2-label")}, {input: document.getElementById("q3-a3"), label: document.getElementById("q3-a3-label")}],
  [{input: document.getElementById("q4-a1"), label: document.getElementById("q4-a1-label")}, {input: document.getElementById("q4-a2"), label: document.getElementById("q4-a2-label")}, {input: document.getElementById("q4-a3"), label: document.getElementById("q4-a3-label")}],
  [{input: document.getElementById("q5-a1"), label: document.getElementById("q5-a1-label")}, {input: document.getElementById("q5-a2"), label: document.getElementById("q5-a2-label")}, {input: document.getElementById("q5-a3"), label: document.getElementById("q5-a3-label")}]
];
const checkButton = document.getElementById("check-button");
const output = document.getElementById("output");
let usedQuestions = [];
let usedOptions = [];
let generated;
let q;
let checked = false;

async function fetchQuestions() {
    try {
        const response = await fetch("questions.json");
        if (!response.ok) {
            throw new Error(response.status);
        }
        const questionsJson = await response.json();

        for (let i = 0; i < htmlQuestions.length; i++) {
            usedOptions = [];
            q = randomizedQuestion(questionsJson.questions.length);
            htmlQuestions[i].innerHTML = questionsJson.questions[q].question;
            currentOption = htmlOptions[i]
            for (let b = 0; b < 3; b++) {
                o = randomizedOption()
                currentOption[b].label.innerHTML = questionsJson.questions[q].options[o]
                currentOption[b].input.value = questionsJson.questions[q].options[o]
            }
        }

    }
    catch (error) {
    document.getElementById("questions").innerHTML = "Unable to fetch questions: " + error;
  }
}

async function fetchAnswers() {
    try {
        const AnsResponse = await fetch("questions.json");
        if (!AnsResponse.ok) {
            throw new Error(AnsResponse.status);
        }
        const answersJson = await AnsResponse.json();
        return answersJson;

    }
    catch (error) {
    document.getElementById("questions").innerHTML = "Unable to fetch answers: " + error;
    }
}

function randomizedQuestion(max){
    while (true) {
        generated = Math.floor(Math.random() * max);
        if (!usedQuestions.includes(generated))
        {
            break;
        }
    }
    usedQuestions.push(generated)
    return generated;
}

function randomizedOption() {
    while (true) {
        opt = Math.floor(Math.random() * 3);
        if (!usedOptions.includes(opt))
        {
            break;
        }
    }
    usedOptions.push(opt)
    return opt;
}

function lockIn() {
    let inputs = document.getElementsByClassName("inputs");
    for (let i=0; i < inputs.length; i++) {
        inputs[i].disabled = true;
    }  
}

//add to questions a wrong text

async function checkResults() {
    if (checked == false) {
        lockIn();
        output.classList -= "hidden";
        correctAns = await fetchAnswers()
        let amountCorrect = 0
        for (let i = 0; i < usedQuestions.length; i++) {
            let currentQ = htmlOptions[i];
            let qNum = i+1;
            let answer = document.querySelector(`input[name="q${qNum}"]:checked`);
            let ansOutput = document.getElementById(`q${qNum}-output`);
            if (answer?.value == correctAns.questions[usedQuestions[i]].answer) {
                amountCorrect++;
                ansOutput.innerHTML = "Correct!";
                ansOutput.classList = "correct-ans";
            }
            else {
                ansOutput.innerHTML = `Wrong. ${correctAns.questions[usedQuestions[i]].fact}`;
                ansOutput.classList = "incorrect-ans";
                if (answer != null && answer != undefined) {
                    id = answer.id
                    document.getElementById(`${id}-label`).classList += "incorrect";
                }
            }
            for (let u = 0; u < currentQ.length; u++) {
                if (currentQ[u].input.value == correctAns.questions[usedQuestions[i]].answer) {
                    currentQ[u].label.classList += "correct";
                }
            }
        }
        checked = true;
        output.innerHTML = `You got ${amountCorrect}/5 answers correct`;
    }
}

function clearSelections() {
    let inputs = document.getElementsByClassName("inputs");
    for (let i=0; i < inputs.length; i++) {
        inputs[i].checked = false;
    }  
}

clearSelections()
fetchQuestions()

checkButton.addEventListener("click", checkResults)