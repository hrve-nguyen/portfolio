laptops = [
  document.querySelector("#laptop1"),
  document.querySelector("#laptop2"),
  document.querySelector("#laptop3"),
];

let deleting_in_progress = false;
function pause(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function showLaptops() {
  await pause(500);
  laptops[1].style.visibility = "visible";
  await pause(500);
  laptops[2].style.visibility = "visible";
  if (!laptops[0].matches(":hover")) {
    if (!deleting_in_progress) {
      hideLaptops();
      deleting_in_progress = true;
    }
  }
}

async function hideLaptops() {
  await pause(1000);

  laptops[2].style.visibility = "hidden";
  await pause(500);
  laptops[1].style.visibility = "hidden";
}

laptops[0].addEventListener("mouseenter", () => {
  laptops[0].style.paddingBottom = "20px";
  showLaptops();
  deleting_in_progress = false;
});

laptops[0].addEventListener("mouseleave", () => {
  laptops[0].style.paddingBottom = "0px";
  if (!deleting_in_progress) {
    hideLaptops();
    deleting_in_progress = true;
  }
});
