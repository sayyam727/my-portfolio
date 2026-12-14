// ===== Mobile Menu Toggle (used on every page) =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
  menuToggle.classList.toggle("active");
  const isOpen = navLinks.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// ===== Contact Form (only on contact.html) =====
const form = document.getElementById("contactForm");

if (form) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const charCount = document.getElementById("charCount");
  const submitBtn = document.getElementById("submitBtn");
  const successBox = document.getElementById("successBox");
  const successText = document.getElementById("successText");
  const sendAnother = document.getElementById("sendAnother");
  const MAX_CHARS = 500;

  // Show an error message under a field
  function showError(input, message) {
    document.getElementById(input.id + "Error").textContent = message;
    input.classList.add("input-error");
    input.classList.remove("input-success");
  }

  // Remove the error and mark the field as correct
  function showSuccess(input) {
    document.getElementById(input.id + "Error").textContent = "";
    input.classList.remove("input-error");
    input.classList.add("input-success");
  }

  // Check if the email has a valid format, e.g. name@domain.com
  function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    return pattern.test(email);
  }

  // Each function checks one field and returns true or false
  function checkName() {
    const value = nameInput.value.trim();
    if (value === "") {
      showError(nameInput, "Please enter your name.");
      return false;
    }
    if (value.length < 3) {
      showError(nameInput, "Name must be at least 3 characters.");
      return false;
    }
    if (!/^[a-zA-Z\s]+$/.test(value)) {
      showError(nameInput, "Name can only contain letters and spaces.");
      return false;
    }
    showSuccess(nameInput);
    return true;
  }

  function checkEmail() {
    const value = emailInput.value.trim();
    if (value === "") {
      showError(emailInput, "Please enter your email address.");
      return false;
    }
    if (!isValidEmail(value)) {
      showError(emailInput, "Please enter a valid email, e.g. name@gmail.com");
      return false;
    }
    showSuccess(emailInput);
    return true;
  }

  function checkMessage() {
    const value = messageInput.value.trim();
    if (value === "") {
      showError(messageInput, "Please write a message.");
      return false;
    }
    if (value.length < 10) {
      showError(messageInput, "Message must be at least 10 characters.");
      return false;
    }
    showSuccess(messageInput);
    return true;
  }

  // Subject is optional, so it never blocks the form
  function checkSubject() {
    document.getElementById("subjectError").textContent = "";
    subjectInput.classList.remove("input-error");
    if (subjectInput.value.trim() !== "") {
      subjectInput.classList.add("input-success");
    } else {
      subjectInput.classList.remove("input-success");
    }
    return true;
  }

  // Check a field when the user leaves it (live validation)
  nameInput.addEventListener("blur", checkName);
  emailInput.addEventListener("blur", checkEmail);
  messageInput.addEventListener("blur", checkMessage);
  subjectInput.addEventListener("blur", checkSubject);

  // Clear the error while the user is fixing a field
  [nameInput, emailInput, subjectInput, messageInput].forEach(function (field) {
    field.addEventListener("input", function () {
      if (field.classList.contains("input-error")) {
        document.getElementById(field.id + "Error").textContent = "";
        field.classList.remove("input-error");
      }
    });
  });

  // Live character counter for the message
  function updateCounter() {
    const length = messageInput.value.length;
    charCount.textContent = length + " / " + MAX_CHARS;
    charCount.classList.toggle("near-limit", length > MAX_CHARS - 50);
  }
  messageInput.addEventListener("input", updateCounter);

  // Handle form submit
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    // Run every check so all errors show at once
    const nameOk = checkName();
    const emailOk = checkEmail();
    const messageOk = checkMessage();
    checkSubject();

    if (!nameOk || !emailOk || !messageOk) {
      // Move the cursor to the first wrong field
      const firstError = form.querySelector(".input-error");
      if (firstError) {
        firstError.focus();
      }
      return;
    }

    // Show a short "sending" state (no real email service is connected)
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    setTimeout(function () {
      const firstName = nameInput.value.trim().split(" ")[0];
      successText.textContent =
        "Thank you, " + firstName + "! Your message has been sent successfully. I will reply to " +
        emailInput.value.trim() + " soon.";

      form.hidden = true;
      successBox.hidden = false;

      // Reset the form for next time
      form.reset();
      updateCounter();
      form.querySelectorAll(".input-success").forEach(function (field) {
        field.classList.remove("input-success");
      });
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }, 1200);
  });

  // "Send Another Message" brings the form back
  sendAnother.addEventListener("click", function () {
    successBox.hidden = true;
    form.hidden = false;
    nameInput.focus();
  });
}

// =====================================================
// WEEK 4: 3D effects, scroll animations and projects
// =====================================================

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ===== 1. Scroll reveal animation =====
{
  const revealItems = document.querySelectorAll(
    ".section-title, .explore-card, .info-box, .about-content > p, .skill-card, .contact-info, .form-card, .filter-bar"
  );
  revealItems.forEach(function (item) {
    item.classList.add("reveal");
  });

  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }
}

// ===== 2. 3D tilt effect on cards (mouse only) =====
function addTiltEffect(card) {
  if (reduceMotion || !window.matchMedia("(hover: hover)").matches) {
    return;
  }
  card.addEventListener("mousemove", function (event) {
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;   // -0.5 to 0.5
    const y = (event.clientY - box.top) / box.height - 0.5;
    card.style.transform =
      "perspective(800px) rotateX(" + (-y * 10) + "deg) rotateY(" + (x * 10) + "deg) translateY(-6px)";
  });
  card.addEventListener("mouseleave", function () {
    card.style.transform = "";
  });
}
document.querySelectorAll(".explore-card, .skill-card, .info-box").forEach(addTiltEffect);

// ===== 3. Glowing 3D wireframe in the hero (home page only) =====
const heroCanvas = document.getElementById("heroCanvas");

if (heroCanvas) {
  const ctx = heroCanvas.getContext("2d");
  const hero = document.getElementById("hero");

  // --- Twinkling stars in the background ---
  const starBox = document.getElementById("heroStars");
  for (let i = 0; i < 55; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    starBox.appendChild(star);
  }

  // --- Icosahedron: 12 corner points made with the golden ratio ---
  const g = (1 + Math.sqrt(5)) / 2;
  const points = [
    [-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0],
    [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g],
    [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]
  ].map(function (p) {
    const len = Math.hypot(p[0], p[1], p[2]);
    return [p[0] / len, p[1] / len, p[2] / len]; // put every point on a sphere of size 1
  });

  // Join two points with a line when they are neighbours
  const edges = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const d = Math.hypot(points[i][0] - points[j][0], points[i][1] - points[j][1], points[i][2] - points[j][2]);
      if (d < 1.1) {
        edges.push([i, j]);
      }
    }
  }

  // Particles on a big shell around the shape
  const particles = [];
  for (let i = 0; i < 110; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 1.7 + Math.random() * 0.5;
    particles.push([r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta)]);
  }

  // Three tilted rings of dots
  const rings = [
    { radius: 1.45, tiltX: 1.2, tiltZ: 0.3, speed: 0.6, dots: 70 },
    { radius: 1.6, tiltX: 0.4, tiltZ: -0.8, speed: -0.45, dots: 80 },
    { radius: 1.3, tiltX: -0.9, tiltZ: 1.1, speed: 0.8, dots: 60 }
  ];

  let width = 0;
  let height = 0;
  let mouseX = 0;
  let mouseY = 0;
  let smoothX = 0;
  let smoothY = 0;
  let spin = 0;        // extra speed after a click
  let angle = 0;       // total turning angle
  let lastTime = 0;

  function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;
    width = heroCanvas.clientWidth;
    height = heroCanvas.clientHeight;
    heroCanvas.width = width * ratio;
    heroCanvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  // Mouse position over the hero, from -0.5 to 0.5
  hero.addEventListener("mousemove", function (event) {
    const box = hero.getBoundingClientRect();
    mouseX = (event.clientX - box.left) / box.width - 0.5;
    mouseY = (event.clientY - box.top) / box.height - 0.5;
  });
  hero.addEventListener("mouseleave", function () {
    mouseX = 0;
    mouseY = 0;
  });

  // Click (or tap) anywhere on the hero to make the shape spin fast
  hero.addEventListener("click", function (event) {
    if (!event.target.closest("a")) {
      spin = 6;
    }
  });

  // Rotate a point around the Y axis, then the X axis
  function rotate(p, ax, ay) {
    const x1 = p[0] * Math.cos(ay) - p[2] * Math.sin(ay);
    const z1 = p[0] * Math.sin(ay) + p[2] * Math.cos(ay);
    const y2 = p[1] * Math.cos(ax) - z1 * Math.sin(ax);
    const z2 = p[1] * Math.sin(ax) + z1 * Math.cos(ax);
    return [x1, y2, z2];
  }

  // Perspective: further points look smaller
  function project(p, scale) {
    const factor = 4 / (4 + p[2]);
    return { x: width / 2 + p[0] * scale * factor, y: height / 2 + p[1] * scale * factor, z: p[2], f: factor };
  }

  // How bright a point is: close points are bright, far points are dim
  function light(z) {
    return Math.max(0.12, Math.min(1, 0.6 - z * 0.45));
  }

  function line(a, b, alpha, widthPx) {
    ctx.strokeStyle = "rgba(255, 255, 255," + alpha + ")";
    ctx.lineWidth = widthPx;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  function glowDot(p, size, alpha) {
    const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size * 4);
    glow.addColorStop(0, "rgba(255, 255, 255," + alpha + ")");
    glow.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(p.x, p.y, size * 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 255, 255," + Math.min(1, alpha + 0.2) + ")";
    ctx.beginPath();
    ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
    ctx.fill();
  }

  function draw(time) {
    const dt = Math.min(0.05, (time - lastTime) / 1000 || 0);
    lastTime = time;
    smoothX += (mouseX - smoothX) * 0.06;
    smoothY += (mouseY - smoothY) * 0.06;
    spin *= 0.96;
    angle += dt * (0.35 + spin);

    const t = time / 1000;
    const pulse = 1 + Math.sin(t * 2) * 0.03 + spin * 0.01;
    const scale = Math.min(width, height) * 0.27 * pulse;
    const ay = angle + smoothX * 1.6;
    const ax = 0.35 + smoothY * 1.2;

    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter"; // overlapping light adds up and glows

    // Big soft glow in the middle
    const core = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, scale * 1.4);
    core.addColorStop(0, "rgba(255, 255, 255, 0.18)");
    core.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = core;
    ctx.fillRect(0, 0, width, height);

    // Rings of dots
    rings.forEach(function (ring) {
      for (let i = 0; i < ring.dots; i++) {
        const a = (i / ring.dots) * Math.PI * 2 + t * ring.speed;
        let p = [Math.cos(a) * ring.radius, 0, Math.sin(a) * ring.radius];
        p = rotate(p, ring.tiltX, ring.tiltZ);
        const q = project(rotate(p, ax, ay * 0.5), scale);
        ctx.fillStyle = "rgba(255, 255, 255," + light(q.z) * 0.7 + ")";
        ctx.beginPath();
        ctx.arc(q.x, q.y, 1.3 * q.f, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Outer and inner shapes (inner one turns the other way)
    const outer = points.map(function (p) { return project(rotate(p, ax, ay), scale); });
    const inner = points.map(function (p) {
      return project(rotate([p[0] * 0.5, p[1] * 0.5, p[2] * 0.5], -ax * 1.3, -ay * 1.5), scale);
    });

    edges.forEach(function (e) {
      const a = outer[e[0]], b = outer[e[1]];
      line(a, b, light((a.z + b.z) / 2) * 0.9, 1.6);
      const c = inner[e[0]], d = inner[e[1]];
      line(c, d, light((c.z + d.z) / 2) * 0.6, 1);
    });

    // Lines from each outer corner to the matching inner corner
    outer.forEach(function (p, i) {
      line(p, inner[i], 0.12, 1);
    });

    outer.forEach(function (p) { glowDot(p, 2.6 * p.f, light(p.z) * 0.8); });
    inner.forEach(function (p) { glowDot(p, 1.6 * p.f, light(p.z) * 0.5); });

    // Particle shell, with thin lines between close particles (like stars in a constellation)
    const shell = particles.map(function (p) { return project(rotate(p, ax * 0.7, -ay * 0.4 + t * 0.05), scale); });
    for (let i = 0; i < shell.length; i++) {
      for (let j = i + 1; j < shell.length; j++) {
        const dx = shell[i].x - shell[j].x;
        const dy = shell[i].y - shell[j].y;
        const dist = dx * dx + dy * dy;
        const limit = scale * scale * 0.12;
        if (dist < limit) {
          line(shell[i], shell[j], (1 - dist / limit) * 0.12, 0.7);
        }
      }
    }
    shell.forEach(function (p) {
      ctx.fillStyle = "rgba(255, 255, 255," + light(p.z) * 0.8 + ")";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.4 * p.f, 0, Math.PI * 2);
      ctx.fill();
    });

    // Bright core in the centre
    glowDot({ x: width / 2, y: height / 2 }, 5 + spin, 0.9);

    ctx.globalCompositeOperation = "source-over";
  }

  // Big name moves with the mouse and splits apart while scrolling
  function updateHeroMotion() {
    hero.style.setProperty("--mx", smoothX.toFixed(3));
    hero.style.setProperty("--my", smoothY.toFixed(3));
    hero.style.setProperty("--sy", Math.min(window.scrollY, 800));
  }

  if (reduceMotion) {
    draw(2000);
  } else {
    function loop(time) {
      draw(time);
      updateHeroMotion();
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
}

// ===== 4. Projects section with details popup (projects page only) =====
const projectsGrid = document.getElementById("projectsGrid");

if (projectsGrid) {
  // All project information is stored in one array of objects
  const projects = [
    {
      id: 1,
      title: "Personal Portfolio Website",
      image: "images/portfolio.svg",
      category: "javascript",
      year: "2026",
      status: "Live",
      shortDescription: "This multi-page portfolio with a glowing 3D animation, a project gallery and a validated contact form.",
      description:
        "The website you are looking at right now. I have been building it step by step during my " +
        "Codiora House internship. It started as a single HTML page and now has five pages, a mobile menu, " +
        "a validated contact form, a 3D animation drawn with JavaScript and this projects section.",
      features: [
        "Five separate pages with a responsive navbar",
        "Glowing 3D wireframe animation drawn with JavaScript on a canvas",
        "Contact form with JavaScript validation",
        "Project cards with a details popup and filters",
        "Works on mobile, tablet and desktop"
      ],
      tech: ["HTML", "CSS", "JavaScript"],
      liveLink: "https://sayyam727.github.io/portfolio/",
      codeLink: "https://github.com/sayyam727/portfolio"
    },
    {
      id: 2,
      title: "Calculator App",
      image: "images/calculator.svg",
      category: "javascript",
      year: "2026",
      status: "Live",
      shortDescription: "A working calculator with keyboard support, percentages and safe maths without eval().",
      description:
        "A calculator that adds, subtracts, multiplies and divides. It shows the last calculation above the result, " +
        "works with the mouse or the keyboard and shows a clear message when you try to divide by zero.",
      features: [
        "Addition, subtraction, multiplication, division and percent",
        "Keyboard support: numbers, + - * /, Enter, Backspace and Escape",
        "Shows the previous calculation on the display",
        "Fixes floating point errors (0.1 + 0.2 = 0.3)",
        "Calculations done with functions, not eval()"
      ],
      tech: ["HTML", "CSS", "JavaScript"],
      liveLink: "projects/calculator.html",
      codeLink: "https://github.com/sayyam727/portfolio/blob/main/projects/calculator.html"
    },
    {
      id: 3,
      title: "To-Do List App",
      image: "images/todo.svg",
      category: "javascript",
      year: "2026",
      status: "Live",
      shortDescription: "A task manager that saves your tasks in the browser, with filters and a task counter.",
      description:
        "A to-do app for daily tasks. You can add a task, tick it when it is done, delete it and filter the list. " +
        "Tasks are saved in local storage, so they are still there after you refresh the page.",
      features: [
        "Add, complete and delete tasks",
        "Filters: All, Active and Completed",
        "Counter of tasks left and a Clear completed button",
        "Tasks saved in the browser with local storage",
        "Input validation for empty or very short tasks"
      ],
      tech: ["HTML", "CSS", "JavaScript", "Local Storage"],
      liveLink: "projects/todo.html",
      codeLink: "https://github.com/sayyam727/portfolio/blob/main/projects/todo.html"
    },
    {
      id: 4,
      title: "Cafe Landing Page",
      image: "images/landing.svg",
      category: "html-css",
      year: "2026",
      status: "Live",
      shortDescription: "A landing page for a made-up cafe, built only with HTML and CSS, with a coffee cup drawn in CSS.",
      description:
        "A one-page website for a sample cafe called Mocha Lane. It has a hero section, features, a menu with prices " +
        "and a call to action. The coffee cup and steam animation are made only with CSS shapes.",
      features: [
        "Hero, features, menu and call to action sections",
        "Coffee cup illustration made with CSS shapes",
        "Steam animation with CSS keyframes",
        "Responsive layout with Flexbox and Grid"
      ],
      tech: ["HTML", "CSS"],
      liveLink: "projects/landing.html",
      codeLink: "https://github.com/sayyam727/portfolio/blob/main/projects/landing.html"
    }
  ];

  const noProjects = document.getElementById("noProjects");
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  let lastFocused = null;

  // Create the HTML for one project card
  function createCard(project) {
    const card = document.createElement("article");
    card.className = "project-card";
    card.innerHTML =
      '<div class="project-image"><img src="' + project.image + '" alt="' + project.title + ' preview"></div>' +
      '<div class="project-body">' +
      '<div class="project-meta"><span>' + project.year + "</span><span>" + project.status + "</span></div>" +
      "<h3>" + project.title + "</h3>" +
      "<p>" + project.shortDescription + "</p>" +
      '<div class="tags">' + project.tech.map(function (t) { return "<span>" + t + "</span>"; }).join("") + "</div>" +
      '<div class="project-actions">' +
      '<button class="btn btn-primary btn-details" data-id="' + project.id + '">View Details</button>' +
      '<a class="btn btn-outline" href="' + project.liveLink + '" target="_blank">Live Demo</a>' +
      "</div>" +
      "</div>";
    addTiltEffect(card);
    return card;
  }

  // Show the cards for the chosen category
  function showProjects(filter) {
    projectsGrid.innerHTML = "";
    const list = projects.filter(function (project) {
      return filter === "all" || project.category === filter;
    });
    list.forEach(function (project, index) {
      const card = createCard(project);
      card.style.animationDelay = index * 0.1 + "s";
      projectsGrid.appendChild(card);
    });
    noProjects.hidden = list.length > 0;
  }

  // Fill the popup with one project's details and open it
  function openModal(id) {
    const project = projects.find(function (p) { return p.id === id; });
    if (!project) {
      return;
    }
    document.getElementById("modalImage").src = project.image;
    document.getElementById("modalImage").alt = project.title + " preview";
    document.getElementById("modalTitle").textContent = project.title;
    document.getElementById("modalStatus").textContent = project.status;
    document.getElementById("modalDescription").textContent = project.description;
    document.getElementById("modalFeatures").innerHTML = project.features
      .map(function (f) { return "<li>" + f + "</li>"; }).join("");
    document.getElementById("modalTech").innerHTML = project.tech
      .map(function (t) { return "<span>" + t + "</span>"; }).join("");

    let links = "";
    if (project.liveLink) {
      links += '<a class="btn btn-primary" href="' + project.liveLink + '" target="_blank">Live Demo</a>';
    }
    if (project.codeLink) {
      links += '<a class="btn btn-outline" href="' + project.codeLink + '" target="_blank">Source Code</a>';
    }
    if (!links) {
      links = '<p class="modal-note">Live demo and code will be added soon.</p>';
    }
    document.getElementById("modalLinks").innerHTML = links;

    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalClose.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused) {
      lastFocused.focus();
    }
  }

  // "View Details" buttons (one listener for all cards)
  projectsGrid.addEventListener("click", function (event) {
    const button = event.target.closest(".btn-details");
    if (button) {
      openModal(Number(button.dataset.id));
    }
  });

  // Close with the X button, by clicking outside, or with the Escape key
  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  // Filter buttons
  document.getElementById("filterBar").addEventListener("click", function (event) {
    const button = event.target.closest(".filter-btn");
    if (!button) {
      return;
    }
    document.querySelectorAll(".filter-btn").forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");
    showProjects(button.dataset.filter);
  });

  showProjects("all");
}
