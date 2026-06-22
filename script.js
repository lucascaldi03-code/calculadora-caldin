const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const historyList = document.getElementById("historyList");
const themeToggleBtn = document.getElementById("themeToggle");

let currentExpression = "";

function updateDisplay() {

    let visualExpression = currentExpression
        .replace(/Math\.PI/g, "π")
        .replace(/Math\.E/g, "e")
        .replace(/Math\.sqrt\(/g, "√(")
        .replace(/Math\.sin\(/g, "sin(")
        .replace(/Math\.cos\(/g, "cos(")
        .replace(/Math\.tan\(/g, "tan(")
        .replace(/Math\.log10\(/g, "log(")
        .replace(/\*/g, "×")
        .replace(/\//g, "÷");

    expressionDisplay.innerText = visualExpression;
}

function insert(value){
    currentExpression += value;
    updateDisplay();
}

function clearAll(){
    currentExpression = "";
    expressionDisplay.innerText = "";
    resultDisplay.innerText = "0";
}

function backspace(){
    currentExpression = currentExpression.slice(0,-1);
    updateDisplay();
}

function calculate(){

    try{

        let result = eval(currentExpression);

        if(result !== undefined){

            resultDisplay.innerText = result;

            const li = document.createElement("li");

            li.innerText =
                `${expressionDisplay.innerText} = ${result}`;

            historyList.prepend(li);

            currentExpression = result.toString();
        }

    }catch(error){

        resultDisplay.innerText = "Erro";
        currentExpression = "";
        expressionDisplay.innerText = "";
    }
}

themeToggleBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
        themeToggleBtn.innerText = "☀️";
    }else{
        themeToggleBtn.innerText = "🌙";
    }
});

document.addEventListener("keydown", (event) => {

    const key = event.key;

    if("0123456789+-*/().".includes(key)){
        insert(key);
    }

    if(key === "Enter"){
        calculate();
    }

    if(key === "Backspace"){
        backspace();
    }

    if(key === "Escape"){
        clearAll();
    }
});