const tvImage = document.querySelector("#screen");
const playButton = document.querySelector("#play");
const text = document.querySelector("#caption");
const changeButton = document.querySelector("#change");

const images = [
  "../images/about-tv/pic1.jpeg",
  "../images/about-tv/pic4.jpeg",
  "../images/about-tv/pic5.jpeg",
  "../images/about-tv/pic9.jpeg",
  "../images/about-tv/pic3.jpeg",
  "../images/about-tv/pic6.jpeg",
  "../images/about-tv/pic2.jpeg",
  "../images/about-tv/pic7.jpeg",
  "../images/about-tv/pic8.jpeg",
  "../images/about-tv/pic10.jpeg",
];

const captions = [
  "end of the road",
  "my niece and I at Monterey",
  "frolicking with my friends",
  "my beautiful chihuahua",
  "my parents in Hue, Vietnam",
  "me in Hue, Vietnam",
  "ichiko aoba now showing!",
  "my mom took this for me!",
  "arro's birthday, last year",
  "lounging around",
];

let index = 1;

let play = function () {
  tvImage.style.display = "block";
  playButton.style.display = "none";
  text.textContent = captions[0];
  changeButton.style.display = "block";
};

let changeImage = function () {
  tvImage.src = images[index];
  text.textContent = captions[index];

  index += 1;

  if (index === images.length) {
    index = 0;
  }
};

// timelapse
function pause(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

let harveyImages = document.querySelectorAll(".harvey-timelapse");

setTimeout(() => {
  animate_harvey();
}, 1000);

let animation_time = 200;
async function animate_harvey() {
  for (let i = 1; i < harveyImages.length; i++) {
    harveyImages[i].style.visibility = "visible";
    await pause(animation_time);
  }
  await pause(animation_time * 9);
  deanimate_harvey();
}

async function deanimate_harvey() {
  for (let i = harveyImages.length - 1; i > 0; i--) {
    harveyImages[i].style.visibility = "hidden";
    await pause(animation_time);
  }
  await pause(animation_time * 9);
  animate_harvey();
}
