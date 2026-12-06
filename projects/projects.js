let background = document.querySelector("#couch");

var paths = [
  "../images/couch/couch1.webp",
  "../images/couch/couch2.webp",
  "../images/couch/couch3.webp",
  "../images/couch/couch2.webp",
  "../images/couch/couch1.webp",
];

//initial blink
setTimeout(() => {
  blink();
}, 1000);

//runs through blinking sequence
function blink() {
  let i = 0;

  const blinkInterval = setInterval(() => {
    if (i >= paths.length) {
      clearInterval(blinkInterval);
      return;
    }
    background.style.backgroundImage = `url("${paths[i++]}")`;
  }, 300);
}

//signals the blinking
setInterval(() => {
  blink();
}, 5000);
