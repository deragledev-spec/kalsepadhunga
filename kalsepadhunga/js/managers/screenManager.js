
/* =========================================
   SCREEN MANAGER STATE
========================================= */

// Stores the initialized screen manager instance.
// Prevents creating multiple screen managers.
let screenManager = null;


// Stores the loading screen element.
let loader = null;


// Tracks how many loading operations are currently active.
// Prevents the loader from hiding while another operation is running.
let loadingCount = 0;


/* =========================================
   LOADING SCREEN
========================================= */

function setLoading(active) {

  // Find the loader element only once.
  if (!loader) {
    loader = document.querySelector(".loadingScreen");
  }

  // Stop if the loader element does not exist.
  if (!loader) return;


  // Increase count when loading starts.
  // Decrease count when loading finishes.
  // Math.max prevents the count from becoming negative.
  loadingCount = Math.max(
    0,
    loadingCount + (active ? 1 : -1)
  );


  // Hide the loader only when no loading operation remains.
  loader.classList.toggle(
    "hidden",
    loadingCount === 0
  );
}


/* =========================================
   GET SCREEN MANAGER
========================================= */

export function getScreenManager() {

  // Return the existing instance if already initialized.
  if (screenManager) {
    return screenManager;
  }

  try {

    /* -------------------------------------
       FIND APP ELEMENTS
    ------------------------------------- */

    // Main application root.
    const app = document.querySelector("#app");

    if (!app) {
      console.log("App not found || App:", app);
      return;
    }


    // Container where all application screens are stored.
    const screenContainer = app.querySelector(".app-screens");

    if (!screenContainer) {
      console.error("Screen container not found");
      return;
    }


    /* -------------------------------------
       CREATE SCREEN MANAGER INSTANCE
    ------------------------------------- */

    screenManager = {

      // Stores created screens using their names as keys.
      // Prevents rendering the same screen repeatedly.
      screens: new Map(),


      // Reference to the currently visible screen.
      currentScreen: null,


      // Stores previously visited screens for back navigation.
      history: [],


      /* ===================================
         SHOW SCREEN
      =================================== */

      async show(name, render) {

        // Start loading before displaying the screen.
        setLoading(true);

        try {

          // Check whether the requested screen already exists.
          let screen = this.screens.get(name);


          // Create and register the screen if it doesn't exist.
          if (!screen) {

            // Execute the screen's render function.
            screen = await render();

            // Store screen identification in its dataset.
            screen.dataset.screen = name;

            // Add the common application screen class.
            screen.classList.add("app-screen");

            // Cache the screen for future navigation.
            this.screens.set(name, screen);

            // Insert the newly created screen into the DOM.
            screenContainer.appendChild(screen);
          }


          /* ---------------------------------
             HIDE PREVIOUS SCREEN
          --------------------------------- */

          // Only update history when switching to another screen.
          if (this.currentScreen && this.currentScreen !== screen) {

            // Add the current screen to navigation history.
            this.history.push(this.currentScreen);

            // Remove duplicate screen references from history.
            this.history = [...new Set(this.history)];

            // Hide the previously active screen.
            this.currentScreen.classList.add("hidden");
          }


          /* ---------------------------------
             DISPLAY REQUESTED SCREEN
          --------------------------------- */

          // Make the requested screen visible.
          screen.classList.remove("hidden");

          // Update the active screen reference.
          this.currentScreen = screen;

          // Update the active navigation button.
          this.updateActiveButton(name);

          console.log("Current screen history:", this.history);

        } catch (err) {

          // Handle errors during screen creation or display.
          console.error("ERROR WHILE DISPLAYING SCREEN:", err);

        } finally {

          // Always stop loading, even if an error occurs.
          setLoading(false);
        }
      },

      /* ===================================
         ADDING STATIC SCREENS
      =================================== */

      addStatic(name){

        const screen = document.querySelector(`[data-screen="${name}"]`);

        console.log("Adding static screen:", name, screen);

        if (!screen) {
          console.error(`Static screen "${name}" not found in the DOM.`);
          return;
        }

        // setting screen 
        this.screens.set(name,screen);

        // Update the active screen reference.
        this.currentScreen = screen;

        console.log("Current screen history:", this.history);

      },

      /* ===================================
         GETTING STATIC SCREENS
      =================================== */

      showStatic(name){

        const screen = this.screens.get(name);

        console.log("Showing static screen:", name, screen);

        if (!screen) {
          console.error(`Static screen "${name}" not found in the screens map.`);
          return;
        }

        // Hide the currently visible screen.
        this.currentScreen?.classList.add("hidden");

        // Display the requested static screen.
        screen.classList.remove("hidden");

        // Update the active screen reference.
        this.currentScreen = screen;

        // Update the active navigation button.
        this.updateActiveButton(name);

        console.log("Current screen history:", this.history);
      },


      /* ===================================
         UPDATE ACTIVE NAVIGATION BUTTON
      =================================== */

      updateActiveButton(name) {

        // Find all elements containing screen identification.
        const btns = document.querySelectorAll("[data-screen]");

        btns.forEach((btn) => {

          // Find the inner content element of the footer button.
          const div = btn.querySelector(".app-footer__btn_content");

          // Skip elements that don't contain footer button content.
          if (!div) return;


          // Activate the button matching the current screen.
          // Remove the active class from all other buttons.
          div.classList.toggle(
            "app-footer__btn_content--active",
            btn.dataset.screen === name
          );
        });
      },


      /* ===================================
         GO BACK TO PREVIOUS SCREEN
      =================================== */

      back() {

        // Stop if there is no previous screen in history.
        if (this.history.length === 0) {
          console.log("No previous screen");
          return;
        }


        // Start loading before changing screens.
        setLoading(true);

        try {

          // Retrieve and remove the most recently visited screen.
          const previousScreen = this.history.pop();


          // Hide the currently visible screen.
          this.currentScreen?.classList.add("hidden");


          // Display the previous screen.
          previousScreen.classList.remove("hidden");


          // Update the current screen reference.
          this.currentScreen = previousScreen;


          // Update the active navigation button.
          this.updateActiveButton(previousScreen.dataset.screen);

        } catch (err) {

          // Handle errors during back navigation.
          console.error("ERROR WHILE GOING BACK:", err);

        } finally {

          // Always stop loading after navigation.
          setLoading(false);
        }
      }
    };


    // Return the initialized screen manager instance.
    return screenManager;

  } catch (err) {

    // Handle errors during screen manager initialization.
    console.log(
      "Error occurred while initializing screen manager:",
      err
    );
  }
}
