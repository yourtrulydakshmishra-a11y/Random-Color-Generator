const btn = document.getElementById("color");
const colorName = document.getElementById("colorName");

function generateHexCode(){
    return `#${Math.floor(Math.random() * 16777216).toString(16).padStart(6, '0').toUpperCase()}`;
}

btn.addEventListener('click', () => {
const newColor = generateHexCode();
document.body.style.backgroundColor = newColor;
colorName.textContent = newColor;
})

const resetBtn = document.getElementById("reset");

resetBtn.addEventListener('click', () => {
const newColor = "";
document.body.style.backgroundColor = newColor;
colorName.textContent = newColor;
})
