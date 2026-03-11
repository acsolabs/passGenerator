// ----------------------------------------------------------------------------
const passLengthInput = document.getElementById("password-length");
const passLengthDisplay = document.getElementById("display-password-length");
const generateButton = document.getElementById("generateButton");

passLengthInput.addEventListener("input", (e) => {
  passLengthDisplay.value = e.target.value;
});

const getPassGenerator = () => {};

generateButton.addEventListener("click", getPassGenerator);
