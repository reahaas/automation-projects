// ---------- Tabs ----------
const tabs = [...document.querySelectorAll('[role="tab"]')];

function selectTab(tab, updateHash = true) {
  tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  if (updateHash) history.replaceState(null, '', '#' + tab.getAttribute('aria-controls'));
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', e => {
    const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!dir) return;
    const next = tabs[(i + dir + tabs.length) % tabs.length];
    next.focus();
    selectTab(next);
  });
});

// Open the tab named in the URL hash (e.g. .../#network)
const fromHash = tabs.find(t => '#' + t.getAttribute('aria-controls') === location.hash);
if (fromHash) selectTab(fromHash, false);

// ---------- Test pyramid ----------
// Layers from top to bottom. Pyramid apex at (150,10), base 280 wide at y=200.
const LAYERS = [
  { key: 'e2e', label: 'E2E / System' },
  { key: 'integration', label: 'Integration' },
  { key: 'component', label: 'Component' },
  { key: 'unit', label: 'Unit' },
];

function pyramidSVG(highlight) {
  const top = 10, bottom = 200, cx = 150, half = 140;
  const h = (bottom - top) / LAYERS.length;
  const hw = y => ((y - top) / (bottom - top)) * half;
  let out = '';

  LAYERS.forEach((layer, i) => {
    const y1 = top + i * h, y2 = y1 + h;
    const on = highlight.includes(layer.key) ? ' on' : '';
    const pts = [
      [cx - hw(y1), y1], [cx + hw(y1), y1],
      [cx + hw(y2), y2], [cx - hw(y2), y2],
    ].map(p => p.join(',')).join(' ');
    out += `<polygon class="layer${on}" points="${pts}"/>`;
    const my = (y1 + y2) / 2;
    out += `<line class="leader" x1="${cx + hw(my) + 6}" y1="${my}" x2="300" y2="${my}"/>`;
    out += `<text class="pl${on}" x="306" y="${my + 4}">${layer.label}</text>`;
  });

  // Environment bar under the pyramid
  const envOn = highlight.includes('env') ? ' on' : '';
  out += `<rect class="layer${envOn}" x="10" y="210" width="280" height="28" rx="4"/>`;
  out += `<text class="pl${envOn}" x="306" y="228">Environment</text>`;

  // Post-run bracket beside the upper layers
  if (highlight.includes('after')) {
    out += `<path class="bracket" d="M430 14 H440 V${top + 2 * h - 4} H430"/>`;
    out += `<text class="pl on" x="448" y="${top + h + 4}">post-run</text>`;
  }

  return `<svg viewBox="0 0 520 248" role="img">${out}</svg>`;
}

document.querySelectorAll('.pyramid').forEach(fig => {
  fig.innerHTML = pyramidSVG(fig.dataset.highlight.split(','));
});
