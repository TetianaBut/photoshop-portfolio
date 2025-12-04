//! ======= scrolling ----> window.onscroll =====================
//* document.body.scrollHeight - весь текст
//* window.innerHeight  - видимая часть
//* window.pageYOffset - высота scrolling текста сверху
const progressBar = document.getElementById("progressbar");
// console.log("весь текст: ", document.body.scrollHeight, "видимая часть", window.innerHeight, " + ", window.pageYOffset);
window.onscroll = function () {
  // console.log("progressBar: ", progressBar);
  const totalHeight = document.body.scrollHeight - window.innerHeight;
  // console.log(
  //   "весь текст: ",
  //   document.body.scrollHeight,
  //   "видимая часть",
  //   window.innerHeight,
  //   " + ",
  //   window.pageYOffset
  // );
  // console.log("totalHeight: ", document.body.scrollHeight, " - ", window.innerHeight);
  let progressHeight = (window.pageYOffset / totalHeight) * 100;
  if (progressHeight < 1.3) {
    progressHeight = 1.3;
  }
  progressBar.style.height = progressHeight + "%";
};

//!=========  Responsive Navigation Bar =========================
const header = document.querySelector(".header");
const navbar = document.querySelector(".navigation");
const toggleBtn = document.querySelector(".toggle-btn");
toggleBtn.addEventListener("click", () => {
  navbar.classList.toggle("active");
  toggleBtn.classList.toggle("active");
});

//! скрыть панель навигации при прокрутке вниз и показать при прокрутке вверх
let lastScrollTop = 0;
window.addEventListener("scroll", function () {
  let scrollTop = window.pageXOffset || document.documentElement.scrollTop;
  if (scrollTop > lastScrollTop) {
    header.classList.add("active-scroll");
    navbar.classList.remove("active");
    toggleBtn.classList.remove("active");
  } else {
    header.classList.remove("active-scroll");
  }
  lastScrollTop = scrollTop;
});

// ----------Получаем границы элемента  position: absolute; ---------
// tooltips.forEach((tooltip) => {
//    const btnTooltip = tooltip.parentElement;
//    btnTooltip.onmousemove = function (event) {
//       const rect = btnTooltip.getBoundingClientRect();
//       tooltip.style.left = (event.clientX - rect.left) + 'px';
//       tooltip.style.top = (event.clientY - rect.top) + 'px';
//    }
// });
//! light-dark image ======================================================================
// const body = document.body;
// const themeToggle = document.querySelector(".theme-toggle");
// function setTheme(theme) {
//   body.classList.remove("light", "dark");
//   body.classList.add(theme);
//   localStorage.setItem("theme", theme);
// }

// function getPreferredTheme() {
//   const savedTheme = localStorage.getItem("theme");
//   if (savedTheme) {
//     return savedTheme;
//   }
//   return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
// }
// themeToggle.addEventListener("click", function (event) {
//   event.preventDefault();
//   const currentTheme = body.classList.contains("dark") ? "dark" : "light";
//   const newTheme = currentTheme === "dark" ? "light" : "dark";
//   setTheme(newTheme);
// });
// setTheme(getPreferredTheme());
//! light-dark image ======================================================================
const root = document.documentElement;
const btnTheme = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("theme"); //?  Загружаем сохранённую тему
if (savedTheme) {
  root.setAttribute("data-theme", savedTheme);
}
btnTheme.addEventListener("click", () => {
  //? Переключение темы
  const current = root.getAttribute("data-theme");
  const newTheme = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
});
// !=============.tooltip-active  Перемещение текста всплывающей подсказки ===============================
function getTextWidth(text, font) {
  // ?Функция для измерения ширины текста через Canvas
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  context.font = font;
  return context.measureText(text).width;
}
const tooltipActive = document.querySelectorAll(".tooltip-active");
const tooltip = document.querySelector(".tooltip");
const font = getComputedStyle(tooltip).font; //? Получаем шрифт элемента
tooltipActive.forEach((item) => {
  // let mouseX, mouseY;
  // let value = getComputedStyle(item).getPropertyValue("--tooltip-content");
  item.onmouseenter = () => {
    tooltip.classList.add("visible");
    setTimeout(function () {
      tooltip.classList.remove("visible");
    }, 2000);
  };
  item.onmouseleave = () => {
    tooltip.classList.remove("visible");
  };
  item.onmousemove = (e) => {
    let value = getComputedStyle(item).getPropertyValue("--tooltip-content").trim();
    //? Убираем кавычки в начале и конце
    // value = value.replace(/^"(.*)"$/, "$1").replace(/^'(.*)'$/, "$1");
    const widthPx = getTextWidth(value, font); //? Меряем ширину
    let mouseX = e.clientX - widthPx - 20;
    let mouseY = e.clientY - 10;
    tooltip.textContent = value;
    tooltip.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  };
});
// !================== Анимация иконок контактов ===========================================================
const footerIcons = document.querySelectorAll("footer .water-btn");
footerIcons.forEach((item) => {
  item.onmouseenter = () => {
    tooltip.classList.add("visible");
    setTimeout(function () {
      tooltip.classList.remove("visible");
    }, 1900);
    const footerIcon = item.querySelector("i");
    footerIcon.classList.add("fa-beat-fade");
  };
  item.onmouseleave = () => {
    tooltip.classList.remove("visible");
    const footerIcon = item.querySelector("i");
    footerIcon.classList.remove("fa-beat-fade");
  };
});
// !================== Кастомный курсор ===========================================================
// const customCursorActive = document.querySelectorAll(".custom-cursor-active");
// console.log("customCursorActive:");
// console.log(customCursorActive);
// const customCursor = document.querySelector(".custom-cursor");
// customCursorActive.forEach((item) => {
//   let mouseX, mouseY;
//   item.onmouseenter = () => {
//     customCursor.classList.add("visible");
//   };
//   item.onmouseleave = () => {
//     customCursor.classList.remove("visible");
//   };
//   item.onmousemove = (e) => {
//     mouseX = e.clientX;
//     mouseY = e.clientY;
//     customCursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
//   };
// });
let cursor = document.querySelector("#cursor");
document.addEventListener("mousemove", (e) => {
  cursor.style.top = e.pageY + "px";
  cursor.style.top = e.pageY - window.pageYOffset + "px";
  cursor.style.left = e.pageX + "px";
});
//! ===== cursor Set Opacity ======================================================================
function cursorSetOpacity(item) {
  item.addEventListener("mouseenter", () => {
    cursorOpacity.style.opacity = "0";
  });
  item.addEventListener("mouseleave", () => {
    cursorOpacity.style.opacity = "1";
  });
}
//  ! ================= navigation ============================================================
const marker = document.querySelector("#marker");
const item = document.querySelectorAll("nav ul li a");
function Indicator(e) {
  marker.style.left = e.offsetLeft + "px";
  marker.style.width = e.offsetWidth + "px";
  marker.style.top = e.offsetTop + "px";
}
// Indicator(item[1]);
item.forEach((link) => {
  link.addEventListener("mousemove", (e) => {
    Indicator(e.target);
  });
});
//! ========================== Закрытие  Box с "iframe-box" видео ==========================
const openMap = document.querySelector("footer .water-btn:nth-child(1)");
// const playBtnBanner = document.querySelectorAll(".video-button");
const popupViideo = document.querySelector(".popup-viideo");
const closeBtn = document.querySelector(".close-btn");
openMap.addEventListener("click", (event) => {
  event.preventDefault();
  popupViideo.classList.add("active");
  // document.querySelector(".navigation").style.display = "none";
  // document.body.style.overflow = "hidden";
});
closeBtn.addEventListener("click", (event) => {
  event.preventDefault();
  // const youtubeVideo = document.querySelector(".iframe-box");
  // youtubeVideo.remove();
  popupViideo.classList.remove("active");
  // document.querySelector(".navigation").style.display = "";
  // document.body.style.overflow = "";
});
