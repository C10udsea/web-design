// Small hand-drawn sprites on a 16 × 16 grid.
const sprites = {
  home: [
    ['#182741','M7 1h2v1h1v1h1v1h1V2h2v4h1v1h1v2h-2v6H2V9H0V7h1V6h1V5h2V4h1V3h1V2h1z'],
    ['#ff714e','M7 2h2v1h1v1h1v1h1v1h1v1h1v1h-2V7h-2V6H9V5H7v1H6v1H4v1H2V7h1V6h2V5h1V4h1z'],
    ['#ffebb3','M7 6h2v1h1v1h2v1h1v5h-3v-4H6v4H3V9h1V8h2V7h1z'],['#ae693c','M7 11h2v3H7z']
  ],
  folder: [
    ['#182741','M1 2h6v1h1v1h7v1h1v9h-1v1H1v-1H0V3h1z'],
    ['#ffb030','M1 3h5v1h1v1h7v1H9v1H1zM1 8h14v5h-1v1H1z'],
    ['#fff4ce','M2 6h6v1H2zM9 5h5v1H9zM1 8h13v1H1z'],
    ['#ffdb5a','M1 9h13v4H1zM8 7h6v1H8z']
  ],
  photo: [
    ['#182741','M1 3h14v1h1v10h-1v1H1v-1H0V4h1z'],
    ['#fff8db','M1 4h14v10H1z'],['#74ccff','M2 5h12v7H2z'],
    ['#ffdd59','M10 6h2v2h-2z'],['#29ae74','M2 10h1V9h1V8h2v1h1v1h2v1h1v1H2z'],
    ['#95d849','M7 12v-1h2v-1h2V9h2v1h1v2z']
  ],
  pencil: [
    ['#182741','M11 0h2v1h1v1h1v1h1v2h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v1H3v1H0v-3h1v-3h1V9h1V8h1V7h1V6h1V5h1V4h1V3h1V2h1V1h1z'],
    ['#ff7a8c','M11 1h2v1h1v1h1v2h-2V4h-1V3h-1V2h-1V1z'],
    ['#e5eff4','M9 3h1v1h1v1h1v1h1v1h-2V6h-1V5H9zM2 11h1v1h1v1h1v1H2z'],
    ['#ffb436','M7 5h1v1h1v1h1v2H9v1H8v1H7v1H5v-1H4v-1H3V9h1V8h1V7h1V6h1z'],
    ['#ffe781','M7 6h1v1H7v1H6v1H5v1H4V9h1V8h1V7h1z']
  ],
  sun: [
    ['currentColor','M7 0h2v2H7zM2 2h2v2H2zm10 0h2v2h-2zM0 7h2v2H0zm14 0h2v2h-2zM2 12h2v2H2zm10 0h2v2h-2zM7 14h2v2H7zM6 3h4v1h1v1h1v1h1v4h-1v1h-1v1h-1v1H6v-1H5v-1H4v-1H3V6h1V5h1V4h1z'],
    ['#ffb32b','M6 4h4v1h1v1h1v4h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1z'],
    ['#ffdf50','M6 4h3v1h1v1h1v3h-1v1H9v1H6v-1H5V9H4V6h1V5h1z']
  ],
  moon: [['#fff2bd','M6 1h4v1H8v2H7v4h1v2h2v1h4v-1h1v2h-2v2h-2v1H5v-1H3v-2H2v-2H1V6h1V4h2V2h2zM12 2h1v2h2v1h-2v2h-1V5h-2V4h2z']],
  music: [['currentColor','M6 3h4V2h5v10h-1v1h-3v-1h-1v-2h1V9h2V6h-3v1H8v7H7v1H3v-1H2v-3h1v-1h3z']],
  play: [['currentColor','M3 1h2v1h2v2h2v1h2v1h2v1h1v2h-1v1h-2v1H9v1H7v2H5v1H3z']],
  dice: [
    ['currentColor','M2 1h12v1h1v12h-1v1H2v-1H1V2h1z'],
    ['#fffef4','M3 2h10v1h1v9H2V3h1z'],['#a8bbd2','M2 12h12v1h-1v1H3v-1H2z'],
    ['#182741','M4 4h2v2H4zm6 0h2v2h-2zM4 9h2v2H4zm6 0h2v2h-2z'],['#f85c4f','M7 6h2v3H7z']
  ],
  heart: [
    ['#182741','M2 2h4v1h1v1h2V3h1V2h4v1h1v1h1v5h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4v-1H3v-1H2v-1H1V9H0V4h1V3h1z'],
    ['#d53345','M2 3h4v1h1v1h2V4h1V3h4v1h1v5h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4v-1H3v-1H2V9H1V4h1z'],
    ['#ff5964','M2 3h4v1h1v1h2V4h1V3h3v5h-1v1h-1v1h-1v1H9v1H6v-1H4v-1H3V9H2V8H1V4h1z'],
    ['white','M3 4h2v1H4v2H2V5h1z']
  ],
  star: [['#1c2944','M7 0h2v3h1v2h1v1h2v1h3v2h-3v1h-2v1h-1v2H9v3H7v-3H6v-2H5v-1H3V9H0V7h3V6h2V5h1V3h1z'],['#ffde45','M7 4h2v2h1v1h2v2h-2v1H9v2H7v-2H6V9H4V7h2V6h1z']],
  arrow: [['currentColor','M8 2h2v2h2v2h2v1h1v2h-1v1h-2v2h-2v2H8v-2h1v-2h2V9H1V7h10V6H9V4H8z']],
  open: [['currentColor','M5 2h9v9h-2V6h-1v1h-1v1H9v1H8v1H7v1H6v1H5v1H4v1H2v-2h1v-1h1v-1h1V9h1V8h1V7h1V6h1V5h1V4H5z']],
  close: [['currentColor','M2 2h2v1h1v1h1v1h1v1h2V5h1V4h1V3h1V2h2v2h-1v1h-1v1h-1v1h-1v2h1v1h1v1h1v1h1v2h-2v-1h-1v-1h-1v-1H9v-1H7v1H6v1H5v1H4v1H2v-2h1v-1h1v-1h1V9h1V7H5V6H4V5H3V4H2z']],
  search: [['currentColor','M4 1h6v1h1v1h1v1h1v6h-1v1h1v1h1v1h1v2h-2v-1h-1v-1h-1v-1h-1v1H4v-1H3v-1H2v-1H1V4h1V3h1V2h1zM5 3v1H4v1H3v4h1v1h1v1h4v-1h1V9h1V5h-1V4H9V3z']]
};
function icon(name) {
  const paths = sprites[name].map(([color,d]) => `<path fill="${color}" d="${d}" fill-rule="evenodd"/>`).join('');
  return `<svg class="icon ${name}" viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges">${paths}</svg>`;
}
document.querySelectorAll('[data-icon]').forEach(el => el.outerHTML = icon(el.dataset.icon));
