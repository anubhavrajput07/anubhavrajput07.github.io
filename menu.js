/* =====================================================================
   WISE 2027 — menu and footer, shared by every page.

   This is the ONLY file you edit to change the menu or the footer.
     - Show a page in the menu:   change  show: false  ->  show: true
     - Hide a page from the menu: change  show: true   ->  show: false
     - Add a new page: copy _template.html, then add one line below.
   ===================================================================== */

var MENU = [
  { label: "Home", url: "index.html" },

  { label: "Authors", items: [
    { label: "Call for Papers",       url: "call-for-papers.html",  show: true  }
    // Later, e.g.: { label: "Accepted Papers", url: "accepted-papers.html", show: false }
  ]},

  // Later, e.g.:
  // { label: "Attend", items: [
  //   { label: "Registration", url: "registration.html", show: false }
  // ]},

  { label: "Organisation", items: [
    { label: "Organising Committee",  url: "committees.html",       show: true  }
  ]}
];

var SITE = {
  // Contact e-mail shown in the footer. Leave "" until it is decided.
  email: "",
  // Conference start and end, in Hangzhou time (+08:00), used by the countdown on the home page.
  start: "2027-11-01T09:00:00+08:00",
  end:   "2027-11-05T18:00:00+08:00"
};


/* ----- No need to edit below this line ----- */
(function () {
  var page = location.pathname.split("/").pop() || "index.html";
  var shown = [];   // visible pages, for the footer

  // ---- header ----
  var nav = "";
  MENU.forEach(function (group) {
    if (group.url) {
      shown.push(group);
      nav += '<div class="dropdown"><a class="dropbtn' + (group.url === page ? " active" : "") +
             '" href="' + group.url + '">' + group.label + "</a></div>";
      return;
    }
    var links = group.items.filter(function (item) { return item.show; });
    if (links.length === 0) return;
    var active = links.some(function (item) { return item.url === page; });
    nav += '<div class="dropdown"><button class="dropbtn' + (active ? " active" : "") + '">' +
           group.label + '<i class="arrow"></i></button><div class="dropdown-content">';
    links.forEach(function (item) {
      shown.push(item);
      nav += '<a href="' + item.url + '"' + (item.url === page ? ' class="active"' : "") + ">" +
             item.label + "</a>";
    });
    nav += "</div></div>";
  });

  var header = document.getElementById("header");
  header.innerHTML =
    '<div class="container nav-bar">' +
      '<div class="title"><a href="index.html">WISE <span>2027</span></a></div>' +
      '<button class="menu-toggle" aria-label="Menu"><span></span><span></span><span></span></button>' +
      '<nav class="topnav" aria-label="Main menu">' + nav + "</nav>" +
    "</div>";
  header.querySelector(".menu-toggle").onclick = function () { header.classList.toggle("open"); };

  // ---- footer ----
  var links = shown.map(function (item) {
    return '<li><a href="' + item.url + '">' + item.label + "</a></li>";
  }).join("");
  var contact = SITE.email
    ? '<li><a href="mailto:' + SITE.email + '">' + SITE.email + "</a></li>"
    : "<li>To be announced</li>";

  document.getElementById("footer").innerHTML =
    '<div class="container footer-grid">' +
      '<div><div class="footer-name">WISE 2027</div>' +
        "The 28th International Conference on Web Information Systems Engineering<br>" +
        "1&ndash;5 November 2027 &middot; Hangzhou, China</div>" +
      "<div><h3>Quick Links</h3><ul>" + links + "</ul></div>" +
      "<div><h3>Contact</h3><ul>" + contact +
        '<li><a href="https://www.wise-conferences.org/" target="_blank">WISE Society</a></li></ul></div>' +
    "</div>" +
    '<div class="container"><div class="footer-bottom"><span>&copy; WISE 2027 Organising Committee</span>' +
      '<span>Banner photo: <a href="https://commons.wikimedia.org/wiki/File:West_Lake_Panorama_at_Dusk.jpg" target="_blank">' +
      'West Lake Panorama at Dusk</a> by Yinweichen, ' +
      '<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank">CC BY-SA 4.0</a></span></div></div>';

  // ---- countdown (only on pages that have <div id="countdown">) ----
  var box = document.getElementById("countdown");
  if (box) {
    var start = new Date(SITE.start), end = new Date(SITE.end);
    var unit = function (n, label) {
      return '<div class="cd-unit"><span>' + n + "</span>" + label + "</div>";
    };
    var tick = function () {
      var now = new Date(), ms = start - now;
      if (now >= end) { box.innerHTML = '<p class="cd-msg">Thank you for joining WISE 2027!</p>'; return; }
      if (ms <= 0)    { box.innerHTML = '<p class="cd-msg">WISE 2027 is happening now!</p>'; return; }
      box.innerHTML =
        unit(Math.floor(ms / 86400000), "Days") +
        unit(Math.floor(ms / 3600000) % 24, "Hours") +
        unit(Math.floor(ms / 60000) % 60, "Mins") +
        unit(Math.floor(ms / 1000) % 60, "Secs");
    };
    tick();
    setInterval(tick, 1000);
  }
})();
