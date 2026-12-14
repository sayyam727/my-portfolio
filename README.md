# Personal Portfolio Website

**Intern:** Sayyam Ali
**Internship:** Codiora House (Private) Limited – Batch 6
**Domain:** Web Development (Subcategory A – HTML, CSS & JavaScript)
**Level:** Beginner – Task 1

🔗 **Live Website:** https://sayyam727.github.io/my-portfolio/

## About the Project
A multi-page personal portfolio website that introduces me, shows my skills and projects, and lets visitors contact me through a validated contact form. The project is built step by step over the internship weeks.

## Week 5 Updates
- **Website feedback system** (`feedback.html` + `script.js`):
  - feedback form with **name**, **star rating (1–5)** and **comment**
  - JavaScript validation: name (3+ letters), rating must be chosen, comment (10–300 characters) with a live character counter
  - feedback is saved in the browser with **local storage**, so it stays after a page refresh
  - three sample reviews are added on the first visit (marked "Sample")
  - every feedback is shown as a **card** with initials, date, stars and comment
  - **delete** button on every card, with an **Undo** message for 5 seconds
  - rating summary with the average score and a bar for each star level
  - sort cards by newest, highest or lowest rating
  - "Restore sample feedback" button when the list is empty
- **Responsive** – form and summary sit side by side on desktop and stack on mobile; cards show in 3, 2 or 1 columns
- New **Feedback** link added to the menu on every page
- Repository renamed from `portfolio` to **`my-portfolio`**

## Week 4 Updates
- **Projects management section** (`projects.html` + `script.js`):
  - 4 project cards, each with a title, image, short description and technologies used
  - all project data is stored in a JavaScript array of objects and the cards are created with JavaScript
  - "View Details" button on every card opens a popup with the full description, key features, technologies and links
  - "Live Demo" button on every card opens the working project
  - popup closes with the X button, by clicking outside it, or with the Escape key
  - filter buttons (All / HTML & CSS / JavaScript) to show projects by category
- **Working projects** (in the `projects` folder):
  - `calculator.html` – calculator with keyboard support, percent, delete and divide-by-zero message (no `eval()`)
  - `todo.html` – to-do list with add, complete, delete, filters, task counter and local storage
  - `landing.html` – cafe landing page made only with HTML and CSS, with a CSS coffee cup and steam animation
- **New design** – black & white editorial theme: very large split name in the hero (second word in outline), small uppercase text, pill-shaped buttons, a moving grid and twinkling stars
- **3D animation** – a glowing 3D wireframe in the hero, drawn with JavaScript on a canvas: an outer and an inner icosahedron turning in opposite directions, three rings of dots and a shell of particles joined like a constellation. It uses 3D rotation, perspective projection and additive light for the glow
- **Motion** – the name slides up on load, moves with the mouse and splits apart while scrolling; the 3D shape follows the mouse, breathes, and spins fast when you click; cards tilt in 3D, glow, fade in while scrolling and the popup opens with a 3D flip
- **Responsive** – everything stacks nicely on mobile, and animations turn off for users who choose "reduce motion"

## Week 3 Updates
- **Separate pages** – the website is now split into 5 pages: Home, About, Skills, Projects and Contact. Clicking a menu item opens that page, and the current page is highlighted in the navbar.
- **Home page** – hero section plus "Explore My Portfolio" cards that link to every page
- **Working contact form** (`contact.html` + `script.js`):
  - Name, Email and Message are required (marked with *), Subject is optional
  - checks that required fields are filled
  - checks that the email format is valid (e.g. name@gmail.com)
  - live validation when you leave a field, and errors clear while you type
  - cursor moves to the first wrong field
  - message character counter (max 500)
  - "Sending..." state on the button, then a success box with the visitor's name
  - "Send Another Message" button to show the form again
- **Form design** – card layout with required/optional labels, works on desktop and mobile

## Week 2 Updates
- **About Me** – added university and more details, four info boxes
- **Skills** – added skill progress bars with percentages
- **Projects** – three sample projects, with Live Demo and Source Code links on the portfolio project
- **Contact** – new contact form (Name, Email, Subject, Message) next to the contact details
- **JavaScript validation** (`script.js`):
  - all fields are required
  - name must be at least 3 letters (letters and spaces only)
  - email must be in a valid format
  - message must be at least 10 characters
  - red error messages under wrong fields, green border on correct fields
  - success message after a valid submit
- **Responsive design** – the website now works on mobile phones and tablets:
  - hamburger menu on small screens
  - hero section, skills, projects and contact stack in one column
  - adjusted font sizes and spacing for phones
- **CSS improvements** – better spacing, form styling, hover effects and anchor offset for the sticky navbar

## Week 1
- First version with Home, About Me, Skills, Projects and Contact sections
- Styled with CSS (colors, fonts, spacing, Flexbox and Grid)
- Published with GitHub Pages

## Technologies Used
- HTML
- CSS (Flexbox, Grid, custom properties, media queries)
- JavaScript (DOM, events, form validation)
- Google Fonts (Poppins)

## File Structure
```
portfolio/
├── index.html      # Home page
├── about.html      # About Me page
├── skills.html     # Skills page
├── projects.html   # Projects page with details popup
├── feedback.html   # Feedback page with ratings and cards
├── contact.html    # Contact page with form
├── style.css       # Styling and responsive design
├── script.js       # Menu, form validation, 3D animation, projects
├── images/         # Project images
├── projects/       # Calculator, To-Do and Landing page apps
└── README.md       # Project info
```

## How to Run
1. Download or clone this repository.
2. Open `index.html` in any web browser (or use the Live Server extension in VS Code).
