"use strict";

(() => {
  const {slices, particles} = JSON.parse(document.querySelector("#slice-data").textContent);
  const select = document.querySelector("#slice-particle");
  const bands = document.querySelector("#slice-bands");
  const readout = document.querySelector("#slice-readout");
  const ticks = [1, 2, 4, 8, 16];
  const position = mass => 100 * Math.log(mass / .8) / Math.log(24 / .8);

  for (const {name, mass} of particles) {
    select.add(new Option(`${name} · ${mass} GeV`, mass));
  }

  function draw() {
    const mass = Number(select.value);
    const grid = ticks.map(tick => `<span style="left:${position(tick)}%"></span>`).join("");
    bands.innerHTML = slices.map(({imaginary, lower, upper}) =>
      `<div class="slice-band-row"><strong>Im(c) = ${imaginary}</strong><div class="slice-track">
        ${grid}<i style="left:${position(lower)}%;right:${100 - position(upper)}%"></i>
        <b style="left:${position(mass)}%"></b></div></div>`
    ).join("") + `<div class="slice-axis">${ticks.map(tick =>
      `<span style="left:${position(tick)}%">${tick}</span>`
    ).join("")}</div><div class="slice-axis-label">Input mass (GeV)</div>`;
    readout.innerHTML = slices.map(({imaginary, lower, upper}) =>
      `<tr><th scope="row">${imaginary}</th><td>${lower}–${upper}</td>
        <td>${mass >= Number(lower) && mass <= Number(upper) ? "Inside" : "Outside"}</td></tr>`
    ).join("");
  }

  select.addEventListener("change", draw);
  draw();
})();
