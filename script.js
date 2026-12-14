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

// ===== 3. Rotating 3D shape in the hero (home page only) =====
const heroCanvas = document.getElementById("heroCanvas");

if (heroCanvas) {
  const ctx = heroCanvas.getContext("2d");
  const heroBox = document.getElementById("hero3d");
  heroBox.classList.add("canvas-ready");

  // Icosahedron (20-sided 3D shape) points, made with the golden ratio
  const g = (1 + Math.sqrt(5)) / 2;
  const points = [
    [-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0],
    [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g],
    [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]
  ];

  // Two points are joined by a line when they are exactly 2 units apart
  const edges = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[i][0] - points[j][0];
      const dy = points[i][1] - points[j][1];
      const dz = points[i][2] - points[j][2];
      if (Math.abs(Math.sqrt(dx * dx + dy * dy + dz * dz) - 2) < 0.01) {
        edges.push([i, j]);
      }
    }
  }

  // Small particles that orbit around the shape
  const particles = [];
  for (let i = 0; i < 70; i++) {
    particles.push({
      angle: Math.random() * Math.PI * 2,
      radius: 2.6 + Math.random() * 0.9,
      height: (Math.random() - 0.5) * 1.6,
      speed: 0.003 + Math.random() * 0.006
    });
  }

  let width = 0;
  let height = 0;
  let mouseX = 0;
  let mouseY = 0;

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

  // Move the shape slightly towards the mouse
  heroBox.addEventListener("mousemove", function (event) {
    const box = heroBox.getBoundingClientRect();
    mouseX = (event.clientX - box.left) / box.width - 0.5;
    mouseY = (event.clientY - box.top) / box.height - 0.5;
  });
  heroBox.addEventListener("mouseleave", function () {
    mouseX = 0;
    mouseY = 0;
  });

  // Rotate a 3D point around the X and Y axes
  function rotate(p, angleX, angleY) {
    const cosY = Math.cos(angleY), sinY = Math.sin(angleY);
    const x1 = p[0] * cosY - p[2] * sinY;
    const z1 = p[0] * sinY + p[2] * cosY;
    const cosX = Math.cos(angleX), sinX = Math.sin(angleX);
    const y2 = p[1] * cosX - z1 * sinX;
    const z2 = p[1] * sinX + z1 * cosX;
    return [x1, y2, z2];
  }

  // Turn a 3D point into a 2D screen point (perspective projection)
  function project(p, scale) {
    const distance = 6;
    const factor = distance / (distance + p[2]);
    return {
      x: width / 2 + p[0] * scale * factor,
      y: height / 2 + p[1] * scale * factor,
      depth: p[2]
    };
  }

  function draw(time) {
    const angleY = time * 0.0004 + mouseX * 1.2;
    const angleX = time * 0.00025 + mouseY * 1.2;
    const scale = Math.min(width, height) * 0.22;

    ctx.clearRect(0, 0, width, height);

    // Soft glow behind the shape
    const glow = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, scale * 2.4);
    glow.addColorStop(0, "rgba(255, 255, 255, 0.12)");
    glow.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    const projected = points.map(function (p) {
      return project(rotate(p, angleX, angleY), scale);
    });

    // Lines of the shape (closer lines are brighter)
    edges.forEach(function (edge) {
      const a = projected[edge[0]];
      const b = projected[edge[1]];
      const depth = (a.depth + b.depth) / 2;
      const alpha = 0.35 + (1 - (depth + g) / (2 * g)) * 0.65;
      const line = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      line.addColorStop(0, "rgba(255, 255, 255," + alpha + ")");
      line.addColorStop(1, "rgba(140, 140, 140," + alpha + ")");
      ctx.strokeStyle = line;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    });

    // Corner points
    projected.forEach(function (p) {
      const size = 3 + (1 - (p.depth + g) / (2 * g)) * 4;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
      ctx.fill();
    });

    // Orbiting particles
    particles.forEach(function (pt) {
      if (!reduceMotion) {
        pt.angle += pt.speed;
      }
      const p3 = rotate(
        [Math.cos(pt.angle) * pt.radius, pt.height, Math.sin(pt.angle) * pt.radius],
        0.5 + mouseY * 0.5,
        mouseX * 0.5
      );
      const p2 = project(p3, scale);
      const alpha = 0.25 + (1 - (p3[2] + 3.5) / 7) * 0.6;
      ctx.fillStyle = "rgba(255, 255, 255," + alpha + ")";
      ctx.beginPath();
      ctx.arc(p2.x, p2.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  if (reduceMotion) {
    draw(4000); // one still frame
  } else {
    function loop(time) {
      draw(time);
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
      status: "Live",
      shortDescription: "A responsive, multi-page portfolio with a 3D animated hero and a validated contact form.",
      description:
        "This is the website you are looking at right now. I have been building it step by step during my " +
        "Codiora House internship. It started as a single HTML page and now has five pages, a mobile menu, " +
        "a validated contact form, a 3D animation and this projects section.",
      features: [
        "Five separate pages with a responsive navbar",
        "Rotating 3D shape made with JavaScript and canvas",
        "Contact form with JavaScript validation",
        "Project cards with a details popup",
        "Works on mobile, tablet and desktop"
      ],
      tech: ["HTML", "CSS", "JavaScript"],
      liveLink: "https://sayyam727.github.io/portfolio/",
      codeLink: "https://github.com/sayyam727/portfolio"
    },
    {
      id: 2,
      title: "Simple Calculator",
      image: "images/calculator.svg",
      category: "javascript",
      status: "Practice project",
      shortDescription: "A calculator that adds, subtracts, multiplies and divides with a clean design.",
      description:
        "A basic calculator web app. Users click the number and operator buttons and see the result " +
        "on the display. It helped me practise JavaScript functions, events and working with numbers.",
      features: [
        "Addition, subtraction, multiplication and division",
        "Clear and decimal point buttons",
        "Large, easy-to-read display",
        "Button grid made with CSS Grid"
      ],
      tech: ["HTML", "CSS", "JavaScript"],
      liveLink: "",
      codeLink: ""
    },
    {
      id: 3,
      title: "To-Do List App",
      image: "images/todo.svg",
      category: "javascript",
      status: "Practice project",
      shortDescription: "A simple task list where users can add, complete and remove daily tasks.",
      description:
        "A small productivity app for daily tasks. Users can type a task, add it to the list, " +
        "tick it when it is done and delete it. It helped me learn how to change the page with the DOM.",
      features: [
        "Add new tasks with one click",
        "Mark tasks as completed",
        "Delete tasks you no longer need",
        "Clean card layout"
      ],
      tech: ["HTML", "CSS", "JavaScript"],
      liveLink: "",
      codeLink: ""
    },
    {
      id: 4,
      title: "First Landing Page",
      image: "images/landing.svg",
      category: "html-css",
      status: "Practice project",
      shortDescription: "My first web page, built only with HTML and CSS to practise layout and colours.",
      description:
        "A simple landing page I made while learning the basics. It has a header, a hero area, " +
        "feature boxes and a footer. I used it to practise Flexbox, spacing and colours.",
      features: [
        "Header, hero, features and footer sections",
        "Layout made with Flexbox",
        "Custom colours and Google Font"
      ],
      tech: ["HTML", "CSS"],
      liveLink: "",
      codeLink: ""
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
      "<h3>" + project.title + "</h3>" +
      "<p>" + project.shortDescription + "</p>" +
      '<div class="tags">' + project.tech.map(function (t) { return "<span>" + t + "</span>"; }).join("") + "</div>" +
      '<button class="btn btn-primary btn-details" data-id="' + project.id + '">View Details</button>' +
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
