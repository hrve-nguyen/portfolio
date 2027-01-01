const photos = document.querySelectorAll(".photo-closeup");
const popup = document.querySelector("#image-viewer");
const popup_image = document.querySelector("#image-viewed");
const close = document.querySelector("#close");
const next = document.querySelector("#next");
const back = document.querySelector("#back");
let cur_image = 1;
let popup_open = false;

for (let i = 0; i < photos.length; i++) {
  photos[i].addEventListener("click", function () {
    popup.style.visibility = "visible";
    popup_image.src =
      "../../images/summer-photobook/large/summer-" + (i + 1) + ".webp";
    cur_image = i + 1;
    popup_open = true;
  });
}

close.addEventListener("click", function () {
  popup.style.visibility = "hidden";
  popup_open = false;
});

function advanceImage() {
  cur_image += 1;
  cur_image = cur_image % photos.length;
  popup_image.src =
    "../../images/summer-photobook/large/summer-" + cur_image + ".webp";
}

function regressImage() {
  cur_image -= 1;
  if (cur_image <= 0) {
    cur_image = photos.length;
  }
  popup_image.src =
    "../../images/summer-photobook/large/summer-" + cur_image + ".webp";
}

next.addEventListener("click", advanceImage);

back.addEventListener("click", regressImage);

function pressKey(event) {
  let keyBoardKey = event.key;

  if (!popup_open) {
    return;
  }
  switch (true) {
    case keyBoardKey === "ArrowRight":
      advanceImage();
      break;
    case keyBoardKey === "ArrowLeft":
      regressImage();
      break;

    default:
      return;
  }
}

document.onkeydown = pressKey;

const loaded = {};

function fullPath(n) {
  return "../../images/summer-photobook/large/summer-" + n + ".webp";
}

function preload(n) {
  if (!loaded[n]) {
    loaded[n] = new Image();
    loaded[n].src = fullPath(n);
  }
  return loaded[n];
}

function showSharp(n) {
  popup_image.src = photos[n - 1].src;
  preload(n)
    .decode()
    .then(() => {
      if (cur_image === n) popup_image.src = fullPath(n);
    })
    .catch(() => {});

  preload((n % photos.length) + 1);
  preload(((n - 2 + photos.length) % photos.length) + 1);
}
