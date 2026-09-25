# Shabiha — Developer Portfolio

My personal developer portfolio website showcasing my projects, technical skills, education, and experience as a Junior Software Developer.

## About the Project

This portfolio was built to present my software development journey and demonstrate my frontend development skills through a responsive, interactive website.

The website includes:

* Hero section with introduction
* About section
* Skills & Education section
* Project showcase
* Contact form
* Responsive navigation
* Responsive design for desktop, tablet, and mobile
* Interactive animations and effects

## Technologies Used

* HTML5
* CSS3
* SCSS
* JavaScript
* Font Awesome
* Formspree

## How I Built It

The portfolio was built from scratch using **HTML, SCSS, and JavaScript**.

### HTML

HTML is used to create the structure of the website, including the navigation, hero, about, skills, projects, and contact sections.

### SCSS

The styling is written in SCSS and organised using a modular structure.

The project uses:

* Variables for colours, fonts, breakpoints, and reusable values
* Mixins for responsive breakpoints
* BEM naming conventions
* Component-based SCSS files
* Mobile-first responsive design

The SCSS files are compiled into CSS using Sass.

### JavaScript

JavaScript is used to add interactivity to the website, including:

* Mobile navigation menu
* Active navigation links
* Hero image mouse interaction
* Animated name effect
* About section curtain animation
* Project data and interactions
* Project modal functionality

### Contact Form

The contact form uses **Formspree** to handle form submissions without requiring a custom backend.

## Project Structure

```text
Portfolio/
│
├── assets/
│   └── images/
│
├── css/
│   └── main.css
│
├── js/
│   └── main.js
│
├── scss/
│   ├── abstracts/
│   │   ├── variables.scss
│   │   └── mixins.scss
│   │
│   ├── base/
│   ├── components/
│   ├── layout/
│   ├── pages/
│   └── main.scss
│
├── index.html
└── README.md
```

## Running the Project Locally

Clone the repository:

```bash
git clone https://github.com/ShabihaS/shabiha-portfolio.git
```

Navigate to the project:

```bash
cd shabiha-portfolio
```

If you want to modify the SCSS, make sure Sass is installed and run:

```bash
sass --watch scss/main.scss:css/main.css
```

Then open `index.html` in your browser.

## Responsive Design

The portfolio is designed to work across:

* Desktop
* Tablet
* Mobile

Responsive breakpoints are managed through reusable SCSS mixins.

## Learning & Development

This project has been developed as part of my transition into software development and my ongoing learning journey with _nology.

I continue to improve the portfolio as I learn new technologies and frontend development practices.

## Author

**Shabiha**

Junior Software Developer
Sydney, Australia

GitHub: [ShabihaS](https://github.com/ShabihaS)
