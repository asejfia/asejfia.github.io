/* ==========================================================================
   Shared sidebar for adrianasejfia.com

   Every page loads this file, so the profile, navigation, links and news
   below appear on all pages. Edit them here once.
   ========================================================================== */

/* ------------------------------------------------------------ EDIT ME: bio */
var PROFILE = {
  photo: "profile-pic.png",
  name: "Adriana Sejfia",
  role: "Assistant Professor",
  affiliation: "School of Informatics<br>University of Edinburgh"
};

/* ------------------------------------------------------- EDIT ME: nav links */
var NAV = [
  { label: "home",         href: "index.html" },
  { label: "publications", href: "publications.html" },
  { label: "teaching",     href: "teaching.html" },
  { label: "contact",      href: "contact.html" }
];

/* ---------------------------------------------------- EDIT ME: social links */
var LINKS = [
  { title: "Email",          href: "mailto:asejfia@ed.ac.uk",                                        icon: "fas fa-envelope" },
  { title: "Bluesky",        href: "https://bsky.app/profile/adrianasejfia.bsky.social",             icon: "fas fa-globe" },
  { title: "CV",             href: "cv.pdf",                                                         icon: "fa-regular fa-file" },
  { title: "Google Scholar", href: "https://scholar.google.com/citations?user=l4fa4fwAAAAJ&hl=en",   icon: "fab fa-google-scholar" },
  { title: "LinkedIn",       href: "https://www.linkedin.com/in/adriana-sejfia/",                    icon: "fab fa-linkedin" },
  { title: "GitHub",         href: "https://github.com/asejfia",                                     icon: "fab fa-github" }
];

/* --------------------------------------------- EDIT ME: news (newest first) */
var NEWS = [
        {
    date: "December 2026",
    text: 'Paper on automated vulnerability localization given third-party bug reports accepted at SANER\'27. Congratulations to Mingsheng, the lead author!'
  },
     {
    date: "September 2026",
    text: 'Gave a primer talk at the <a href="https://cybersecurity-research.be/summer-school-on-security-privacy-in-the-age-of-ai-2026/">Summer School on Security and Privacy in the Age of AIi 2026</a>, ' +
          'organized in Leuven, Belgium, on AI for vulnerability detection.'
  },
  {
    date: "July 2026",
    text: 'Gave a keynote at the <a href="https://demessai.github.io/">DeMeSSAI\'26 Workshop</a>, ' +
          'co-located with Euro S&amp;P, on the importance of data for vulnerability detection.'
  },
  {
    date: "May 2026",
    text: 'Paper accepted at ESEM. Congratulations to Vinicius, the lead author.'
  },
        {
    date: "September 2026",
    text: 'Gave a primer talk at the <a href="https://cybersecurity-research.be/summer-school-on-security-privacy-in-the-age-of-ai-2026/">Summer School on Security and Privacy in the Age of AIi 2026</a>, ' +
          'organized in Leuven, Belgium, on AI for vulnerability detection.'
  },
   
  {
    date: "October 2025",
    text: 'Awarded a <a href="https://informatics.ed.ac.uk/news/latest-news/dr-adriana-sejfia-awarded-royal-academy-of-engineering-research-fellowship">Royal Academy of Engineering Research Fellowship</a>.'
  },
  {
    date: "June 2025",
    text: "Awarded a Google Research Scholar Award."
  }
];

/* ========================================================================== */
/* Nothing below here normally needs editing.                                 */
/* ========================================================================== */

(function () {
  "use strict";

  var MOBILE = window.matchMedia("(max-width: 860px)");

  function currentPage() {
    var file = window.location.pathname.split("/").pop();
    return file === "" ? "index.html" : file;
  }

  // The menu sits at the top of the main content, as it did before.
  function buildMenu() {
    var here = currentPage();

    var html = NAV.map(function (item) {
      var active = item.href === here ? ' aria-current="page"' : "";
      return '<a href="' + item.href + '"' + active + ">" + item.label + "</a>";
    }).join('<span class="sep" aria-hidden="true">|</span>');

    var menu = document.createElement("nav");
    menu.className = "menu";
    menu.setAttribute("aria-label", "Main");
    menu.innerHTML = html;
    return menu;
  }

  function buildSidebar() {
    var linksHtml = LINKS.map(function (link) {
      var external = link.href.indexOf("http") === 0 || link.href.indexOf(".pdf") > -1;
      var target = external ? ' target="_blank" rel="noopener"' : "";
      return '<li><a href="' + link.href + '" title="' + link.title + '"' + target +
             ' aria-label="' + link.title + '"><i class="' + link.icon + '" aria-hidden="true"></i></a></li>';
    }).join("");

    var sidebar = document.createElement("header");
    sidebar.className = "sidebar";
    sidebar.innerHTML =
      '<div class="identity">' +
        '<img class="avatar" src="' + PROFILE.photo + '" width="160" height="160" alt="' + PROFILE.name + '">' +
        "<div>" +
          '<p class="identity__name">' + PROFILE.name + "</p>" +
          '<p class="identity__role">' + PROFILE.role + "</p>" +
          '<p class="identity__affil">' + PROFILE.affiliation + "</p>" +
        "</div>" +
      "</div>" +
      '<ul class="social">' + linksHtml + "</ul>";

    return sidebar;
  }

  function buildNews() {
    if (!NEWS.length) return null;

    var items = NEWS.map(function (item) {
      return '<div class="news-item">' +
               '<div class="news-date">' + item.date + "</div>" +
               '<div class="news-text">' + item.text + "</div>" +
             "</div>";
    }).join("");

    var news = document.createElement("section");
    news.className = "news";
    news.setAttribute("aria-label", "News");
    news.innerHTML = '<h2 class="news__title">news</h2>' + items;
    return news;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var main = document.querySelector(".main");
    var sidebar = buildSidebar();
    var news = buildNews();

    var skip = document.createElement("a");
    skip.className = "skip-link";
    skip.href = "#main";
    skip.textContent = "Skip to content";

    document.body.insertBefore(sidebar, main);
    document.body.insertBefore(skip, sidebar);
    main.insertBefore(buildMenu(), main.firstChild);

    var social = sidebar.querySelector(".social");

    // On wide screens the news and icons live in the sidebar; on narrow ones
    // they move below the page content so the pinned top bar stays short.
    function reflow() {
      if (MOBILE.matches) {
        if (news) document.body.appendChild(news);
        document.body.appendChild(social);
      } else {
        sidebar.appendChild(social);
        if (news) sidebar.appendChild(news);
      }
    }

    reflow();

    if (MOBILE.addEventListener) {
      MOBILE.addEventListener("change", reflow);
    } else if (MOBILE.addListener) {
      MOBILE.addListener(reflow); // Safari < 14
    }
  });
})();
