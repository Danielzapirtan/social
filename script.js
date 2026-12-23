const n = document.querySelector("n");
const solutions = document.querySelector(".solutions");

let count = 6;

n.addEventListener("change", (event) => {
  event.preventDefault();
  count = n.value;
  renderSolutions();
});

function renderSolutions() {
  for (k = 6; k <= 1000000; k += 1) {
    l = k;
    for (j = 0; j < count; j++) {
      l = sdiv(l);
    }
    if (l == k) {
      const solution = document.createElement("div");
      solution.innerHTML = ``;
      for (j = 0; j < count; j++) {
        solution.innerHTML += `${l} `;
        l = sdiv(l);
      }
      solutions.appendChild(solution);
    }
  }
  solutions.innerHTML += `These are the solutions up to 1000000`;
}

function sdiv(l) {
  s = 0;
  for (k = 1; k <= l / k; k++) {
    if (l % k === 0) {
      if (k * k === l)
        s += k;
      else s += (k + l / k);
    }
  }
  return s - l;
}

renderSolutions();
