const slideshowImages = [
  "/Users/images/installation.jpg",
  "/Users/images/istockphoto-2187086041-612x612.webp",
  "/Users/images/panels.avif",
  "/Users/images/project.jpg"
];

let currentIndex = 0;
const slideshow = document.getElementById("slideshow-img");

function changeImage() {
  slideshow.src = slideshowImages[currentIndex];
  currentIndex = (currentIndex + 1) % slideshowImages.length;
}

setInterval(changeImage, 4000);
window.onload = changeImage;
