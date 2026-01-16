const passwordEl = document.getElementById("password");
const lengthEl = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercaseEl = document.getElementById("uppercase");
const lowercaseEl = document.getElementById("lowercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");

lengthEl.addEventListener("input", () => {
  lengthValue.textContent = lengthEl.value;
});

function generatePassword() {
  const length = lengthEl.value;

  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()_+~|}{[]></-=";

  let characters = "";
  let password = "";

  if (uppercaseEl.checked) characters += upper;
  if (lowercaseEl.checked) characters += lower;
  if (numbersEl.checked) characters += numbers;
  if (symbolsEl.checked) characters += symbols;

  if (characters === "") {
    alert("Please select at least one option!");
    return;
  }

  for (let i = 0; i < length; i++) {
    password += characters.charAt(
      Math.floor(Math.random() * characters.length)
    );
  }

  passwordEl.value = password;
}

function copyPassword() {
  passwordEl.select();
  document.execCommand("copy");
  alert("Password copied!");
}