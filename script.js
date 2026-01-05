const expr = document.getElementById("expression");
const res = document.getElementById("result");

let current = "";

document.querySelectorAll("button").forEach(btn => {
  btn.onclick = () => press(btn.textContent);
});

function press(val) {
  if (val === "AC") {
    current = "";
    update("0");
    return;
  }

  if (val === "⌫") {
    current = current.slice(0, -1);
    update(current || "0");
    return;
  }

  if (val === "=") {
    try {
      const answer = Function(
        `"use strict";return (${current
          .replace(/×/g, "*")
          .replace(/÷/g, "/")
          .replace(/−/g, "-")})`
      )();
      res.textContent = answer;
    } catch {
      res.textContent = "Error";
    }
    return;
  }

  current += val;
  expr.textContent = current;

  try {
    const live = Function(
      `"use strict";return (${current
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-")})`
    )();
    res.textContent = live;
  } catch {}
}

function update(v) {
  expr.textContent = "";
  res.textContent = v;
}
