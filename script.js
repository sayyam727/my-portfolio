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

// ===== 3. Floating 3D object in the hero (home page only) =====
const heroCanvas = document.getElementById("heroCanvas");

if (heroCanvas) {
  const ctx = heroCanvas.getContext("2d");
  const hero = document.getElementById("hero");
  const heroBox = document.getElementById("hero3d");

  // --- Twinkling stars in the background ---
  const starBox = document.getElementById("heroStars");
  for (let i = 0; i < 45; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";
    starBox.appendChild(star);
  }

  // --- Build a 3D shape (a "superellipsoid") out of small four-sided faces ---
  // roundness: small numbers give flat sides with soft rounded edges
  function makeShape(sizeX, sizeY, sizeZ, roundTop, roundSide, rows, cols) {
    function curve(angle, power, useSin) {
      const value = useSin ? Math.sin(angle) : Math.cos(angle);
      return Math.sign(value) * Math.pow(Math.abs(value), power);
    }
    const grid = [];
    for (let i = 0; i <= rows; i++) {
      const u = -Math.PI / 2 + (Math.PI * i) / rows;
      const row = [];
      for (let j = 0; j <= cols; j++) {
        const v = -Math.PI + (2 * Math.PI * j) / cols;
        row.push([
          sizeX * curve(u, roundTop, false) * curve(v, roundSide, false),
          sizeY * curve(u, roundTop, true),
          sizeZ * curve(u, roundTop, false) * curve(v, roundSide, true)
        ]);
      }
      grid.push(row);
    }
    const faces = [];
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        faces.push({ corners: [grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]], row: i });
      }
    }
    return faces;
  }

  // A soft cream "jar" in front and a dark glass card behind it
  const jar = makeShape(0.95, 0.8, 0.95, 0.22, 1, 40, 64);
  const card = makeShape(0.75, 1.35, 0.1, 0.12, 0.12, 14, 24);

  let width = 0;
  let height = 0;
  let mouseX = 0;
  let mouseY = 0;
  let smoothX = 0;
  let smoothY = 0;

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

  // Rotate a point around the X, Y and Z axes
  function rotate(p, ax, ay, az) {
    let x = p[0], y = p[1], z = p[2];
    let t;
    t = x * Math.cos(az) - y * Math.sin(az); y = x * Math.sin(az) + y * Math.cos(az); x = t;
    t = x * Math.cos(ay) - z * Math.sin(ay); z = x * Math.sin(ay) + z * Math.cos(ay); x = t;
    t = y * Math.cos(ax) - z * Math.sin(ax); z = y * Math.sin(ax) + z * Math.cos(ax); y = t;
    return [x, y, z];
  }

  // Perspective: points further away look smaller
  function project(p, scale) {
    const factor = 5 / (5 + p[2]);
    return [width / 2 + p[0] * scale * factor, height / 2 + p[1] * scale * factor];
  }

  // Light comes from the top left, in front of the object
  const light = [-0.45, -0.65, -0.6];
  const lightLength = Math.hypot(light[0], light[1], light[2]);
  light[0] /= lightLength; light[1] /= lightLength; light[2] /= lightLength;

  // Turn one shape into faces ready to draw
  function prepare(shape, ax, ay, az, offset, scale, color, shine, list) {
    shape.forEach(function (face) {
      const p = face.corners.map(function (c) {
        const r = rotate(c, ax, ay, az);
        return [r[0] + offset[0], r[1] + offset[1], r[2] + offset[2]];
      });
      // Face direction (normal) from two edges
      const e1 = [p[2][0] - p[0][0], p[2][1] - p[0][1], p[2][2] - p[0][2]];
      const e2 = [p[3][0] - p[1][0], p[3][1] - p[1][1], p[3][2] - p[1][2]];
      let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      const len = Math.hypot(n[0], n[1], n[2]) || 1;
      n = [n[0] / len, n[1] / len, n[2] / len];
      const center = [
        (p[0][0] + p[2][0]) / 2, (p[0][1] + p[2][1]) / 2, (p[0][2] + p[2][2]) / 2
      ];
      // Skip faces that point away from the camera
      const toCamera = [-center[0], -center[1], -5 - center[2]];
      if (n[0] * toCamera[0] + n[1] * toCamera[1] + n[2] * toCamera[2] <= 0) {
        return;
      }
      const diffuse = Math.max(0, n[0] * light[0] + n[1] * light[1] + n[2] * light[2]);
      const rim = Math.pow(1 - Math.abs(n[2]), 3) * 0.25;
      let brightness = 0.28 + diffuse * 0.72 + rim;
      // A thin groove line around the jar
      if (color === "jar" && (face.row === 14 || face.row === 25)) {
        brightness *= 0.86;
      }
      let r, g, b;
      if (color === "jar") {
        r = 236 * brightness; g = 229 * brightness; b = 216 * brightness;
      } else {
        const spec = Math.pow(diffuse, 18) * shine;
        r = 20 + 40 * brightness + 200 * spec;
        g = 36 + 46 * brightness + 200 * spec;
        b = 32 + 40 * brightness + 200 * spec;
      }
      list.push({
        points: p.map(function (q) { return project(q, scale); }),
        depth: center[2],
        fill: "rgb(" + Math.min(255, r | 0) + "," + Math.min(255, g | 0) + "," + Math.min(255, b | 0) + ")"
      });
    });
  }

  function draw(time) {
    smoothX += (mouseX - smoothX) * 0.05;
    smoothY += (mouseY - smoothY) * 0.05;
    const t = time / 1000;
    const scale = Math.min(width, height) * 0.27;
    const floatY = Math.sin(t * 1.2) * 0.08;

    ctx.clearRect(0, 0, width, height);

    // Soft shadow under the object
    const shadow = ctx.createRadialGradient(width / 2, height * 0.86, 0, width / 2, height * 0.86, scale * 1.3);
    shadow.addColorStop(0, "rgba(0, 0, 0," + (0.45 - floatY) + ")");
    shadow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(width / 2, height * 0.86, scale * 1.3, scale * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();

    const faces = [];
    const baseX = 0.38 + smoothY * 0.6;
    const baseY = t * 0.35 + smoothX * 1.4;
    prepare(card, -0.2 + smoothY * 0.4, -0.5 + smoothX * 0.8 + Math.sin(t * 0.5) * 0.15, 0.32,
      [0.35, -0.55 + floatY * 0.6, 0.9], scale, "card", 1, faces);
    prepare(jar, baseX, baseY, 0.38, [-0.1, 0.35 + floatY, -0.1], scale, "jar", 0, faces);

    // Painter's method: draw far faces first, near faces last
    faces.sort(function (a, b) { return b.depth - a.depth; });
    faces.forEach(function (f) {
      ctx.fillStyle = f.fill;
      ctx.strokeStyle = f.fill;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(f.points[0][0], f.points[0][1]);
      for (let k = 1; k < 4; k++) {
        ctx.lineTo(f.points[k][0], f.points[k][1]);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });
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
      shortDescription: "This multi-page portfolio with a floating 3D object, a project gallery and a validated contact form.",
      description:
        "The website you are looking at right now. I have been building it step by step during my " +
        "Codiora House internship. It started as a single HTML page and now has five pages, a mobile menu, " +
        "a validated contact form, a 3D object drawn with JavaScript and this projects section.",
      features: [
        "Five separate pages with a responsive navbar",
        "3D object with lighting, drawn with JavaScript on a canvas",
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
