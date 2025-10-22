// Marquee Animation Script
(function () {
  const marqueeContent = document.querySelector(".marquee-content");

  if (!marqueeContent) return;

  // Clone the content multiple times for seamless looping
  const marqueeItems = marqueeContent.innerHTML;
  marqueeContent.innerHTML = marqueeItems + marqueeItems;

  let scrollPosition = 0;
  const scrollSpeed = 0.5; // Adjust speed (pixels per frame)

  function animateMarquee() {
    scrollPosition += scrollSpeed;

    // Get the width of half the content (original set)
    const contentWidth = marqueeContent.scrollWidth / 2;

    // Reset position when we've scrolled through one complete set
    if (scrollPosition >= contentWidth) {
      scrollPosition = 0;
    }

    // Apply the transform
    marqueeContent.style.transform = `translateX(-${scrollPosition}px)`;

    requestAnimationFrame(animateMarquee);
  }

  // Start the animation
  animateMarquee();

  // Optional: Pause on hover
  const marqueeContainer = marqueeContent.parentElement;
  let isPaused = false;

  marqueeContainer.addEventListener("mouseenter", () => {
    isPaused = true;
  });

  marqueeContainer.addEventListener("mouseleave", () => {
    isPaused = false;
  });

  // Modified animation function with pause support
  function animateMarqueeWithPause() {
    if (!isPaused) {
      scrollPosition += scrollSpeed;
      const contentWidth = marqueeContent.scrollWidth / 2;

      if (scrollPosition >= contentWidth) {
        scrollPosition = 0;
      }

      marqueeContent.style.transform = `translateX(-${scrollPosition}px)`;
    }

    requestAnimationFrame(animateMarqueeWithPause);
  }

  // Use the pause-enabled version
  animateMarqueeWithPause();
})();
