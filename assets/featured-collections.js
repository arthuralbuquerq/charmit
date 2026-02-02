(function () {
  function initFeaturedCollectionsSlider() {
    console.log("initFeaturedCollectionsSlider");
    const sliderEls = document.querySelectorAll(".featured-collections-slider");

    if (typeof BlazeSlider === "undefined") {
      setTimeout(initFeaturedCollectionsSlider, 100);
      return;
    }

    sliderEls.forEach(function (sliderEl) {
      if (sliderEl.blazeSlider) {
        return;
      }

      try {
        new BlazeSlider(sliderEl, {
          all: {
            slidesToShow: 4,
            slidesToScroll: 1,
            loop: true,
            enableAutoplay: false,
            transitionDuration: 500,
            transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
          },
          "(max-width: 900px)": {
            slidesToShow: 3,
          },
          "(max-width: 500px)": {
            slidesToShow: 2.2,
            slideGap: '10px',
          },
        });
      } catch (error) {
        console.error("Error initializing BlazeSlider:", error);
      }
    });
  }

  function updateGridItemCount() {
    const grids = document.querySelectorAll(".featured-collections-grid");
    grids.forEach(function (grid) {
      const items = grid.querySelectorAll(".grid-item");
      const count = items.length;
      if (count > 0) {
        grid.setAttribute(
          "data-item-count",
          count > 6 ? "6+" : count.toString()
        );
      }
    });
  }

  function waitForBlazeSlider() {
    if (typeof BlazeSlider !== "undefined") {
      initFeaturedCollectionsSlider();
    } else {
      setTimeout(waitForBlazeSlider, 50);
    }
  }

  function init() {
    waitForBlazeSlider();
    updateGridItemCount();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
