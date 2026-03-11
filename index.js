// ----------------------------     PASSWORD GENERATOR APP            ---------------------

// Variables
const passLengthInput = document.getElementById("password-length");
const passLengthDisplay = document.getElementById("display-password-length");
const passwordOutput = document.getElementById("password-output");
const generateButton = document.getElementById("generateButton");
const lowercaseOption = document.getElementById("lowercase");
const uppercaseOption = document.getElementById("uppercase");
const numberOption = document.getElementById("number");
const symbolOption = document.getElementById("symbol");

//datas
const lowercaseList = "azertyuiopqsdfghjklmwxcvbn";
const uppercaseList = lowercaseList.toUpperCase();
const numberList = "1234567890";
const symbolList = "&é#'{([-|è`_^ç@à])}=+$¤£^!§:/;.,?\"";

// handle range value event
passLengthInput.addEventListener("input", (e) => {
  passLengthDisplay.value = e.target.value;
});

//main function app
const getPassGenerator = () => {
  let data = [];
  let pass = "";

  if (lowercaseOption.checked) data.push(...lowercaseList);
  if (uppercaseOption.checked) data.push(...uppercaseList);
  if (numberOption.checked) data.push(...numberList);
  if (symbolOption.checked) data.push(...symbolList);

  for (let i = 0; i < passLengthDisplay.value; i++) {
    pass += data[Math.floor(Math.random() * data.length)];
  }
  passwordOutput.value = pass;
  generateButton.textContent = "Copy";

  // Clipboard
  passwordOutput.select();
  navigator.clipboard.writeText(passwordOutput.value);

  setTimeout(() => {
    generateButton.textContent = "Generate pass";
  }, 2000);
};

//callback main function in click Event
generateButton.addEventListener("click", getPassGenerator);
