"use strict";

const popCont = document.getElementById("popCont");
popCont.style.display = "none";
let disp = popCont.style.display;
const btn = document.getElementById("okBtn");
btn.addEventListener("click", () => {
  if (popCont.style.display === "none") {
    popCont.style.display = "block";
  } else {
    popCont.style.display = "none";
  }
});
