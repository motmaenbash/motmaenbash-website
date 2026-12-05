(() => {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;

      let target = null;
      try {
        target = document.querySelector(id);
      } catch (error) {
        return;
      }
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    });
  });

  const navbars = document.querySelectorAll(".navbar");

  window.addEventListener("scroll", () => {
    if (!navbars.length) return;

    const scrolled = window.scrollY > 50;
    navbars.forEach((navbar) => navbar.classList.toggle("scrolled", scrolled));
  });

  // Background Canvas
  const canvas = document.getElementById("hero-bg");
  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");

    // Characters used in the effect
    const characters = "01".split("");
    const fontSize = 26;
    let drops = [];
    let frame = 0;
    let lastDraw = 0;

    // Set canvas size to match the hero dimensions
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      drops = Array(Math.floor(canvas.width / fontSize)).fill(1);
    };

    // Function to draw the matrix rain effect
    function drawMatrixRain(now) {
      if (document.hidden) {
        frame = 0;
        return;
      }

      frame = requestAnimationFrame(drawMatrixRain);
      if (now - lastDraw < 35) return;
      lastDraw = now;

      // Draw a translucent background to create a fading effect
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Text color and font
      ctx.fillStyle = "#0F0";
      ctx.font = `${fontSize}px Vazir`;

      // Loop through each column and draw the characters
      drops.forEach((yPos, index) => {
        const text = characters[Math.floor(Math.random() * characters.length)];
        const xPos = index * fontSize;
        ctx.fillText(text, xPos, yPos * fontSize);

        if (yPos * fontSize > canvas.height && Math.random() > 0.975) {
          drops[index] = 0;
        }
        drops[index]++;
      });
    }

    resize();
    window.addEventListener("resize", resize);

    // Run the function at a set interval to create the animation
    frame = requestAnimationFrame(drawMatrixRain);

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !frame) {
        frame = requestAnimationFrame(drawMatrixRain);
      }
    });
  }
})();
