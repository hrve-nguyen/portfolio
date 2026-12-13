function pause(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

let lambs = document.querySelectorAll(".lambs");

setTimeout(() => {
  animate_lambs();
}, 500);

let animation_time = 1000;
async function animate_lambs() {
  for (let i = 0; i < lambs.length; i++) {
    lambs[i].style.visibility = "visible";
    await pause(animation_time);
    if (i == lambs.length - 1) {
      await pause(animation_time / 2);
    }
    lambs[i].style.visibility = "hidden";
  }
  await pause(animation_time);
  animate_lambs();
  //   await pause(animation_time * 9);
}
