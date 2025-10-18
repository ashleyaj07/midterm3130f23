document.addEventListener("DOMContentLoaded", () => {
  const carousels = document.querySelectorAll(".carousel-container");

  carousels.forEach((carousel) => {
    const track = carousel.querySelector(".carousel-track");
    const leftBtn = carousel.querySelector(".carousel-btn.left");
    const rightBtn = carousel.querySelector(".carousel-btn.right");
    const cards = carousel.querySelectorAll(".book-card");

    let index = 0;
    let cardWidth = cards[0]?.offsetWidth + 32 || 0;

    function updateActiveCard() {
      cards.forEach((card, i) => {
        const isActive = i === index;
        card.classList.toggle("active", isActive);
        card.style.filter = isActive ? "none" : "blur(1.5px)";
        card.style.transform = isActive ? "scale(1.1)" : "scale(0.95)";
        card.style.transition = "all 0.3s ease";
      });

      const card = cards[index];
      if (!card) return;

      track.scrollTo({
        left: index * cardWidth - track.clientWidth / 2 + cardWidth / 2,
        behavior: "smooth",
      });
    }

    rightBtn.addEventListener("click", () => {
      index = (index + 1) % cards.length;
      updateActiveCard();
    });

    leftBtn.addEventListener("click", () => {
      index = (index - 1 + cards.length) % cards.length;
      updateActiveCard();
    });

    window.addEventListener("resize", () => {
      cardWidth = cards[0]?.offsetWidth + 32 || 0;
      updateActiveCard();
    });

    let startX = 0;
    track.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    });

    track.addEventListener("touchend", (e) => {
      const endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          index = (index + 1) % cards.length;
        } else {
          index = (index - 1 + cards.length) % cards.length;
        }
        updateActiveCard();
      }
    });

    updateActiveCard();
  });
});
