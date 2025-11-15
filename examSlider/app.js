let index = 0;

const images = ["./viev1.webp", "./viev2.jpg", "./viev3.avif", "./viev4.jpg"];
const coruaselCont = document.getElementById("coruaselContainer");
coruaselCont.style.backgroundImage = `url(${images[index]})`;

const rightArr = document.getElementById("rightArr");
const leftArr = document.getElementById("leftArr");

const showImage = () => {
  if (index < images.length - 1) {
    index++;
    coruaselCont.style.backgroundImage = `url(${images[index]})`;
  } else {
    index = 0;
  }
};

rightArr.addEventListener("click", () => {
  if (index < images.length - 1) {
    index++;
    coruaselCont.style.backgroundImage = `url(${images[index]})`;
  } else {
    index = 0;
  }
});
leftArr.addEventListener("click", () => {
  if (index >= 0) {
    index--;
    coruaselCont.style.backgroundImage = `url(${images[index]})`;
  } else {
    index = images.length - 1;
  }
});
setInterval(showImage, 2000);
