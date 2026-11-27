// ^ Write your JavaScript code here
var links = document.querySelectorAll(".nav-links a");
var htmlTag = document.getElementsByTagName("html");
var themeToggleButton = document.getElementById("theme-toggle-button");
var theme = localStorage.getItem("theme");
var buttons = document.querySelectorAll("#portfolio-filters button");
var projects = document.querySelectorAll("#portfolio-grid .portfolio-item");
var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(
  "#testimonials-carousel .testimonial-card",
);
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var carouselIndicators = document.querySelectorAll(".carousel-indicator");
var toggleBtn = document.getElementById("settings-toggle");
var sidebar = document.getElementById("settings-sidebar");
var closeBtn = document.getElementById("close-settings");
var fonts = Array.from(document.querySelectorAll(".font-option"));
var scrollToTopBtn = document.getElementById("scroll-to-top");
var colorsGrid = document.getElementById("theme-colors-grid");
var resetSettingsBtn = document.getElementById("reset-settings");

var currentIndex = 0;

function activeLink(index) {
  for (var i = 0; i < links.length; i++) {
    links[i].classList.remove("active");
  }
  links[index].classList.add("active");
}

window.addEventListener("scroll", function () {
  if (scrollY < 648) activeLink(0);
  else if (scrollY < 2671) activeLink(1);
  else if (scrollY < 4834) activeLink(2);
  else if (scrollY < 6818) activeLink(3);
  else if (scrollY < 8264) activeLink(4);
  else if (scrollY < 9630) activeLink(5);
});

if (theme === "dark") htmlTag[0].classList.add("dark");
else if (theme === "light") htmlTag[0].classList.remove("dark");

themeToggleButton.addEventListener("click", function () {
  htmlTag[0].classList.toggle("dark");
  if (htmlTag[0].classList.contains("dark"))
    localStorage.setItem("theme", "dark");
  else localStorage.setItem("theme", "light");
});

for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function (e) {
    for (var j = 0; j < buttons.length; j++) {
      buttons[j].classList.remove(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "hover:shadow-lg",
        "hover:shadow-primary/50",
      );
      buttons[j].classList.add(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "hover:bg-slate-100",
        "dark:hover:bg-slate-700",
        "border",
        "border-slate-300",
        "dark:border-slate-700",
      );
    }
    var currentTarget = e.currentTarget;
    console.log(e.currentTarget);
    currentTarget.classList.add(
      "active",
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50",
    );
    currentTarget.classList.remove(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700",
    );

    var category = currentTarget.getAttribute("data-filter");
    for (var k = 0; k < projects.length; k++) {
      var projectCategory = projects[k].getAttribute("data-category");
      if (category === "all") projects[k].classList.remove("hidden");
      else {
        if (category === projectCategory)
          projects[k].classList.remove("hidden");
        else projects[k].classList.add("hidden");
      }
    }
  });
}

function getCardsCount() {
  if (window.innerWidth > 1024) {
    return 3;
  } else if (window.innerWidth > 640) {
    return 2;
  } else {
    return 1;
  }
}

function updateIndicators() {
  var cardsCount = getCardsCount();
  var maxIndex = cards.length - cardsCount;

  for (var i = 0; i < carouselIndicators.length; i++) {
    if (i <= maxIndex) {
      carouselIndicators[i].classList.remove("hidden");
    } else {
      carouselIndicators[i].classList.add("hidden");
    }
  }
}
updateIndicators();
window.addEventListener("resize", function () {
  updateIndicators();
});

function updateCarousel() {
  var cardsCount = getCardsCount();
  if (currentIndex > cards.length - cardsCount) {
    currentIndex = 0;
  } else if (currentIndex < 0) {
    currentIndex = cards.length - cardsCount;
  }

  var percentage = currentIndex * (100 / cardsCount);
  carousel.style.transform = `translateX(${percentage}%)`;

  for (var i = 0; i < carouselIndicators.length; i++) {
    var currentDataIndex = Number(
      carouselIndicators[i].getAttribute("data-index"),
    );
    if (currentDataIndex === currentIndex) {
      carouselIndicators[i].classList.add("bg-accent");
      carouselIndicators[i].classList.remove(
        "dark:bg-slate-600",
        "bg-slate-400",
      );
      carouselIndicators[i].setAttribute("aria-selected", "true");
    } else {
      carouselIndicators[i].classList.remove("bg-accent");
      carouselIndicators[i].classList.add("dark:bg-slate-600", "bg-slate-400");
      carouselIndicators[i].setAttribute("aria-selected", "false");
    }
  }
}

for (var i = 0; i < carouselIndicators.length; i++) {
  carouselIndicators[i].addEventListener("click", function () {
    currentIndex = Number(this.getAttribute("data-index"));
    updateCarousel();
  });
}
nextBtn.addEventListener("click", function () {
  currentIndex++;
  console.log(currentIndex);
  updateCarousel();
});

prevBtn.addEventListener("click", function () {
  currentIndex--;
  console.log(currentIndex);
  updateCarousel();
});

toggleBtn.addEventListener("click", function () {
  toggleBtn.setAttribute("aria-expanded", "true");
  sidebar.classList.remove("translate-x-full");
  sidebar.setAttribute("aria-hidden", "false");
  toggleBtn.style.right = "20rem";
});

closeBtn.addEventListener("click", function () {
  toggleBtn.setAttribute("aria-expanded", "false");
  sidebar.classList.add("translate-x-full");
  sidebar.setAttribute("aria-hidden", "true");
  toggleBtn.style.right = "0";
});

function applyFont(fontFamily) {
  document.body.style.fontFamily = `'${fontFamily}'`;
  for (var i = 0; i < fonts.length; i++) {
    var isSelected = fonts[i].getAttribute("data-font") === fontFamily;
    fonts[i].setAttribute("aria-checked", isSelected ? "true" : "false");
    fonts[i].classList.toggle("active", isSelected);
  }
}

function updateFonts() {
  var savedFont = localStorage.getItem("font") || "tajawal";
  applyFont(savedFont);

  for (var i = 0; i < fonts.length; i++) {
    fonts[i].addEventListener("click", function (e) {
      var fontFamily = e.currentTarget.getAttribute("data-font");
      applyFont(fontFamily);
      localStorage.setItem("font", fontFamily);
    });
  }
}
updateFonts();

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollToTopBtn.classList.remove("invisible", "opacity-0");
    scrollToTopBtn.classList.add("opacity-100");
  } else {
    scrollToTopBtn.classList.add("invisible", "opacity-0");
    scrollToTopBtn.classList.remove("opacity-100");
  }
});

scrollToTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
var themes = [
  {
    name: "purple",
    label: "ثيم بنفسجي",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#ec4899",
  },
  {
    name: "sunset",
    label: "ثيم وردي وبرتقالي",
    primary: "#f43f5e",
    secondary: "#f97316",
    accent: "#fb7185",
  },
  {
    name: "emerald",
    label: "ثيم أخضر زمردي",
    primary: "#10b981",
    secondary: "#059669",
    accent: "#14b8a6",
  },
  {
    name: "ocean",
    label: "ثيم أزرق سماوي",
    primary: "#3b82f6",
    secondary: "#06b6d4",
    accent: "#0ea5e9",
  },
  {
    name: "crimson",
    label: "ثيم أحمر",
    primary: "#ef4444",
    secondary: "#f43f5e",
    accent: "#fb7185",
  },
  {
    name: "amber",
    label: "ثيم عنبري",
    primary: "#f59e0b",
    secondary: "#ea580c",
    accent: "#eab308",
  },
];
function setActiveTheme(selectedTheme, allButtons, activeBtn) {

  for (var i = 0; i < allButtons.length; i++) {
    allButtons[i].style.outline = "none";
    allButtons[i].setAttribute("aria-checked", "false");
  }

 
  activeBtn.style.outline = `2px solid ${selectedTheme.primary}`;
  activeBtn.style.outlineOffset = "2px";
  activeBtn.setAttribute("aria-checked", "true");

 
  document.body.style.setProperty("--color-primary", selectedTheme.primary);
  document.body.style.setProperty("--color-secondary", selectedTheme.secondary);
  document.body.style.setProperty("--color-accent", selectedTheme.accent);

 
  localStorage.setItem("portfolio-theme", selectedTheme.name);
}

var savedThemeName = localStorage.getItem("portfolio-theme") || "purple";
var createdButtons = [];
function createButtons() {
  for (var i = 0; i < themes.length; i++) {
    var btn = document.createElement("button");
    btn.setAttribute("type", "button");
    btn.setAttribute("aria-label", themes[i].label);
    btn.dataset.index = i;
    btn.classList.add(
      "w-12",
      "h-12",
      "rounded-full",
      "border-2",
      "border-slate-200",
      "dark:border-slate-700",
      "transition-transform",
      "duration-300",
      "hover:scale-110",
      "cursor-pointer",
    );
    btn.style.background = `linear-gradient(135deg, ${themes[i].primary}, ${themes[i].secondary})`;

    if (themes[i].name === savedThemeName) {
      setActiveTheme(themes[i], createdButtons, btn);
    }

  
    btn.addEventListener("click", function (e) {
      var clickedBtn = e.currentTarget;
      var index = clickedBtn.dataset.index;
      setActiveTheme(themes[index], createdButtons, clickedBtn);
    });

    createdButtons.push(btn);
    colorsGrid.appendChild(btn);
  }
}
createButtons();

if (resetSettingsBtn) {
  resetSettingsBtn.addEventListener("click", function () {
    applyFont("tajawal");
    localStorage.removeItem("font");

    if (createdButtons.length > 0) {
      setActiveTheme(themes[0], createdButtons, createdButtons[0]);
    }
    localStorage.removeItem("portfolio-theme");
  });
}


