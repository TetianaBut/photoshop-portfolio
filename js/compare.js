// const compareImg = document.querySelector(".vertical .slider .slide:nth-child(2) img");
const btnsSlider = document.querySelectorAll(".social-btn");
// let slider = document.querySelector(".vertical .slider");
//! ===== cursor Set Opacity ======================================================================
const waterBtns = document.querySelectorAll(".water-btn");
const cursorOpacity = document.querySelector("#cursor");
// function cursorSetOpacity(item) {
//   item.addEventListener("mouseenter", () => {
//     cursorOpacity.style.opacity = "0";
//   });
//   item.addEventListener("mouseleave", () => {
//     cursorOpacity.style.opacity = "1";
//   });
// }
waterBtns.forEach((item) => {
  cursorSetOpacity(item);
});
btnsSlider.forEach((item) => {
  cursorSetOpacity(item);
});

//! ================= skils =========================================================
const scils = document.querySelector(".skils");
document.querySelector(".skils .water-btn").addEventListener("click", function (event) {
  event.preventDefault();
  scils.classList.toggle("visible");
  fabulaScroll.scrollTo({ top: 0, behavior: "smooth" }); //* перейти на начало текста
  // console.log(document.querySelector(".skils .scroll-path"));
  // console.log(scrollPathSkils);
  if (fabulaScroll.scrollHeight > fabulaScroll.clientHeight) {
    progressbarSkils.style.height = "2%"; //* весь текст > видимая часть
    scrollPathSkils.style.display = "block";
  } else {
    progressbarSkils.style.height = "0%";
    scrollPathSkils.style.display = "none";
  }
});
//! ======= scrolling ----> fabulaChildren.onscroll =====================
//* scrollCurrent.clientHeight - видимая часть
//* scrollCurrent.scrollHeight -/весь текст
//* scrollCurrent.scrollTop - высота scrolling текста сверху
const fabulaScroll = document.querySelector(".skils .fabula__content");
const progressbarSkils = document.querySelector(".skils .progressbar");
const scrollPathSkils = document.querySelector(".skils .scroll-path");
function scrollBoxCurrent(event) {
  // console.log("scrollCurrent: ", fabulaScroll);
  let scrollCurrent = event.currentTarget;
  // let scrollCurrent = fabulaScroll;
  //* Получаем объект события
  const progressbarCurrent = scrollCurrent.parentNode.querySelector(".skils .progressbar");
  const totalHeightCurrent = scrollCurrent.scrollHeight - scrollCurrent.clientHeight;
  let progressHeightCurrent = (scrollCurrent.scrollTop / totalHeightCurrent) * 100;
  if (progressHeightCurrent < 2) {
    progressHeightCurrent = 2;
  }
  if (progressHeightCurrent > 100) {
    progressHeightCurrent = 100;
  }
  // console.log("видимая часть: ", scrollCurrent.clientHeigh, "/весь текст:  ", scrollCurrent.scrollHeight);

  if (scrollCurrent.clientHeight > scrollCurrent.scrollHeight) {
    progressHeightCurrent = 0;
  }
  progressbarCurrent.style.height = progressHeightCurrent + "%";
}
fabulaScroll.addEventListener("scroll", scrollBoxCurrent);
//! prev image ======================================================================
btnsSlider[0].addEventListener("click", function (event) {
  event.preventDefault();
  let slides = document.querySelectorAll(".vertical .slide");
  let slider = document.querySelector(".vertical .slider");
  slider.appendChild(slides[0]);
  slides[1].classList.remove("visible");
  slides[2].classList.add("visible");
  btnsSlider[2].classList.remove("origen");
});
btnsSlider[4].addEventListener("click", function (event) {
  event.preventDefault();
  let slides = document.querySelectorAll(".horizontal .slide");
  let slider = document.querySelector(".horizontal .slider");
  slider.appendChild(slides[0]);
  slides[1].classList.remove("visible");
  slides[2].classList.add("visible");
  btnsSlider[6].classList.remove("origen");
});
//! next image ======================================================================
btnsSlider[1].addEventListener("click", function (event) {
  event.preventDefault();
  let slides = document.querySelectorAll(".vertical .slide");
  let slider = document.querySelector(".vertical .slider");
  slider.prepend(slides[slides.length - 1]);
  slides[1].classList.remove("visible");
  slides[0].classList.add("visible");
  btnsSlider[2].classList.remove("origen");
});
btnsSlider[5].addEventListener("click", function (event) {
  event.preventDefault();
  let slides = document.querySelectorAll(".horizontal .slide");
  let slider = document.querySelector(".horizontal .slider");
  slider.prepend(slides[slides.length - 1]);
  slides[1].classList.remove("visible");
  slides[0].classList.add("visible");
  btnsSlider[6].classList.remove("origen");
});
//! switch image ======================================================================
btnsSlider[2].addEventListener("click", function (event) {
  event.preventDefault();
  const compareImg = document.querySelector(".vertical .slider .slide:nth-child(2)");
  compareImg.querySelector(".compare-img").style = "";
  compareImg.classList.toggle("visible");
  btnsSlider[2].classList.toggle("origen");
});
btnsSlider[6].addEventListener("click", function (event) {
  event.preventDefault();
  const compareImg = document.querySelector(".horizontal .slider .slide:nth-child(2)");
  compareImg.querySelector(".compare-img").style = "";
  compareImg.classList.toggle("visible");
  btnsSlider[6].classList.toggle("origen");
});
//! compare image ======================================================================
let openCompare = false;
let indexBtnSlider = 3;
function compareImage(compareImg) {
  let slider;
  let clicked = 0;
  btnsSlider[indexBtnSlider - 1].classList.remove("origen");
  btnsSlider[indexBtnSlider].querySelector(".compare").classList.toggle("close");
  openCompare = !openCompare;
  if (openCompare) {
    for (let i = 0; i < 8; i++) {
      btnsSlider[i].style.display = "none";
    }
    btnsSlider[indexBtnSlider].style.display = "";
    compareImg.parentNode.classList.add("visible");
    compareImg.style = "";
    /*Получите ширину и высоту элемента IMG*/
    let w = compareImg.offsetWidth;
    let h = compareImg.offsetHeight;
    compareImg.style.width = w / 2 + "px"; /*установить ширину элемента IMG на50%:*/
    compareImg.style.height = h - 2 + "px"; /*установить  высоту элемента IMG */
    compareImg.style.borderRight = "1px solid #2195f34c";
    /*Создать слайдер:*/
    slider = document.createElement("DIV");
    slider.setAttribute("class", "compare-slider");

    /*insert slider*/
    compareImg.parentElement.insertBefore(slider, compareImg);
    /*позиционировать слайдер в середине:*/
    slider.style.top = h / 2 - slider.offsetHeight / 2 + "px";
    slider.style.left = w / 2 - slider.offsetWidth / 2 + "px";
    // customCursorActive.push(slider);
    customCursorActive = slider;
    // console.log(slider);
    slider.addEventListener("mousedown", slideReady);
    /* функция при выпуске кнопки мыши:*/
    window.addEventListener("mouseup", slideFinish);
    /*или прикоснулся (для сенсорных экранов:*/
    slider.addEventListener("touchstart", slideReady);
    /*и выпущен (для сенсорных экранов:*/
    window.addEventListener("touchstop", slideFinish);
    function slideReady(e) {
      /*предотвратить любые другие действия, которые могут произойти при перемещении через изображение:*/
      e.preventDefault();
      /*Слайдер теперь нажимается и готов к движению:*/
      clicked = 1;
      /*выполнить функцию, когда ползунок перемещается:*/
      window.addEventListener("mousemove", slideMove);
      window.addEventListener("touchmove", slideMove);
    }
    function slideFinish() {
      /*Слайдер больше не нажимается:*/
      clicked = 0;
    }
    function slideMove(e) {
      var pos;
      /*Если слайдер больше не нажимается, выйдите из этой функции:*/
      if (clicked == 0) return false;
      /*Получите курсос x позицию:*/
      pos = getCursorPos(e);
      /*предотвратить расположение ползунка вне изображения:*/
      if (pos < 0) pos = 0;
      if (pos > w) pos = w + 1;
      /*выполнить функцию, которая будет изменять размер наложения изображения в соответствии с курсором:*/
      slide(pos);
    }
    function getCursorPos(e) {
      var a,
        x = 0;
      e = e || window.event;
      /*Получите x позиции изображения:*/
      a = compareImg.getBoundingClientRect();
      /*Рассчитайте координату x курсора по сравнению с изображением:*/
      x = e.pageX - a.left;
      /*Рассмотрим любую прокрутку страницы:*/
      x = x - window.pageXOffset;
      return x;
    }
    function slide(x) {
      /*Измените размер изображения:*/
      compareImg.style.width = x + "px";
      /*позиционировать слайдер:*/
      slider.style.left = compareImg.offsetWidth - slider.offsetWidth / 2 + "px";
    }
  } else {
    for (let i = 0; i < 8; i++) {
      btnsSlider[i].style.display = "";
    }
    document.querySelector(".compare-slider").remove(); /*remove slider*/
    compareImg.style = "";
  }
}
btnsSlider[3].addEventListener("click", function (event) {
  event.preventDefault();
  indexBtnSlider = 3;
  const compareImg = document.querySelector(".vertical .slider .slide:nth-child(2) .compare-img");
  compareImage(compareImg);
});
btnsSlider[7].addEventListener("click", function (event) {
  event.preventDefault();
  indexBtnSlider = 7;
  const compareImg = document.querySelector(".horizontal .slider .slide:nth-child(2) .compare-img");
  compareImage(compareImg);
});
