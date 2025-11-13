// Ensure code runs after the page loads
window.addEventListener("DOMContentLoaded", () => {
  let visible = true;
  let fontToggle = true;
  let sizeToggle = true;

  // Change title font
  document.getElementById("btnFont").addEventListener("click", () => {
    const title = document.getElementById("mainTitle");
    if (fontToggle) {
      title.style.fontFamily = "Courier New, monospace";
    } else {
      title.style.fontFamily = "Times New Roman, serif";
    }
    fontToggle = !fontToggle;
  });

  // Change title font size
  document.getElementById("btnFontSize").addEventListener("click", () => {
    const title = document.getElementById("mainTitle");
    if (sizeToggle) {
      title.style.fontSize = "32px";
    } else {
      title.style.fontSize = "22px";
    }
    sizeToggle = !sizeToggle;
  });

  // Change background color
  document.getElementById("btnColor").addEventListener("click", () => {
    const container = document.getElementById("countries");
    if (container.style.backgroundColor === "lightblue") {
      container.style.backgroundColor = "antiquewhite";
    } else {
      container.style.backgroundColor = "lightblue";
    }
  });

  // Hide/Show all cities
  document.getElementById("btnToggle").addEventListener("click", () => {
    const cities = document.querySelectorAll(".city");
    if (visible) {
      cities.forEach((c) => (c.style.display = "none"));
    } else {
      cities.forEach((c) => (c.style.display = "block"));
    }
    visible = !visible;
  });
});

// Perform basic arithmetic operations with if...else
function calculate(operation) {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  let result;

  if (isNaN(num1) || isNaN(num2)) {
    result = "Please enter valid numbers!";
  } else if (operation === "add") {
    result = num1 + num2;
  } else if (operation === "subtract") {
    result = num1 - num2;
  } else if (operation === "multiply") {
    result = num1 * num2;
  } else if (operation === "divide") {
    if (num2 !== 0) {
      result = num1 / num2;
    } else {
      result = "Cannot divide by zero!";
    }
  } else {
    result = "Unknown operation!";
  }

  document.getElementById("result").innerHTML = "Result: " + result;
}
