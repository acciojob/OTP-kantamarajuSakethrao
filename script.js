const inputs = document.querySelectorAll(".code");

inputs[0].focus();

inputs.forEach((input, index) => {
  // Move forward after typing a digit
  input.addEventListener("input", () => {
    if (input.value.length === 1 && index < inputs.length - 1) {
      inputs[index + 1].focus();
    }
  });

  // Move backward on Backspace
  input.addEventListener("keydown", (e) => {
    if (e.key === "Backspace") {
		e.preventDefault();
		input.value="";
      if (input.value === "" && index > 0) {
        inputs[index - 1].focus();
        inputs[index - 1].value = "";
      } else {
        input.value = "";
      }
    }
  });
});