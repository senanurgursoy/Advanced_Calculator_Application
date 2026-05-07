const display1El = document.querySelector(".display-1");
const display2El = document.querySelector(".display-2");
const tempResultEl = document.querySelector(".temp-result");
const numbersEl = document.querySelectorAll(".number");
const operationEl = document.querySelectorAll(".operation");
const equalEl = document.querySelector(".equal");
const clearAllEl = document.querySelector(".all-clear");
const clearLastEl = document.querySelector(".last-entity-clear");
const backspaceEl = document.querySelector(".backspace");
const toggleSignEl = document.querySelector(".toggleSign");
const squareEl = document.querySelector(".square");
const squareRootEl = document.querySelector(".squareRoot");
const reciprocalEl = document.querySelector(".reciprocal");
const historyListEl = document.querySelector(".history-list");
const clearHistoryEl = document.querySelector(".clear-history");


let dis1Num = "";
let dis2Num = "";
let result = null;
let lastOperation = "";
let haveDot = false;
let equalsPressed = false;

numbersEl.forEach((number) => {
    number.addEventListener("click", (e) => {
        if (equalsPressed) {
            dis1Num = "";
            dis2Num = "";
            result = null;
            lastOperation = "";
            haveDot = false;
            display1El.innerText = "";
            tempResultEl.innerText = "";
            equalsPressed = false;
        }
        if (e.target.innerText === "." && !haveDot) {
            haveDot = true;
        } else if (e.target.innerText === "." && haveDot) {
            return;
        }
        dis2Num += e.target.innerText;
        display2El.innerText = dis2Num;
    });
});

operationEl.forEach((operation) => {
    operation.addEventListener("click", (e) => {
        if (!dis2Num) return;
        if (equalsPressed) {
            dis1Num = display2El.innerText + " " + e.target.innerText + " ";
            display1El.innerText = dis1Num;
            dis2Num = "";
            equalsPressed = false;
            lastOperation = e.target.innerText;
            return;
        }
            haveDot = false;
            const operationName = e.target.innerText;
            if (dis1Num && dis2Num && lastOperation) {
                mathOperation();
            } else {
                result = parseFloat(dis2Num);
            }
            clearVar(operationName);
            lastOperation = operationName;
            console.log(result);

    });
});
function clearVar(name = "") {
    dis1Num += dis2Num + " " + name + " ";
    display1El.innerText = dis1Num;
    display2El.innerText = "";
    dis2Num = "";
    tempResultEl.innerText = result;
    if (isNaN(result) || !isFinite(result)) {
        display2El.innerText = "NaN";
        tempResultEl.innerText = "";
        dis2Num = "";
        result = 0;
    }
}

function mathOperation() {

    if (lastOperation === "x") {
        result = parseFloat(result) * parseFloat(dis2Num);
    } else if (lastOperation === "+") {
        result = parseFloat(result) + parseFloat(dis2Num);
    } else if (lastOperation === "-") {
        result = parseFloat(result) - parseFloat(dis2Num);
    } else if (lastOperation === "/") {
        result = parseFloat(result) / parseFloat(dis2Num);
    } else if (lastOperation === "%") {
        result = parseFloat(result) % parseFloat(dis2Num);
    }
    if (isNaN(result) || !isFinite(result)) {
        result = 0;
    }
}

equalEl.addEventListener("click", () => {
    if (!dis2Num || !dis1Num) return;
    haveDot = false;
    mathOperation();
    if (isNaN(result) || !isFinite(result)) {
        display2El.innerText = "NaN";
        tempResultEl.innerText = "";
        dis2Num = "";
        equalsPressed = true;
        return;
    }

    clearVar();
    display2El.innerText = result;
    tempResultEl.innerText = "";

    const historyItem = document.createElement("div");
    historyItem.classList.add("history-item");
    historyItem.innerText = `${dis1Num} = ${result}`;
    historyListEl.appendChild(historyItem);
    historyListEl.insertBefore(historyItem, historyListEl.firstChild);

    dis2Num = result;
    dis1Num = "";
    equalsPressed = true;
});

clearAllEl.addEventListener("click", () => {
    dis1Num = "";
    dis2Num = "";
    display1El.innerText = "";
    display2El.innerText = "";
    result = "";
    tempResultEl.innerText = "";
    equalsPressed = false;
});

clearLastEl.addEventListener("click", () => {
    display2El.innerText = "";
    dis2Num = "";
});

backspaceEl.addEventListener("click", () => {
    if (equalsPressed) {
        dis2Num = String(result).slice(0, -1);
        equalsPressed = false;
    } else {
        dis2Num = dis2Num.slice(0, -1);
    }
    display2El.innerText = dis2Num;

});

toggleSignEl.addEventListener("click", () => {
    if (!dis2Num) return;
    const num = parseFloat(dis2Num);
    if (isNaN(num) || !isFinite(num)) {
        dis2Num = "";
        return;
    }
    dis2Num = String(parseFloat(dis2Num) * -1);
    display2El.innerText = dis2Num;
    addHistoryItem(`(${dis2Num}^2)`);
    equalsPressed = true;
});

squareEl.addEventListener("click", () => {
    if (!dis2Num) return;
    if (!dis2Num) return;
    const num = parseFloat(dis2Num);
    if (isNaN(num) || !isFinite(num)) {
        dis2Num = "";
        return;
    }
    dis2Num = String(Math.pow(parseFloat(dis2Num), 2));
    display2El.innerText = dis2Num;
    addHistoryItem(`(${dis2Num}^2)`);
    equalsPressed = true;
});

squareRootEl.addEventListener("click", () => {
    if (!dis2Num) return;
    if (!dis2Num) return;
    const num = parseFloat(dis2Num);
    if (isNaN(num) || !isFinite(num)) {
        dis2Num = "";
        return;
    }
    dis2Num = String(Math.sqrt(parseFloat(dis2Num)));
    display2El.innerText = dis2Num;
    addHistoryItem(`√${dis2Num}`);
    equalsPressed = true;

});

reciprocalEl.addEventListener("click", () => {
    if (!dis2Num) return;
    if (!dis2Num) return;
    const num = parseFloat(dis2Num);
    if (isNaN(num) || !isFinite(num)) {
        dis2Num = "";
        return;
    }
    dis2Num = String(1 / parseFloat(dis2Num));
    display2El.innerText = dis2Num;
    addHistoryItem(`1 / ${dis2Num}`);
    equalsPressed = true;

});

window.addEventListener("keydown", (e) => {
    if (
        e.key === "0" ||
        e.key === "1" ||
        e.key === "2" ||
        e.key === "3" ||
        e.key === "4" ||
        e.key === "5" ||
        e.key === "6" ||
        e.key === "7" ||
        e.key === "8" ||
        e.key === "9" ||
        e.key === "."
    ) {
        clickButtonEl(e.key);
        // console.log(e.key)
    } else if (e.key === "+" || e.key === "-" || e.key === "/" || e.key === "%") {
        clickOperation(e.key);
    } else if (e.key === "*") {
        clickOperation("x");
        // console.log(e.key)
    } else if (e.key === "Enter" || e.key === "=") {
        clickEqual();
    }
    // console.log(e.key)
});
function clickButtonEl(key) {
    numbersEl.forEach((button) => {
        if (button.innerText === key) {
            button.click();
        }
    });
}
function clickOperation(key) {
    operationEl.forEach((operation) => {
        if (operation.innerText === key) {
            operation.click();
        }
    });
}
function clickEqual() {
    equalEl.click();
}

clearHistoryEl.addEventListener("click", () => {
    historyListEl.innerHTML = "";
});

function addHistoryItem(text) {
    const historyItem = document.createElement("div");
    historyItem.classList.add("history-item");
    historyItem.innerText = text;
    historyListEl.appendChild(historyItem);
    historyListEl.insertBefore(historyItem, historyListEl.firstChild);
}