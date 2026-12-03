// Медіакомпоненти ReadSpace: Swiper.js v11 (відгуки), Fancybox v5 (галерея), Typed.js v3 (Hero).
// Swiper і Fancybox потрібні лише нижче першого екрана, тому їхні скрипти підвантажуються,
// коли секція наближається до екрана: на старті сторінка не завантажує й не виконує зайвий JavaScript.
document.addEventListener("DOMContentLoaded", () => {
  const SWIPER_SRC = "assets/vendor/swiper-11.2.10/swiper-bundle.min.js";
  const FANCYBOX_SRC = "assets/vendor/fancybox-5.0.36/fancybox.umd.js";

  const scriptCache = new Map();
  const loadScript = (src) => {
    if (!scriptCache.has(src)) {
      scriptCache.set(
        src,
        new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = src;
          script.async = true;
          script.onload = resolve;
          script.onerror = () => {
            scriptCache.delete(src);
            reject(new Error(`Не вдалося завантажити ${src}`));
          };
          document.head.append(script);
        }),
      );
    }
    return scriptCache.get(src);
  };

  // Викликає callback один раз, коли елемент наближається до екрана (за 300px)
  const whenNearViewport = (element, callback) => {
    if (!("IntersectionObserver" in window)) {
      callback();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          callback();
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(element);
  };

  // 1. Слайдер відгуків (Swiper.js v11). До ініціалізації відгуки показуються
  //    вбудованою fallback-розкладкою, тому при помилці завантаження секція лишається робочою.
  const reviewsSlider = document.querySelector(".reviews-swiper");
  if (reviewsSlider) {
    const initReviews = () => {
      new Swiper(reviewsSlider, {
        loop: true,
        speed: 600,
        spaceBetween: 20,
        autoplay: {
          delay: 3500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
        pagination: {
          el: ".reviews-swiper .swiper-pagination",
          clickable: true,
        },
        navigation: {
          nextEl: ".reviews-swiper .swiper-button-next",
          prevEl: ".reviews-swiper .swiper-button-prev",
        },
        a11y: {
          prevSlideMessage: "Попередній відгук",
          nextSlideMessage: "Наступний відгук",
          paginationBulletMessage: "Перейти до відгуку {{index}}",
        },
        breakpoints: {
          320: {
            slidesPerView: 1,
            spaceBetween: 16,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 24,
          },
        },
      });
    };

    whenNearViewport(reviewsSlider, () => {
      loadScript(SWIPER_SRC)
        .then(initReviews)
        .catch((error) => console.warn(error.message));
    });
  }

  // 2. Модальна галерея (Fancybox v5). Посилання карток ведуть на самі зображення,
  //    тож до завантаження бібліотеки клік просто відкриває картинку.
  const gallery = document.getElementById("gallery");
  if (gallery) {
    const bindGallery = () => {
      Fancybox.bind("[data-fancybox='readspace-gallery']", {
        Carousel: {
          transition: "fade",
        },
        Images: {
          Panzoom: {
            maxScale: 3,
          },
        },
        Toolbar: {
          display: {
            left: ["infobar"],
            middle: [],
            right: ["zoomIn", "zoomOut", "slideshow", "thumbs", "close"],
          },
        },
      });
    };

    whenNearViewport(gallery, () => {
      loadScript(FANCYBOX_SRC)
        .then(bindGallery)
        .catch((error) => console.warn(error.message));
    });
  }

  // 3. Ефект друку тексту в Hero-блоці (Typed.js v3)
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typeof Typed !== "undefined" && document.querySelector("#hero-typed") && !prefersReducedMotion) {
    new Typed("#hero-typed", {
      strings: ["за настроєм", "у вільну хвилину", "українською"],
      typeSpeed: 60,
      backSpeed: 35,
      startDelay: 1200,
      backDelay: 2000,
      loop: true,
      smartBackspace: true,
      cursorChar: "|",
    });
  }
});
