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
      "../../images/summer-photobook/summer-" + (i + 1) + ".png";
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
    "../../images/summer-photobook/summer-" + cur_image + ".png";
}

function regressImage() {
  cur_image -= 1;
  if (cur_image <= 0) {
    cur_image = photos.length;
  }
  popup_image.src =
    "../../images/summer-photobook/summer-" + cur_image + ".png";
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
