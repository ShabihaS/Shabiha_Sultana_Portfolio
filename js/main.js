document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. HERO IMAGE CURSOR EFFECT
  // ==========================================

  const heroWrapper = document.getElementById('hero-image');

  if (heroWrapper) {

    heroWrapper.addEventListener('mousemove', (e) => {

      const rect = heroWrapper.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 15;
      const rotateY = (centerX - x) / 15;

      heroWrapper.style.transform =
        `perspective(800px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         scale(1.02)`;
    });

    heroWrapper.addEventListener('mouseleave', () => {

      heroWrapper.style.transform =
        'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
    });

  }


  // ==========================================
  // 2. ANIMATED NAME
  // ==========================================

  const nameElement = document.getElementById('animated-name');

  if (nameElement && typeof anime !== 'undefined') {

    const text = nameElement.textContent;

    nameElement.innerHTML = [...text]
      .map((char) => `<span class="hero__char">${char}</span>`)
      .join('');

    const chars = nameElement.querySelectorAll('.hero__char');

    anime.animate(chars, {

      y: [
        {
          to: '-20px',
          ease: 'outExpo',
          duration: 600
        },
        {
          to: 0,
          ease: 'outBounce',
          duration: 800,
          delay: 100
        }
      ],

      rotate: {
        from: '-1turn',
        delay: 0
      },

      delay: anime.stagger(80),

      ease: 'inOutCirc',

      loopDelay: 1200,

      loop: true

    });
  }
  
  // ==========================================
  // 1. MOBILE MENU TOGGLE
  // ==========================================

  const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.navbar__link');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (navMenu) {
      navMenu.classList.remove('open');
    }
  });
});

  // ==========================================
  // 2. ACTIVE NAVIGATION ON SCROLL
  // ==========================================

  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {

    const scrollY = window.pageYOffset;

    sections.forEach((current) => {

      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      const navItem = document.querySelector(
        `.navbar__link[href*="${sectionId}"]`
      );

      if (navItem) {

        if (
          scrollY > sectionTop &&
          scrollY <= sectionTop + sectionHeight
        ) {
          navItem.classList.add('active');
        } else {
          navItem.classList.remove('active');
        }

      }

    });

  });

 // ==========================================
// ABOUT SECTION CURTAIN REVEAL
// ==========================================

const aboutSection = document.querySelector('.about');
const leftCurtain = document.querySelector('.about__curtain--left');
const rightCurtain = document.querySelector('.about__curtain--right');

if (aboutSection && leftCurtain && rightCurtain) {

  const updateAboutCurtain = () => {

    const rect = aboutSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Animation starts when About enters the viewport
    const start = windowHeight;

    // Animation finishes when About reaches 30% from top
    const end = windowHeight * 0.3;

    let progress =
      (start - rect.top) / (start - end);

    progress = Math.max(0, Math.min(1, progress));

    // Left curtain moves left
    leftCurtain.style.transform =
      `translateX(-${progress * 100}%)`;

    // Right curtain moves right
    rightCurtain.style.transform =
      `translateX(${progress * 100}%)`;
  };

  window.addEventListener(
    'scroll',
    updateAboutCurtain,
    { passive: true }
  );

  updateAboutCurtain();
}
    // ==========================================
  // 12. SKILLS SECTION
  // ==========================================

  const skillCategories = {

    frontend: {
      title: 'Frontend Development',
      description:
        'Building responsive, accessible and user-friendly interfaces using modern frontend technologies.',
      icon: 'fa-display',

      strengths: [
        'React',
        'JavaScript',
        'SCSS'
      ],

      skills: [
        {
          name: 'HTML5',
          level: 90,
          experience: 'Strong'
        },
        {
          name: 'CSS3 / SCSS',
          level: 85,
          experience: 'Strong'
        },
        {
          name: 'JavaScript',
          level: 80,
          experience: 'Intermediate'
        },
        {
          name: 'React',
          level: 78,
          experience: 'Intermediate'
        }
      ]
    },

    backend: {
      title: 'Backend Development',
      description:
        'Developing REST APIs and backend services with a focus on clean architecture and reliable data handling.',
      icon: 'fa-server',

      strengths: [
        'Java',
        'Spring Boot',
        'REST API'
      ],

      skills: [
        {
          name: 'Java',
          level: 75,
          experience: 'Intermediate'
        },
        {
          name: 'Spring Boot',
          level: 72,
          experience: 'Intermediate'
        },
        {
          name: 'REST APIs',
          level: 80,
          experience: 'Strong'
        },
        {
          name: 'C# / .NET',
          level: 65,
          experience: 'Developing'
        }
      ]
    },

    database: {
      title: 'Database',
      description:
        'Working with relational databases to store, manage and retrieve application data efficiently.',

      icon: 'fa-database',

      strengths: [
        'SQL',
        'SQL Server'
      ],

      skills: [
        {
          name: 'SQL',
          level: 78,
          experience: 'Intermediate'
        },
        {
          name: 'SQL Server',
          level: 75,
          experience: 'Intermediate'
        },
        {
          name: 'Entity Framework',
          level: 65,
          experience: 'Developing'
        }
      ]
    },

    tools: {
      title: 'Development Tools',
      description:
        'Using modern development tools and workflows to build, test and manage software projects.',

      icon: 'fa-screwdriver-wrench',

      strengths: [
        'Git',
        'GitHub',
        'Postman'
      ],

      skills: [
        {
          name: 'Git / GitHub',
          level: 85,
          experience: 'Strong'
        },
        {
          name: 'Postman',
          level: 80,
          experience: 'Strong'
        },
        {
          name: 'VS Code',
          level: 90,
          experience: 'Strong'
        },
        {
          name: 'Azure DevOps',
          level: 65,
          experience: 'Developing'
        }
      ]
    }

  };


  const categoryButtons =
    document.querySelectorAll('.skills__category');

  const categoryTitle =
    document.getElementById('skills-category-title');

  const categoryDescription =
    document.getElementById('skills-category-description');

  const strengthList =
    document.getElementById('skills-strength-list');

  const skillsList =
    document.getElementById('skills-list');

  const overviewIcon =
    document.querySelector('.skills__overview-icon i');


  function renderSkills(categoryName) {

    const category = skillCategories[categoryName];

    if (!category) return;


    // Category title
    categoryTitle.textContent = category.title;


    // Description
    categoryDescription.textContent =
      category.description;


    // Icon
    overviewIcon.className =
      `fa-solid ${category.icon}`;


    // Strengths
    strengthList.innerHTML = '';

    category.strengths.forEach((strength) => {

      const span = document.createElement('span');

      span.textContent = `★ ${strength}`;

      strengthList.appendChild(span);

    });


    // Skills
    skillsList.innerHTML = '';

    category.skills.forEach((skill) => {

      const card = document.createElement('div');

      card.classList.add('skills__card');

      card.innerHTML = `
        <div class="skills__card-top">

          <div class="skills__card-name">

            <strong>${skill.name}</strong>

            ${
              category.strengths.includes(skill.name)
                ? '<span class="skills__core">Core</span>'
                : ''
            }

          </div>

          <span class="skills__experience">
            ${skill.experience}
          </span>

        </div>

        <div class="skills__progress">

          <div
            class="skills__progress-bar"
            style="width: 0%"
            data-level="${skill.level}"
          ></div>

        </div>

        <div class="skills__progress-info">

          <span>Proficiency</span>

          <span>${skill.level}%</span>

        </div>
      `;

      skillsList.appendChild(card);

    });


    // Animate progress bars
    setTimeout(() => {

      const progressBars =
        document.querySelectorAll(
          '.skills__progress-bar'
        );

      progressBars.forEach((bar) => {

        bar.style.width =
          `${bar.dataset.level}%`;

      });

    }, 100);

  }


  // Category button click
  categoryButtons.forEach((button) => {

    button.addEventListener('click', () => {

      categoryButtons.forEach((btn) => {
        btn.classList.remove('active');
      });

      button.classList.add('active');

      const category =
        button.dataset.category;

      renderSkills(category);

    });

  });


  // Load Frontend initially
  if (skillsList) {
    renderSkills('frontend');
  }


  // ==========================================
  // 3. CONTACT FORM
  // ==========================================

  // const contactForm = document.getElementById('contact-form');

  // if (contactForm) {

  //   contactForm.addEventListener('submit', (e) => {

  //     e.preventDefault();

  //     alert('Thank you, Shabiha has received your message!');

  //     contactForm.reset();

  //   });

  // }


 
// ==========================================
// 4. PROJECT DATA
// ==========================================

const projects = {

  'google-books': {

    title: 'Google Books Search',

    category: 'Frontend',

    image: 'assets/images/google-books.jpg',

    description:
      'A responsive book search application built with React and the Google Books API. Users can search for books, view detailed information and interact with a clean responsive interface.',

    technologies: [
      'React',
      'JavaScript',
      'SCSS',
      'Google Books API',
      'Vitest',
      'React Testing Library'
    ],

    caseStudy:
      'This project was built to practise working with external APIs, reusable React components, state management and asynchronous data fetching. I also implemented loading and error states and tested the application using Vitest and React Testing Library.',

    github:
      'https://github.com/ShabihaS/google-books-search',

    live:
      '#'

  },


  'employee-creator': {

    title: 'Employee Creator',

    category: 'Full Stack',

    image: 'assets/images/employee-creator.jpg',

    description:
      'A full-stack employee management application that allows users to create, view, update and delete employee records through a React frontend and Spring Boot REST API.',

    technologies: [
      'React',
      'TypeScript',
      'Spring Boot',
      'Java',
      'REST API',
      'SQL'
    ],

    caseStudy:
      'Employee Creator is a full-stack application developed to manage employee information. The application includes employee creation, employee listing, updating and deletion. The frontend is built with React and communicates with a Spring Boot REST API. The project also includes form validation, employee status management, contract type selection, working hours and Australian mobile number validation.',

    github:
      'https://github.com/ShabihaS/employee-creator',

    live:
      '#'

  },


  'todo': {

    title: 'Todo Management App',

    category: 'Full Stack',

    image: 'assets/images/todo-app.jpg',

    description:
      'A full-stack todo application that allows users to manage tasks and organise them using categories.',

    technologies: [
      'React',
      'Java',
      'Spring Boot',
      'REST API',
      'SQL',
      'SCSS'
    ],

    caseStudy:
      'This project helped me practise building REST APIs with Spring Boot and connecting a frontend application to backend services. The application includes category filtering and persistent database storage.',

    github:
      'https://github.com/ShabihaS',

    live:
      '#'

  },


  'movie-crud': {

    title: 'Movie CRUD App',

    category: 'Full Stack',

    image: 'assets/images/Movie-Crud-App.png',

    description:
      'A full-stack movie management application built with React and ASP.NET Core Web API, allowing users to create, view, update and delete movie records.',

    technologies: [
      'React',
      'JavaScript',
      'C#',
      'ASP.NET Core',
      '.NET 8',
      'Entity Framework Core',
      'SQL Server',
      'Bootstrap',
      'Swagger'
    ],

    caseStudy:
      'This project is a full-stack movie management application developed with React and ASP.NET Core Web API. The application uses Entity Framework Core and SQL Server for data persistence and includes CRUD functionality for movie records. It also supports movie poster uploads, static image handling, pagination and communication between the React frontend and REST API.',

    github:
      'https://github.com/ShabihaS/movie-crud-app',

    live:
      '#'

  },


  'morse-code-translator': {

    title: 'Morse Code Translator',

    category: 'Frontend',

    image: 'assets/images/morse-code-translator.png',

    description:
      'An interactive Morse Code Translator built with JavaScript that supports real-time text ↔ Morse conversion with automatic input detection, validation and a responsive interface.',

    technologies: [
      'JavaScript',
      'HTML5',
      'SCSS',
      'Jest'
    ],

    caseStudy:
      'This project was built to practise JavaScript logic, DOM manipulation, ES Modules and unit testing. The application can translate English text to Morse code and Morse code back to English, with automatic input detection, validation and handling for invalid or empty input. The interface is responsive and uses a BEM-based SCSS structure.',

    github:
      'https://github.com/ShabihaS/morse-code-translator',

    live:
      '#'

  },

  'codixa': {
    title: 'Codixa – Business Website',
    category: 'Business Website',
    image: 'assets/images/codixa-website.jpg',

    description:
      'A business website developed and deployed for Codixa using React, JavaScript, HTML5 and CSS3.',

    technologies: [
      'React',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Google AI Studio'
    ],

    caseStudy:
      'Used Google AI Studio to assist with initial code generation, then reviewed, refined and customised the website. Worked on the frontend, responsive layouts, styling and website deployment.',

    github: null,
    live: 'https://codixa.com.au/'
  },

  'miah-homes': {
    title: 'Miah Homes – Construction Website',
    category: 'Business Website',
    image: 'assets/images/miah-homes-website.jpg',

    description:
      'A business website developed and deployed for Miah Homes, a residential construction business.',

    technologies: [
      'React',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Google AI Studio'
    ],

    caseStudy:
      'Used Google AI Studio to assist with initial code generation, followed by reviewing, refining and customising the website to suit the business requirements. Worked on the frontend presentation and deployment.',

    github: null,
    live: 'https://miahhomes.com.au/'
  },

  'syfan-excavators': {
    title: 'Syfan Excavators – Business Website',
    category: 'Business Website',
    image: 'assets/images/syfan-website.jpg',

    description:
      'A business website developed and deployed for Syfan Excavators, an excavation and construction business.',

    technologies: [
      'React',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Google AI Studio'
    ],

    caseStudy:
      'Used Google AI Studio to assist with initial code generation, then reviewed, refined and customised the website. Worked on the frontend presentation and deployment.',

    github: null,
    live: 'https://syfan.com.au/'
  }


};



  // ==========================================
  // 5. MODAL ELEMENTS
  // ==========================================

  const modal = document.getElementById('project-modal');
  const modalOverlay = document.querySelector('.project-modal__overlay');
  const modalClose = document.getElementById('project-modal-close');

  const modalImage = document.getElementById('project-modal-image');
  const modalCategory = document.getElementById('project-modal-category');
  const modalTitle = document.getElementById('project-modal-title');
  const modalDescription = document.getElementById('project-modal-description');
  const modalTags = document.getElementById('project-modal-tags');
  const modalCaseStudy = document.getElementById('project-modal-case-study');

  const modalGithub = document.getElementById('project-modal-github');
  const modalLive = document.getElementById('project-modal-live');


  // ==========================================
  // 6. OPEN PROJECT MODAL
  // ==========================================

  const openProjectModal = (projectId) => {

    const project = projects[projectId];

    if (!project || !modal) {
      return;
    }


    // Image
    modalImage.src = project.image;
    modalImage.alt = project.title;


    // Category
    modalCategory.textContent = project.category;


    // Title
    modalTitle.textContent = project.title;


    // Description
    modalDescription.textContent = project.description;


    // Technologies
    modalTags.innerHTML = '';

    project.technologies.forEach((technology) => {

      const tag = document.createElement('span');

      tag.classList.add('project-modal__tag');

      tag.textContent = technology;

      modalTags.appendChild(tag);

    });


    // Case Study
    modalCaseStudy.textContent = project.caseStudy;


    // GitHub
    if (project.github) {
  modalGithub.href = project.github;
  modalGithub.style.display = 'inline-flex';
} else {
  modalGithub.style.display = 'none';
}


    // Live Demo
    modalLive.href = project.live;


    // Open modal
    modal.classList.add('open');

    modal.setAttribute('aria-hidden', 'false');

    document.body.classList.add('modal-open');

  };


  // ==========================================
  // 7. CLOSE PROJECT MODAL
  // ==========================================

  const closeProjectModal = () => {

    if (!modal) {
      return;
    }

    modal.classList.remove('open');

    modal.setAttribute('aria-hidden', 'true');

    document.body.classList.remove('modal-open');

  };


  // ==========================================
  // 8. DETAILS BUTTONS
  // ==========================================

  const detailButtons = document.querySelectorAll(
    '.card__overlay-btn[data-project]'
  );

  detailButtons.forEach((button) => {

    button.addEventListener('click', () => {

      const projectId = button.dataset.project;

      openProjectModal(projectId);

    });

  });


  // ==========================================
  // 9. CASE STUDY BUTTONS
  // ==========================================

  const caseStudyButtons = document.querySelectorAll(
    '.card__case-study[data-project]'
  );

  caseStudyButtons.forEach((button) => {

    button.addEventListener('click', () => {

      const projectId = button.dataset.project;

      openProjectModal(projectId);

    });

  });


  // ==========================================
  // 10. CLOSE MODAL
  // ==========================================

  if (modalClose) {

    modalClose.addEventListener(
      'click',
      closeProjectModal
    );

  }


  if (modalOverlay) {

    modalOverlay.addEventListener(
      'click',
      closeProjectModal
    );

  }


  // ==========================================
  // 11. ESC KEY CLOSE
  // ==========================================

  document.addEventListener('keydown', (event) => {

    if (
      event.key === 'Escape' &&
      modal?.classList.contains('open')
    ) {

      closeProjectModal();

    }

  });
  });