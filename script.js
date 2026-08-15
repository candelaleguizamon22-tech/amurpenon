const CAPTIONS = [
  "perdon amor, te amo ame pasar estos 10 meses cn vos, soy r gde a veces dejame😭🧑‍🦼‍➡️ teneme paciencia plis, te amo mala",
  "quiero que me cocines, y seguir regalandote cartitas cute, te amo juguemos the forest",
  "dame bola, te amo dale perdoname mala sos r dramatica y r forra puta, m tratas r mal basta",
  "me gusta tu sonrisa y tus besos cn amor te amo",
  "me gusta estar cn vs en tu casa sin pensar en la hora",
  "me haces llorar si m gritas mala, estuve r mala yo tmb perdon te digo real",
  "sos el amor de my life dale hablame ya t pedi perdon zorra loco",
  "te garcho?",
  "mi terroncito de achucarr mi memenino pretioto ninoo mi amuurr que ninomemee cotitaninaa"
];

const LETTER_LINES = [
  "Perdón meme,",
  "te extraño",
  "más de lo que las palabras pueden decir.",
  "No pasa un solo día",
  "en el que no piense en vos.",
  "Escribí esto línea por línea,",
  "porque cada palabra sale del corazón.",
  "Volve a mí, mi mala.",
  "Te quiero para siempre."
];

const PHOTOS = 9;

function renderGallery() {
  const grid = document.getElementById("grid");
  const cards = [];
  for (let i = 0; i < PHOTOS; i++) {
    const caption = CAPTIONS[i] ? CAPTIONS[i] : "texto " + (i + 1);
    cards.push(
      '<figure class="card">' +
        '<img src="images/photo' + (i + 1) + '.jpg" alt="Momento ' + (i + 1) + '" loading="lazy">' +
        "<figcaption>" + caption + "</figcaption>" +
      "</figure>"
    );
  }
  grid.innerHTML = cards.join("");
}

function createBats(count) {
  const container = document.getElementById("bats");
  const svgNS = "http://www.w3.org/2000/svg";
  const batPath =
    "M 64.449,60.12 C 64.449,60.12 62.327,51.188 59.637,47.635 " +
    "56.38,43.342 51.742,39.863 46.708,37.963 42.279,36.297 37.234,36.149 32.545,36.828 " +
    "29.548,37.26 24.058,40.097 24.058,40.097 24.058,40.097 24.564,37.778 24.045,36.828 " +
    "23.293,35.483 21.627,34.805 20.159,34.36 18.913,33.99 17.544,34.151 16.261,34.311 " +
    "14.854,34.484 13.46,34.842 12.153,35.397 10.759,36.001 9.5125,36.889 8.2788,37.79 " +
    "7.2055,38.567 6.1322,39.394 5.2316,40.381 4.3557,41.343 3.7018,42.478 2.974,43.564 " +
    "2.1104,44.859 0.45725,47.524 0.45725,47.524 0.45725,47.524 4.6271,37.568 7.588,33.077 " +
    "10.154,29.179 13.3,25.651 16.68,22.431 19.789,19.47 23.243,16.852 26.883,14.562 " +
    "30.646,12.19 38.8,8.5455 38.8,8.5455 38.8,8.5455 38.911,10.016 39.047,10.739 " +
    "39.195,11.559 39.479,12.353 39.689,13.161 39.898,13.985 40.318,15.634 40.318,15.634 " +
    "40.318,15.634 43.353,16.107 44.858,16.392 47.214,16.837 49.558,17.35 51.902,17.878 " +
    "53.864,18.322 57.762,19.285 57.762,19.285 57.762,19.285 58.391,16.91 58.7,15.721 " +
    "59.02,14.51 59.65,12.086 59.65,12.086 60.365,13.269 61.081,14.451 61.796,15.634 " +
    "61.796,15.634 63.585,15.538 64.473,15.538 65.362,15.538 67.15,15.634 67.15,15.634 " +
    "67.878,14.468 68.594,13.301 69.322,12.136 69.322,12.136 69.865,14.463 70.198,15.613 " +
    "70.543,16.848 71.357,19.285 71.357,19.285 71.357,19.285 75.342,18.545 77.316,18.1 " +
    "79.487,17.607 81.609,16.933 83.793,16.471 85.384,16.133 88.592,15.634 88.592,15.634 " +
    "88.592,15.634 89.085,13.916 89.32,13.052 89.554,12.203 89.764,11.352 89.986,10.5 " +
    "90.134,9.9321 90.406,8.7922 90.406,8.7922 90.406,8.7922 99.436,12.919 103.53,15.69 " +
    "107.34,18.273 110.82,21.345 114.03,24.651 117.28,27.995 120.3,31.622 122.79,35.569 " +
    "125.02,39.098 128.24,46.858 128.24,46.858 128.24,46.858 126.81,44.267 125.91,43.107 " +
    "125.1,42.034 124.12,41.096 123.15,40.171 122.11,39.184 121.06,38.21 119.89,37.395 " +
    "118.66,36.519 117.37,35.656 115.96,35.113 114.55,34.57 113.03,34.249 111.51,34.2 " +
    "110.23,34.151 108.87,34.225 107.68,34.731 106.65,35.175 105.52,35.804 105.02,36.815 " +
    "104.56,37.765 105,39.986 105,39.986 105,39.986 99.671,37.321 96.771,36.865 " +
    "92.429,36.186 87.765,36.1 83.62,37.531 78.352,39.345 73.479,42.824 69.976,47.154 " +
    "67.027,50.805 64.449,60.12 64.449,60.12 Z";
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 128.7 68.138");
    svg.setAttribute("class", "bat");
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", batPath);
    svg.appendChild(path);

    const scale = 0.18 + Math.random() * 0.3;
    svg.style.width = 128.7 * scale + "px";
    svg.style.height = 68.138 * scale + "px";
    svg.style.top = Math.random() * 90 + "%";
    svg.style.left = Math.random() * 92 + "%";
    svg.style.animationDuration = (7 + Math.random() * 7) + "s, " + (4 + Math.random() * 4) + "s";
    svg.style.animationDelay = (-Math.random() * 10) + "s, " + (-Math.random() * 6) + "s";
    frag.appendChild(svg);
  }
  container.appendChild(frag);
}

function setupTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem("amorr-theme");
  if (saved) root.setAttribute("data-theme", saved);
  updateThemeIcons();
}

function toggleTheme() {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("amorr-theme", next);
  updateThemeIcons();
}

function updateThemeIcons() {
  const dark = document.documentElement.getAttribute("data-theme") === "dark";
  document.getElementById("iconMoon").style.display = dark ? "none" : "block";
  document.getElementById("iconSun").style.display = dark ? "block" : "none";
}

function setupMusic() {
  const btn = document.getElementById("musicToggle");
  const iframe = document.getElementById("sc-widget");
  let widget = null;
  let playing = false;
  function initWidget() {
    if (widget || typeof SC === "undefined") return;
    widget = SC.Widget(iframe);
    widget.bind(SC.Widget.Events.PLAY, function () {
      playing = true;
      btn.classList.add("playing");
      document.getElementById("iconNote").style.display = "none";
      document.getElementById("iconPause").style.display = "block";
    });
    widget.bind(SC.Widget.Events.PAUSE, function () {
      playing = false;
      btn.classList.remove("playing");
      document.getElementById("iconNote").style.display = "block";
      document.getElementById("iconPause").style.display = "none";
    });
    widget.bind(SC.Widget.Events.FINISH, function () {
      playing = false;
      btn.classList.remove("playing");
      document.getElementById("iconNote").style.display = "block";
      document.getElementById("iconPause").style.display = "none";
    });
  }
  btn.addEventListener("click", function () {
    initWidget();
    if (!widget) return;
    if (playing) {
      widget.pause();
    } else {
      widget.play();
    }
  });
}

function setupLetter() {
  const btn = document.getElementById("revealBtn");
  const linesBox = document.getElementById("letterLines");
  let index = 0;
  btn.addEventListener("click", function () {
    if (index >= LETTER_LINES.length) return;
    const line = document.createElement("p");
    line.className = "letter-line" + (index === LETTER_LINES.length - 1 ? " letter-sign" : "");
    line.textContent = LETTER_LINES[index];
    linesBox.appendChild(line);
    index++;
    if (index >= LETTER_LINES.length) {
      btn.textContent = "Te quiero <3";
      btn.disabled = true;
      btn.style.opacity = "0.6";
    } else {
      btn.textContent = "Seguir revelando (" + index + "/" + LETTER_LINES.length + ")";
    }
  });
}

renderGallery();
createBats(14);
setupTheme();
setupMusic();
setupLetter();

document.getElementById("themeToggle").addEventListener("click", toggleTheme);
