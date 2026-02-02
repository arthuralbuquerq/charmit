(function () {
  function enableFreeScroll(sliderEl, track, slider) {
    let isDragging = false;
    let startX = 0;
    let currentTranslate = 0;
    
    const trackContainer = sliderEl.querySelector(".blaze-track-container");
    if (!trackContainer) return;
    
    // Adicionar classe para indicar scroll livre
    trackContainer.style.cursor = "grab";
    trackContainer.style.userSelect = "none";
    
    function getTranslateX(element) {
      const style = window.getComputedStyle(element);
      const matrix = new DOMMatrix(style.transform);
      return matrix.m;
    }
    
    function setTranslateX(element, x) {
      element.style.transform = `translateX(${x}px)`;
    }
    
    // Touch events
    trackContainer.addEventListener("touchstart", function(e) {
      isDragging = true;
      startX = e.touches[0].clientX;
      currentTranslate = getTranslateX(track);
      trackContainer.style.cursor = "grabbing";
      trackContainer.style.transition = "none";
    }, { passive: false });
    
    trackContainer.addEventListener("touchmove", function(e) {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.touches[0].clientX;
      const diff = x - startX;
      const newTranslate = currentTranslate + diff;
      setTranslateX(track, newTranslate);
    }, { passive: false });
    
    trackContainer.addEventListener("touchend", function() {
      if (!isDragging) return;
      isDragging = false;
      trackContainer.style.cursor = "grab";
      trackContainer.style.transition = "";
    });
    
    // Mouse events (para desktop com mouse)
    trackContainer.addEventListener("mousedown", function(e) {
      isDragging = true;
      startX = e.clientX;
      currentTranslate = getTranslateX(track);
      trackContainer.style.cursor = "grabbing";
      trackContainer.style.transition = "none";
    });
    
    document.addEventListener("mousemove", function(e) {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.clientX;
      const diff = x - startX;
      const newTranslate = currentTranslate + diff;
      setTranslateX(track, newTranslate);
    });
    
    document.addEventListener("mouseup", function() {
      if (!isDragging) return;
      isDragging = false;
      trackContainer.style.cursor = "grab";
      trackContainer.style.transition = "";
    });
  }

  function initHeroCategoryNavigationSlider() {
    const sliderEls = document.querySelectorAll(
      ".hero-category-navigation__slider"
    );

    if (typeof BlazeSlider === "undefined") {
      setTimeout(initHeroCategoryNavigationSlider, 100);
      return;
    }

    sliderEls.forEach(function (sliderEl) {
      if (sliderEl.blazeSlider) {
        return;
      }

      try {
        const totalItems = parseInt(
          sliderEl.getAttribute("data-total-items") || "0",
          10
        );
        const hasFewItems = sliderEl.classList.contains(
          "hero-category-navigation__slider--few-items"
        );

        const isMobile = window.innerWidth <= 768;

        if (hasFewItems && totalItems > 0 && !isMobile) {
          const track = sliderEl.querySelector(".blaze-track");
          const trackContainer = sliderEl.querySelector(
            ".blaze-track-container"
          );
          const slides = sliderEl.querySelectorAll(".blaze-slide");

          if (trackContainer) {
            trackContainer.style.overflow = "visible";
          }

          if (track) {
            track.style.transform = "none";
            track.style.justifyContent = "center";
            track.style.width = "100%";
            track.style.display = "flex";
            track.style.margin = "0 auto";
          }

          slides.forEach(function (slide) {
            slide.style.display = "flex";
            slide.style.visibility = "visible";
            slide.style.opacity = "1";
            slide.style.width = "auto";
            slide.style.flex = "0 0 auto";
            slide.style.maxWidth = "none";
          });

          const prevBtn = sliderEl.querySelector(".blaze-prev");
          const nextBtn = sliderEl.querySelector(".blaze-next");
          if (prevBtn) prevBtn.style.display = "none";
          if (nextBtn) nextBtn.style.display = "none";

          return;
        } else {
          if (hasFewItems && totalItems > 0 && isMobile) {
            const track = sliderEl.querySelector(".blaze-track");
            const trackContainer = sliderEl.querySelector(
              ".blaze-track-container"
            );
            const slides = sliderEl.querySelectorAll(".blaze-slide");

            if (track) {
              track.style.transform = "";
              track.style.justifyContent = "";
              track.style.width = "";
              track.style.margin = "";
            }

            if (trackContainer) {
              trackContainer.style.overflow = "";
            }

            slides.forEach(function (slide) {
              slide.style.width = "";
              slide.style.flex = "";
              slide.style.maxWidth = "";
            });

            setTimeout(function () {
              sliderEl.classList.remove(
                "hero-category-navigation__slider--few-items"
              );
              sliderEl.classList.add(
                "hero-category-navigation__slider--mobile-active"
              );

              if (track) {
                track.removeAttribute("style");
              }

              slides.forEach(function (slide) {
                slide.removeAttribute("style");
              });

              const config = {
                all: {
                  slidesToShow: 1,
                  slidesToScroll: 1,
                  loop: false,
                  enableAutoplay: false,
                  transitionDuration: 400,
                  transitionTimingFunction: "ease-out",
                },
                "(max-width: 500px)": {
                  slidesToShow: 1,
                },
              };

              try {
                const slider = new BlazeSlider(sliderEl, config);
                
                // Garantir que os slides permaneçam visíveis durante a transição
                if (slider && slider.track) {
                  const slides = sliderEl.querySelectorAll(".blaze-slide");
                  slides.forEach(function(slide) {
                    slide.style.opacity = "1";
                    slide.style.visibility = "visible";
                  });
                }
              } catch (e) {
                console.error("Error initializing BlazeSlider:", e);
              }
            }, 50);

            return;
          }

          const slides = sliderEl.querySelectorAll(".blaze-slide");
          const track = sliderEl.querySelector(".blaze-track");
          
          const isMobile = window.innerWidth <= 768;
          
          const config = {
            all: {
              slidesToShow: 6,
              slidesToScroll: 1,
              loop: false,
              enableAutoplay: false,
              transitionDuration: 400,
              transitionTimingFunction: "ease-out",
            },
            "(max-width: 1200px)": {
              slidesToShow: 5,
            },
            "(max-width: 1024px)": {
              slidesToShow: 4,
            },
            "(max-width: 768px)": {
              slidesToShow: 3,
            },
            "(max-width: 500px)": {
              slidesToShow: 2,
            },
          };

          const slider = new BlazeSlider(sliderEl, config);
          
          // Habilitar scroll livre no mobile
          if (isMobile && track) {
            enableFreeScroll(sliderEl, track, slider);
          }
          
          // Garantir que os slides permaneçam visíveis durante a transição
          if (slider && slider.track) {
            slides.forEach(function(slide) {
              slide.style.opacity = "1";
              slide.style.visibility = "visible";
            });
            
            // Começar no segundo slide sem animação
            if (slides.length > 1 && track) {
              // Aguardar o BlazeSlider terminar de inicializar completamente
              setTimeout(function() {
                // Adicionar classe para desabilitar transição
                track.classList.add("blaze-track--no-transition");
                
                // Mover para o segundo slide
                if (typeof slider.next === 'function') {
                  try {
                    slider.next();
                  } catch(e) {
                    // Fallback: calcular manualmente
                    const slideWidth = slides[0].offsetWidth || 120;
                    const gap = 20;
                    const currentTransform = track.style.transform || "translateX(0px)";
                    const currentX = parseInt(currentTransform.match(/translateX\((-?\d+)px\)/)?.[1] || "0");
                    track.style.transform = `translateX(${currentX - (slideWidth + gap)}px)`;
                  }
                }
                
                // Remover classe após aplicar a posição (forçar reflow)
                requestAnimationFrame(function() {
                  requestAnimationFrame(function() {
                    track.classList.remove("blaze-track--no-transition");
                  });
                });
              }, 10);
            }
          }
        }
      } catch (error) {
        console.error(
          "Error initializing Hero Category Navigation Slider:",
          error
        );
      }
    });
  }

  function waitForBlazeSlider() {
    if (typeof BlazeSlider !== "undefined") {
      initHeroCategoryNavigationSlider();
    } else {
      setTimeout(waitForBlazeSlider, 50);
    }
  }

  function init() {
    waitForBlazeSlider();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  if (typeof Shopify !== "undefined" && Shopify.designMode) {
    document.addEventListener("shopify:section:load", function (event) {
      if (event.detail.sectionId) {
        setTimeout(initHeroCategoryNavigationSlider, 100);
      }
    });
  }

  let resizeTimeout;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function () {
      document
        .querySelectorAll(".hero-category-navigation__slider")
        .forEach(function (sliderEl) {
          if (sliderEl.blazeSlider) {
            try {
              sliderEl.blazeSlider.destroy();
            } catch (e) {}
            sliderEl.blazeSlider = null;
          }
          sliderEl.classList.remove(
            "hero-category-navigation__slider--mobile-active"
          );
          const totalItems = parseInt(
            sliderEl.getAttribute("data-total-items") || "0",
            10
          );
          if (totalItems > 0 && totalItems < 6) {
            sliderEl.classList.add(
              "hero-category-navigation__slider--few-items"
            );
          }
        });
      initHeroCategoryNavigationSlider();
    }, 250);
  });
})();
