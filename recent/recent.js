laptops = [
  document.querySelector("#laptop1"),
  document.querySelector("#laptop2"),
  document.querySelector("#laptop3"),
];

function pause(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function showLaptops() {
  await pause(500);
  laptops[1].style.visibility = "visible";
  await pause(500);
  laptops[2].style.visibility = "visible";
}

async function hideLaptops() {
  laptops[1].style.visibility = "hidden";
  laptops[2].style.visibility = "hidden";
}

laptops[0].addEventListener("mouseenter", () => {
  laptops[0].style.paddingBottom = "20px";
  showLaptops();
});

laptops[0].addEventListener("mouseleave", () => {
  laptops[0].style.paddingBottom = "0px";
  hideLaptops();
});
