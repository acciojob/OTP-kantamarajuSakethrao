//your JS code here. If required.
const heading = document.querySelector("#verification-heading");
const inputs = document.querySelectorAll(".code");

// Focus the first box automatically when the page loads
inputs[0].focus();

inputs.forEach(function (input, index) {
  // Use 'keydown' or 'keyup' instead of 'click' to detect typing
  input.addEventListener("keydown", function (e) {
    
    // 1. Handle numeric input (0-9)
    if (e.key >= 0 && e.key <= 9) {
      inputs[index].value = ""; // Clear existing value if overwriting
      setTimeout(() => {
        if (index < inputs.length - 1) {
          inputs[index + 1].focus();
        }
      }, 10);
    } 
    
    // 2. Handle Backspace
    else if (e.key === "Backspace") {
      if (input.value === "" && index > 0) {
        inputs[index - 1].focus();
        inputs[index - 1].value = "";
      }
    }
  });
});