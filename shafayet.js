document.addEventListener("DOMContentLoaded", () => {
  // 1. Page Loader Handler
  const loader = document.getElementById("loader");
  if (loader) {
    setTimeout(() => {
      loader.classList.add("hidden");
    }, 500);
  }

  // 2. Theme Toggle (Night / Bright Mode)
  const themeToggle = document.getElementById("themeToggle");
  const body = document.body;
  
  // Load saved preference
  if (localStorage.getItem("theme") === "light") {
    body.classList.add("light-mode");
    body.classList.remove("dark-mode");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      body.classList.toggle("light-mode");
      body.classList.toggle("dark-mode");
      const isLight = body.classList.contains("light-mode");
      localStorage.setItem("theme", isLight ? "light" : "dark");
    });
  }

  // 3. Mobile Navigation Menu Toggle
  const navBurger = document.getElementById("navBurger");
  const navMobile = document.getElementById("navMobile");
  if (navBurger && navMobile) {
    navBurger.addEventListener("click", () => {
      navMobile.classList.toggle("is-open");
      const expanded = navBurger.getAttribute("aria-expanded") === "true";
      navBurger.setAttribute("aria-expanded", !expanded);
    });

    navMobile.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navMobile.classList.remove("is-open");
        navBurger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Scroll Progress Bar & Back to Top
  const scrollBar = document.getElementById("scrollBar");
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.pageYOffset / totalHeight) * 100;
    if (scrollBar) scrollBar.style.width = `${progress}%`;
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 5. Custom Cursor Movement
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorRing = document.querySelector(".cursor-ring");

  if (cursorDot && cursorRing) {
    window.addEventListener("mousemove", (e) => {
      cursorDot.style.top = `${e.clientY}px`;
      cursorDot.style.left = `${e.clientX}px`;
      
      cursorRing.style.top = `${e.clientY}px`;
      cursorRing.style.left = `${e.clientX}px`;
    });

    document.querySelectorAll("a, button, input, textarea").forEach(el => {
      el.addEventListener("mouseenter", () => {
        cursorRing.style.transform = "translate(-50%, -50%) scale(1.5)";
      });
      el.addEventListener("mouseleave", () => {
        cursorRing.style.transform = "translate(-50%, -50%) scale(1)";
      });
    });
  }

  // 6. Dynamic Skills Data Renderer & Filters
  const skillsData = [
    { name: "C / C++", cat: "lang", desc: "Structured programming, systems logic, & OOP fundamentals." },
    { name: "JavaScript", cat: "lang", desc: "DOM manipulation, asynchronous operations, and interactivity." },
    { name: "HTML & CSS", cat: "web", desc: "Responsive architectures, custom properties, and modern layouts." },
    { name: "MySQL", cat: "data", desc: "Database schema planning, querying, and structural management." },
    { name: "Git & GitHub", cat: "tools", desc: "Version control, code collaboration, and repository maintenance." },
    { name: "VS Code", cat: "tools", desc: "Primary development workspace environment." },
    { name: "Team Coordination", cat: "soft", desc: "Class Representative & Club Leadership responsibilities." },
    { name: "Event Management", cat: "soft", desc: "Volunteering and logistics coordination for large university events." }
  ];

  const skillsGrid = document.getElementById("skillsGrid");
  function renderSkills(filter = "all") {
    if (!skillsGrid) return;
    skillsGrid.innerHTML = "";
    const filtered = filter === "all" ? skillsData : skillsData.filter(s => s.cat === filter);
    
    filtered.forEach(skill => {
      const card = document.createElement("div");
      card.className = "skill-card";
      card.innerHTML = `
        <h4>${skill.name}</h4>
        <p>${skill.desc}</p>
      `;
      skillsGrid.appendChild(card);
    });
  }
  renderSkills("all");

  const skillChips = document.querySelectorAll(".skills-filter .chip");
  skillChips.forEach(chip => {
    chip.addEventListener("click", () => {
      skillChips.forEach(c => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      renderSkills(chip.getAttribute("data-filter"));
    });
  });

  // 7. Projects Filter Logic
  const workFilterChips = document.querySelectorAll(".work-filter .chip");
  const projectCards = document.querySelectorAll(".work-grid .project-card");

  workFilterChips.forEach(chip => {
    chip.addEventListener("click", () => {
      workFilterChips.forEach(c => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      
      const filterValue = chip.getAttribute("data-pfilter");
      projectCards.forEach(card => {
        const cat = card.getAttribute("data-cat");
        if (filterValue === "all" || cat === filterValue) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 8. Image & Proof Toggle Handler
  const imgToggleBtns = document.querySelectorAll(".img-toggle-btn");
  imgToggleBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const imgId = btn.getAttribute("data-img");
      const targetImg = document.getElementById(imgId);
      if (targetImg) {
        targetImg.classList.toggle("hidden");
        btn.textContent = targetImg.classList.contains("hidden") ? "Verify / View Image" : "Hide Image";
      }
    });
  });

  // 9. Dynamic Journey/Timeline Renderer
  const timelineData = [
    { date: "2026", title: "6th Semester at DIU", desc: "Deepening software engineering methodologies, database systems architecture, and final coursework execution." },
    { date: "2025 - Present", title: "Class Representative", desc: "Bridging communication between faculty members and 6th-semester peers while coordinating routine academic schedules." },
    { date: "2025", title: "Vice President - Notre Dame Science Club", desc: "Leading scientific events, fostering collaborative problem-solving, and mentoring younger student members." },
    { date: "2025", title: "University Event Volunteer", desc: "Actively contributed to ground operations for Daffodil Family Day, the 13th Convocation, and competitive programming events." }
  ];

  const timelineContainer = document.getElementById("timeline");
  if (timelineContainer) {
    timelineData.forEach(item => {
      const div = document.createElement("div");
      div.className = "timeline-item";
      div.innerHTML = `
        <div class="timeline-date">${item.date}</div>
        <h3 class="timeline-title">${item.title}</h3>
        <p class="timeline-desc">${item.desc}</p>
      `;
      timelineContainer.appendChild(div);
    });
  }

  // 10. Simple Contact Form Validation & Submission Note
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cf-name");
      const email = document.getElementById("cf-email");
      const message = document.getElementById("cf-message");
      let isValid = true;

      [name, email, message].forEach(input => {
        if (!input.value.trim()) {
          input.parentElement.classList.add("error");
          isValid = false;
        } else {
          input.parentElement.classList.remove("error");
        }
      });

      if (isValid) {
        formNote.style.color = "#22c55e";
        formNote.textContent = "Thank you! Your message has been sent successfully.";
        contactForm.reset();
      } else {
        formNote.style.color = "#ef4444";
        formNote.textContent = "Please fill out all required fields correctly.";
      }
    });
  }
});