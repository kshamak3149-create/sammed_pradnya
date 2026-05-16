let opened = false;

function createParticles() {
  const container = document.querySelector(".floating-particles");
  if (!container) return;

  for (let i = 0; i < 40; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";

    const randomX = (Math.random() - 0.5) * 800;
    const randomY = (Math.random() - 0.5) * 800 - 150;
    const duration = 4 + Math.random() * 3;
    const delay = Math.random() * 0.3;

    particle.style.setProperty("--tx", randomX + "px");
    particle.style.setProperty("--ty", randomY + "px");
    particle.style.left = "50%";
    particle.style.top = "50%";
    particle.style.animation = `float ${duration}s ease-in-out ${delay}s forwards`;

    container.appendChild(particle);

    // Remove particle after animation completes
    setTimeout(() => particle.remove(), (duration + delay) * 1000);
  }
}

function openEnvelope() {
  if (opened) return;
  opened = true;

  const envelopeContainer = document.getElementById("envelopeContainer");
  const mainContent = document.getElementById("mainContent");
  const boxLid = document.querySelector(".box-lid");
  const weddingSong = document.getElementById("weddingSong");

  // Trigger gift box lid opening animation
  if (boxLid) {
    boxLid.classList.add("opening");
  }

  // Create particles
  createParticles();

  // Start music
  if (weddingSong) {
    weddingSong.currentTime = 0;
    weddingSong.play().catch((err) => console.log("Audio play failed:", err));
  }

  // Fade out entrance after box opens
  setTimeout(() => {
    if (envelopeContainer) {
      envelopeContainer.classList.add("closing");
    }
  }, 700);

  // Hide entrance and show main content
  setTimeout(() => {
    if (envelopeContainer) {
      envelopeContainer.style.display = "none";
    }
    if (mainContent) {
      mainContent.style.display = "block";
      mainContent.classList.add("fade-in");
    }
    window.scrollTo(0, 0);
  }, 1900);
}

// Add click listener to hero entrance
document.addEventListener("DOMContentLoaded", function () {
  const heroEntrance = document.querySelector(".hero-entrance");
  if (heroEntrance) {
    heroEntrance.addEventListener("click", openEnvelope);
  }

  const weddingDate = new Date("2026-06-27T11:00:00").getTime();

  setInterval(function () {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    const el = document.getElementById("countdown");

    if (el) {
      el.innerHTML = `
        <span>${days}d</span> : 
        <span>${hours}h</span> : 
        <span>${minutes}m</span> : 
        <span>${seconds}s</span>
      `;
    }
  }, 1000);

  const confirmationEl = document.getElementById("submissionConfirmation");

  function showConfirmation(message, type = "success") {
    if (!confirmationEl) return;
    confirmationEl.textContent = message;
    confirmationEl.style.display = "block";
    confirmationEl.style.backgroundColor =
      type === "error" ? "#ffe9e9" : "#eaf5e9";
    confirmationEl.style.borderLeftColor =
      type === "error" ? "#d9534f" : "#3f5a38";

    setTimeout(() => {
      confirmationEl.style.display = "none";
    }, 5000);
  }

  // RSVP Form Handler
  const rsvpForm = document.getElementById("rsvpForm");
  if (rsvpForm) {
    rsvpForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("rsvpName").value.trim();
      const email = document.getElementById("rsvpEmail").value.trim();
      const attending = document.querySelector(
        'input[name="attending"]:checked',
      );

      if (!name || !email || !attending) {
        showConfirmation("Please fill in all required fields.", "error");
        return;
      }

      const attendingText =
        attending.value === "yes" ? "will attend" : "cannot attend";

      fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        body: JSON.stringify({
          name: name,
          email: email,
          type: "RSVP",
          attending: attendingText,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then(() => {
          showConfirmation("Thank you for your RSVP!");
          rsvpForm.reset();
        })
        .catch(() => {
          showConfirmation("Error sending RSVP. Please try again.", "error");
        });
    });
  }

  // Wishes Send Button
  const wishSendBtn = document.getElementById("wishSendBtn");
  const wishesInput = document.getElementById("wishesInput");
  if (wishSendBtn) {
    wishSendBtn.addEventListener("click", function () {
      const text = wishesInput ? wishesInput.value.trim() : "";
      if (!text) {
        showConfirmation("Please write a wish before sending.", "error");
        return;
      }

      fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        body: JSON.stringify({
          type: "Wish",
          message: text,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then(() => {
          showConfirmation("Thank you! Your wishes have been sent.");
          wishesInput.value = "";
        })
        .catch(() => {
          showConfirmation("Error sending wish. Please try again.", "error");
        });
    });
  }

  // Advice Send Button
  const adviceSendBtn = document.getElementById("adviceSendBtn");
  const adviceInput = document.getElementById("adviceInput");
  if (adviceSendBtn) {
    adviceSendBtn.addEventListener("click", function () {
      const text = adviceInput ? adviceInput.value.trim() : "";
      if (!text) {
        showConfirmation("Please write your advice before sending.", "error");
        return;
      }

      fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        body: JSON.stringify({
          type: "Advice",
          message: text,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      })
        .then(() => {
          showConfirmation("Thank you! Your advice has been sent.");
          adviceInput.value = "";
        })
        .catch(() => {
          showConfirmation("Error sending advice. Please try again.", "error");
        });
    });
  }

  // Smooth scroll snap for events
  const eventsContainer = document.querySelector(".events-container");

  if (eventsContainer) {
    let lastScrollTime = 0;
    const scrollDelay = 1000; // 1 second delay between snaps

    eventsContainer.addEventListener("scroll", function () {
      const currentTime = new Date().getTime();

      if (currentTime - lastScrollTime < scrollDelay) {
        return;
      }

      const eventSections = document.querySelectorAll(".event-section");
      const containerScroll = eventsContainer.scrollTop;
      const containerHeight = eventsContainer.clientHeight;

      eventSections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionCenter = sectionTop + sectionHeight / 2;
        const viewportCenter = containerScroll + containerHeight / 2;

        // If section is closest to viewport center, snap to it
        if (Math.abs(sectionCenter - viewportCenter) < containerHeight / 3) {
          eventsContainer.scrollTo({
            top: sectionTop,
            behavior: "smooth",
          });
          lastScrollTime = currentTime;
        }
      });
    });
  }
});

