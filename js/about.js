//! ===== cursor Set Opacity ======================================================================
const waterBtns = document.querySelectorAll(".water-btn");
const cursorOpacity = document.querySelector("#cursor");
waterBtns.forEach((item) => {
  cursorSetOpacity(item);
});
