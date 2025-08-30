// const elItem = document.getElementById("light");

// document.addEventListener("mousemove", (evt) => {
//   console.log(elItem);

//   elItem.style.cssText = `
// position: absolute;
// top: ${evt.clientY - 170}px;
// left: ${evt.clientX - 150}px;
// `;
// });

const elImg = document.getElementById("img");

document.querySelectorAll(".btn").forEach((el) => {
  el.addEventListener("click", (evt) => {
    elImg.src = `/images/${evt.target.innerText}.png`;
  });
});
