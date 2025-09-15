const input = document.getElementById("user-input");
const checkBtn = document.getElementById("check-btn");
const clearBtn = document.getElementById("clear-btn");
const result = document.getElementById("results-div");
const regex = /^(?:1\s?)?(?:\(\d{3}\)|(?:\d{3}))[-\s]?(?:\d{3}[-\s]?)\d{4}$/;

checkBtn.addEventListener("click", () => {
  const telNumber = input.value;
  if (isEmptyInput(input.value)) {
    alert("Please provide a phone number");
    input.focus();
    return;
  }

  result.classList.toggle("valid", isValidNumber(telNumber));
  result.classList.toggle("invalid", !isValidNumber(telNumber));

  result.textContent = isValidNumber(telNumber)
    ? `Valid US number: ${telNumber}`
    : `Invalid US number: ${telNumber}`;
});

clearBtn.addEventListener("click", () => {
  input.value = "";
  result.textContent = "";
  result.classList.remove();
  input.focus();
});

const isEmptyInput = (str) => (str.trim() === "" ? true : false);
const isValidNumber = (str) => regex.test(str);