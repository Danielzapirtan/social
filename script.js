const n = document.getElementById("n");
const solutions = document.querySelector(".solutions");

let count = 6;
n.value = count;

function sdiv(l) {
  let s = 0;
  for (let k = 1; k <= l / k; k++) {
    if (l % k === 0) {
      if (k * k === l)
        s += k;
      else s += (k + l / k);
    }
  }
  return s - l;
}

function renderSolutions() {
  solutions.innerHTML = ``;
  for (let k = 6; k <= 100000; k += 1) {
    l = k;
    for (let j = 0; j < count; j++) {
      l = sdiv(l);
    }
    if (l === k) {
      const solution = document.createElement("div");
      solution.innerHTML = ``;
      for (let j = 0; j < count; j++) {
        solution.innerHTML += `${l} `;
        l = sdiv(l);
      }
      solutions.appendChild(solution);
    }
  }
  solutions.innerHTML += `These are the solutions up to 100000`;
}

renderSolutions();

n.addEventListener("change", (event) => {
  event.preventDefault();
  if (n.value > 15)
    n.value = 15;
  count = n.value;
  renderSolutions();
});

