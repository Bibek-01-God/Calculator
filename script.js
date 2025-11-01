let display = document.getElementById("Display");

function insert(value) {
  display.value += value;
}

function clearAll() {
  display.value = "";
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function turnOff() {
  display.value = "";
  alert("Calculator OFF");
}

function sqrtValue() {
  try {
    display.value = Math.sqrt(eval(display.value)) || "";
  } catch {
    display.value = "Error";
  }
}

function calculate() {
  try {
    // Replace ÷ and × with / and * before evaluation
    let result = display.value.replace(/÷/g, "/").replace(/×/g, "*");
    display.value = eval(result);
  } catch {
    display.value = "Error";
  }
}

// ✅ Keyboard Support
document.addEventListener("keydown", function (event) {
  let key = event.key;

  if ("0123456789+-*/.%()".includes(key)) {
    insert(key);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculate();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape") {
    clearAll();
  } else if (key.toLowerCase() === "s") {
    // Press 's' to calculate square root quickly
    sqrtValue();
  }
});