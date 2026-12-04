
/* =========================================
   MAIN SCREEN
========================================= */

export function createMoreMenuScreen({ onBack, onNavigate } = {}) {
  const screen = document.createElement("div");
  screen.className = "more-menu";

  // Load previously saved theme
  const activeTheme = loadSavedTheme();

  screen.append(
    createMoreMenuHeader(onBack),
    createMoreMenuContent(onNavigate)
  );

  // Update theme card after it has been created
  updateThemeCard(activeTheme,screen);

  return screen;
}


/* =========================================
   HEADER
========================================= */

export function createMoreMenuHeader(onBack) {
  const header = document.createElement("header");
  header.className = "more-menu__header";

  const button = document.createElement("button");
  button.className = "more-menu__back";
  button.type = "button";
  button.setAttribute("aria-label", "Go back");

  button.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round">
      <path d="m15 18-6-6 6-6"></path>
    </svg>
  `;

  const headerCopy = document.createElement("div");
  headerCopy.className = "more-menu__header-copy";

  headerCopy.innerHTML = `
    <h1></h1>
  `;

  button.addEventListener("click", () => onBack?.());

  header.append(
    button,
    headerCopy
  );

  return header;
}


/* =========================================
   MAIN CONTENT
========================================= */

export function createMoreMenuContent(onNavigate) {
  const content = document.createElement("main");
  content.className = "more-menu__content";

  content.append(
    createMoreMenuIntro(),
    createMoreMenuOptions(onNavigate),
    createMoreMenuFooter()
  );

  return content;
}


/* =========================================
   INTRO SECTION
========================================= */

export function createMoreMenuIntro() {
  const section = document.createElement("section");
  section.className = "more-menu__intro";

  section.innerHTML = `
    <div class="more-menu__eyebrow">
      <span class="more-menu__eyebrow-dot"></span>
      KALSEPADHUNGA SPACE
    </div>
  `;

  return section;
}


/* =========================================
   OPTIONS SECTION
========================================= */

export function createMoreMenuOptions(onNavigate) {
  const section = document.createElement("section");
  section.className = "more-menu__options";

  const heading = document.createElement("div");
  heading.className = "more-menu__section-heading";

  heading.innerHTML = `
    <h2>Explore options</h2>
  `;

  const list = createMoreMenuList(onNavigate);

  section.append(
    heading,
    list
  );

  return section;
}


/* =========================================
   OPTIONS DATA
========================================= */

const MORE_MENU_OPTIONS = [
  {
    id: "about",
    title: "About",
    icon: `
      <circle cx="12" cy="12" r="9"></circle>
      <path d="M12 11v5"></path>
      <path d="M12 8h.01"></path>
    `
  },
  {
    id: "contact",
    title: "Contact",
    icon: `
      <rect x="3" y="5" width="18" height="14" rx="3"></rect>
      <path d="m3 7 9 6 9-6"></path>
    `
  },
  {
    id: "privacy",
    title: "Privacy Policy",
    icon: `
      <rect x="4" y="10" width="16" height="11" rx="2"></rect>
      <path d="M8 10V7a4 4 0 0 1 8 0v3"></path>
      <path d="M12 14v3"></path>
    `
  },
  {
    id: "review",
    title: "Review",
    icon: `
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5A7.5 7.5 0 1 1 20 11.5Z"/>
        <path d="m9 13 5.8-5.8a1.4 1.4 0 0 1 2 2L11 15l-3 1z"/>
      </svg>
    `
  },
  {
    id: "theme",
    title: "Lavendar",
    icon: "🌸"
  }
];


/* =========================================
   THEME CONFIGURATION
========================================= */

const THEMES = [
  {
    name: "Lavender",
    icon: "🌸",
    className: ""
  },
  {
    name: "Black",
    icon: "🌙",
    className: "theme-black"
  }
];

const THEME_STORAGE_KEY = "kalsepadhunga-theme";


/* =========================================
   OPTIONS LIST
========================================= */

export function createMoreMenuList(onNavigate) {
  const list = document.createElement("div");
  list.className = "more-menu__list";

  MORE_MENU_OPTIONS.forEach(option => {
    list.append(
      createMoreMenuCard(option, onNavigate)
    );
  });

  return list;
}


/* =========================================
   OPTION CARD
========================================= */

export function createMoreMenuCard(option, onNavigate) {
  const card = document.createElement("button");

  card.className = `more-menu__card ${option.id}-menu__card`;
  card.type = "button";
  card.dataset.page = option.id;

  card.append(
    createMoreMenuCardIcon(option),
    createMoreMenuCardTitle(option.title),
    createMoreMenuCardArrow()
  );

  card.addEventListener("click", () => {
    onNavigate?.(option.id);
  });

  return card;
}


/* =========================================
   CARD ICON
========================================= */

export function createMoreMenuCardIcon(option) {

  const icon = option.icon || "";

  const container = document.createElement("span");
  container.className = "more-menu__icon";

  if (!icon) {
    container.style.display = "none";
  }

  if (option.id === "theme") {
    container.innerHTML = `
      <span class="theme-icon">${icon}</span>
    `;
  } else {
    container.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round">
        ${icon}
      </svg>
    `;
  }


  return container;
}


/* =========================================
   CARD TITLE
========================================= */

export function createMoreMenuCardTitle(title) {
  const heading = document.createElement("span");
  heading.className = "more-menu__card-title";

  heading.textContent = title;

  return heading;
}


/* =========================================
   CARD ARROW
========================================= */

export function createMoreMenuCardArrow() {
  const arrow = document.createElement("span");
  arrow.className = "more-menu__arrow";
  arrow.setAttribute("aria-hidden", "true");

  arrow.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round">
      <path d="m9 18 6-6-6-6"></path>
    </svg>
  `;

  return arrow;
}


/* =========================================
   FOOTER
========================================= */

export function createMoreMenuFooter() {
  const footer = document.createElement("footer");
  footer.className = "more-menu__footer";

  const brandMark = document.createElement("div");
  brandMark.className = "more-menu__brand-mark";
  brandMark.textContent = "K";

  const brandName = document.createElement("div");
  brandName.className = "more-menu__brand-name";
  brandName.textContent = "KalSePadhunga";

  footer.append(
    brandMark,
    brandName
  );

  return footer;
}


/* =========================================
   THEME LOGIC
========================================= */

// Apply selected theme
export function applyTheme(theme) {
  document.body.classList.remove(
    "theme-black",
    "theme-white"
  );

  if (theme.className) {
    document.body.classList.add(theme.className);
  }

  updateThemeCard(theme,null);
}


// Update theme card UI
function updateThemeCard(theme,screen) {
    let themeCard = null;

    if (screen) {

        console.log("Screen provided, searching for theme card in the screen.");
        themeCard = screen.querySelector(".theme-menu__card");

    } 

    if (!themeCard) {

        console.log("Theme card not found in the screen.");
        console.log("Searching in the entire DOM");

        themeCard = document.querySelector(".theme-menu__card");

        if (!themeCard) {
            console.error("Theme card not found in the more menu screen.");

            console.log("Theme card : ",themeCard);

            return;
        }
    }




    const icon = themeCard.querySelector(".theme-icon");
    const title = themeCard.querySelector(
    ".more-menu__card-title"
    );

    if (icon) {
    icon.textContent = theme.icon;
    }

    if (title) {
    title.textContent = theme.name;
    }
}


// Load saved theme
export function loadSavedTheme() {
  let savedTheme = null;

  try {
    savedTheme = JSON.parse(
      localStorage.getItem(THEME_STORAGE_KEY)
    );
  } catch (error) {
    savedTheme = null;
  }

  const initialTheme =
    THEMES.find(
      theme => theme.name === savedTheme?.name
    ) || THEMES[0];

  applyTheme(initialTheme);

  return initialTheme;
}


// Switch to next theme
export function switchTheme() {
  const currentIndex = THEMES.findIndex(theme =>
    theme.className
      ? document.body.classList.contains(theme.className)
      : !document.body.classList.contains("theme-black")
  );

  const nextIndex =
    (currentIndex + 1) % THEMES.length;

  const nextTheme = THEMES[nextIndex];

  applyTheme(nextTheme);

  try {
    localStorage.setItem(
      THEME_STORAGE_KEY,
      JSON.stringify(nextTheme)
    );
  } catch (error) {
    console.warn("Unable to save theme preference:", error);
  }
}