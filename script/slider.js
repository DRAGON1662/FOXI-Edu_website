
document.addEventListener("DOMContentLoaded", () => {
  const videos = document.querySelectorAll(".custom-video");
  const buttons = document.querySelectorAll(".play-pause-btn");

  const loadVideo = (video) => {
    if (!video.src) {
      video.src = video.dataset.src;
      video.load();
    }
  };

  const pauseAll = (except) => {
    videos.forEach((v, i) => {
      if (v !== except) {
        v.pause();
        buttons[i].innerHTML = '<i class="fa-solid fa-play"></i>';
      }
    });
  };

  buttons.forEach((btn, i) => {
    const video = videos[i];

    const togglePlay = () => {
      if (video.paused) {
        pauseAll(video);
        loadVideo(video); // підвантажуємо тільки при першому програванні
        video.play();
        video.muted = false;
        btn.innerHTML = '<i class="fa-solid fa-pause"></i>';
      } else {
        video.pause();
        btn.innerHTML = '<i class="fa-solid fa-play"></i>';
      }
    };

    btn.addEventListener("click", togglePlay);
    video.addEventListener("click", togglePlay);

    video.addEventListener("pause", () => btn.innerHTML = '<i class="fa-solid fa-play"></i>');
    video.addEventListener("play", () => btn.innerHTML = '<i class="fa-solid fa-pause"></i>');
  });
});



// Select elements
const sliderContainer = document.querySelector(".slider-container");
const carousel = document.querySelector(".carousel");
const firstImage = carousel.querySelector(".video-card");
const arrowIcons = document.querySelectorAll(".slider-container i");
// Variables for state management
let isDragging = false;
let startX = 0;
let scrollStart = 0;
let scrollDiff = 0;
// Helper function to toggle arrow visibility
const toggleArrowIcons = () => {
  setTimeout(() => {
    const maxScroll = Math.round(carousel.scrollWidth - carousel.clientWidth);
    arrowIcons[0].style.display = carousel.scrollLeft <= 0 ? "none" : "block";
    arrowIcons[1].style.display = Math.round(carousel.scrollLeft) >= maxScroll ? "none" : "block";
  }, 100);
};
// Helper function to smoothly scroll the carousel
const scrollCarousel = (direction) => {
  const cardWidth = firstImage.clientWidth + 14; // Image width + margin
  const maxScroll = carousel.scrollWidth - carousel.clientWidth;
  const scrollAmount = direction === "right" ? cardWidth : -cardWidth;
  carousel.scrollLeft = Math.min(Math.max(carousel.scrollLeft + scrollAmount, 0), maxScroll);
  toggleArrowIcons();
};
// Event listeners for arrows
arrowIcons.forEach((icon) => {
  icon.addEventListener("click", () => {
    const direction = icon.id === "right" ? "right" : "left";
    scrollCarousel(direction);
  });
});
// Automatic adjustment after dragging
const autoCenterImage = () => {
  const cardWidth = firstImage.clientWidth + 14;
  const offset = carousel.scrollLeft % cardWidth;
  const maxScroll = carousel.scrollWidth - carousel.clientWidth;
  if (carousel.scrollLeft > 0 && carousel.scrollLeft < maxScroll) {
    if (offset > cardWidth / 3) {
      carousel.scrollLeft += cardWidth - offset; // Snap to the next image
    } else {
      carousel.scrollLeft -= offset; // Snap to the previous image
    }
  }
  toggleArrowIcons();
};
// Dragging logic
const startDragging = (event) => {
  isDragging = true;
  startX = event.pageX || event.touches[0].pageX;
  scrollStart = carousel.scrollLeft;
  carousel.classList.add("dragging");
};
const duringDrag = (event) => {
  if (!isDragging) return;
  const currentX = event.pageX || event.touches[0].pageX;
  scrollDiff = currentX - startX;
  carousel.scrollLeft = scrollStart - scrollDiff;
};
const stopDragging = () => {
  if (!isDragging) return;
  isDragging = false;
  carousel.classList.remove("dragging");
  if (Math.abs(scrollDiff) > 10) {
    autoCenterImage();
  }
};
// Attach event listeners

carousel.addEventListener("mousedown", startDragging);
sliderContainer.addEventListener("touchstart", startDragging);
document.addEventListener("mousemove", duringDrag);
sliderContainer.addEventListener("touchmove", duringDrag);
document.addEventListener("mouseup", stopDragging);
sliderContainer.addEventListener("touchend", stopDragging);
// Initial setup
toggleArrowIcons();