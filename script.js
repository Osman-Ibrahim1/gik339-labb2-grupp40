"use strict";

const checkbox = document.getElementById("divStyle");
const textfields = document.getElementsByClassName("textfield");
const button = document.querySelector("#removeButton");
const box = document.getElementsByTagName("div")[0];

function handleText(event) {
    console.log(event.target);

    if (event.target.id === "content") {
        box.textContent = event.target.value;
    }
}

checkbox.addEventListener("change", function () {
    box.style.backgroundColor =
        document.getElementById("color").value;
});

for (const textfield of textfields) {
    textfield.addEventListener("input", handleText);
}

button.addEventListener("click", function () {
    box.remove();
});