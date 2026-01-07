const lengthSlider = document.getElementById('length');
const lengthValue = document.getElementById('lengthValue');
const passwordDisplay = document.getElementById('passwordDisplay');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');

const upperSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerSet = "abcdefghijklmnopqrstuvwxyz";
const numberSet = "0123456789";
const symbolSet = "!@#$%^&*()_+=[]{}|;:,.<>?";

lengthSlider.addEventListener('input', () => {
  lengthValue.textContent = lengthSlider.value;
});

generateBtn.addEventListener('click', () => {
  const includeUpper = document.getElementById('uppercase').checked;
  const includeLower = document.getElementById('lowercase').checked;
  const includeNumber = document.getElementById('numbers').checked;
  const includeSymbol = document.getElementById('symbols').checked;

  let allChars = "";
  if (includeUpper) allChars += upperSet;
  if (includeLower) allChars += lowerSet;
  if (includeNumber) allChars += numberSet;
  if (includeSymbol) allChars += symbolSet;

  if (allChars.length === 0) {
    passwordDisplay.value = "⚠️ Select at least one option!";
    return;
  }

  let password = "";
  for (let i = 0; i < lengthSlider.value; i++) {
    const randomIndex = Math.floor(Math.random() * allChars.length);
    password += allChars[randomIndex];
  }
  passwordDisplay.value = password;
});

copyBtn.addEventListener('click', () => {
  if (passwordDisplay.value) {
    navigator.clipboard.writeText(passwordDisplay.value);
    alert("Password copied to clipboard!");
  }
});
