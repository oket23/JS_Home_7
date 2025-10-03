const elemetns = document.getElementsByClassName("element");

for (let item of elemetns) {
  const btn = item.querySelector(".btn");

  btn.addEventListener("click", () => {
    item.remove();
  });
}
