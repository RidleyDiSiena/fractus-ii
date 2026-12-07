"use strict";

(() => {
  // From seam_loop_propagation.py at cutoff 128. Each row holds electron
  // and third-family [full, conditional, full minus phase control].
  const contacts = [
    {width: "π/6", samples: [
      [[.338165, .959433, -.015218], [.230096, .840012, .017210]],
      [[.227409, .916847, .008846], [.181801, .674250, -.126441]],
      [[.594416, .992566, -.059784], [.028732, .998794, -.169060]],
    ]},
    {width: "π/3", samples: [
      [[.672168, .949229, -.003944], [.525367, .748018, -.015135]],
      [[.713452, .896206, .003271], [.362412, .487026, -.086979]],
      [[.797423, .992683, -.011536], [.238578, .998033, -.416314]],
    ]},
  ];
  const labels = ["All resolved modes", "Conditional first three", "Fourth phase set to third"];
  const families = ["Electron", "Third family"];
  const signedPercent = value => `${value > 0 ? "+" : "−"}${(100 * Math.abs(value)).toFixed(2)}`;
  const still = document.querySelector("#neutral-still");
  if (still) {
    still.innerHTML = contacts.map(({width, samples}) =>
      `<tr><th scope="row">${width}</th>${samples[1].map(([, , effect]) =>
        `<td>${signedPercent(effect)}</td>`
      ).join("")}</tr>`
    ).join("");
  }
  const ratio = document.querySelector("#neutral-ratio");
  if (!ratio) return;
  const chart = document.querySelector("#neutral-probabilities");

  function draw() {
    chart.innerHTML = contacts.map(({width, samples}) => {
      const groups = samples[Number(ratio.value)].map(([full, conditional, effect], index) => {
        const rows = [full, conditional, full - effect].map((value, comparison) =>
          `<li><span>${labels[comparison]}</span><strong>${(100 * value).toFixed(2)}%</strong>
            <span class="probability-track" aria-hidden="true"><span style="width:${100 * value}%"></span></span></li>`
        ).join("");
        return `<h4>${families[index]}</h4><ul class="probability-bars">${rows}</ul>
          <p class="probability-delta">Full minus phase control <strong>${signedPercent(effect)} pp</strong></p>`;
      }).join("");
      return `<section class="viz-card"><h3>Contact half-width ${width}</h3>${groups}</section>`;
    }).join("");
  }

  ratio.addEventListener("change", draw);
  draw();
})();
