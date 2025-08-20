// Aguarda o carregamento completo da página
document.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader")
  const header = document.getElementById("header")
  const navToggle = document.getElementById("navToggle")
  const navMenu = document.getElementById("navMenu")
  const backToTop = document.getElementById("backToTop")
  const contactForm = document.getElementById("contactForm")
  const typewriter = document.getElementById("typewriter")
  const navLinks = document.querySelectorAll(".nav-link")
  const statNumbers = document.querySelectorAll(".stat-number")
  const filterButtons = document.querySelectorAll(".filter-btn")
  const portfolioItems = document.querySelectorAll(".portfolio-item")

  // Preloader
  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader.classList.add("hidden")
    }, 1000)
  })

  // Mobile Navigation Toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active")
      navToggle.classList.toggle("active")

      const spans = navToggle.querySelectorAll("span")
      if (navMenu.classList.contains("active")) {
        spans[0].style.transform = "rotate(45deg) translate(5px, 5px)"
        spans[1].style.opacity = "0"
        spans[2].style.transform = "rotate(-45deg) translate(7px, -6px)"
      } else {
        spans[0].style.transform = "none"
        spans[1].style.opacity = "1"
        spans[2].style.transform = "none"
      }
    })

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active")
        navToggle.classList.remove("active")
        const spans = navToggle.querySelectorAll("span")
        spans[0].style.transform = "none"
        spans[1].style.opacity = "1"
        spans[2].style.transform = "none"
      })
    })
  }

  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop

    
    if (scrollTop > 100) {
      header.classList.add("scrolled")
    } else {
      header.classList.remove("scrolled")
    }

    if (scrollTop > 300) {
      backToTop.classList.add("visible")
    } else {
      backToTop.classList.remove("visible")
    }

    
  })

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    })
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href")

      if (href && href.startsWith("#")) {
        e.preventDefault()
        const targetSection = document.querySelector(href)

        if (targetSection) {
          const offsetTop = targetSection.offsetTop - 80

          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          })
        }
      }
    })
  })

  if (typewriter) {
    const words = ["soluções digitais", "sites incríveis", "apps inovadores", "experiências únicas"]
    let wordIndex = 0
    let charIndex = 0
    let isDeleting = false

    function typeEffect() {
      const currentWord = words[wordIndex]

      if (isDeleting) {
        typewriter.textContent = currentWord.substring(0, charIndex - 1)
        charIndex--
      } else {
        typewriter.textContent = currentWord.substring(0, charIndex + 1)
        charIndex++
      }

      let typeSpeed = isDeleting ? 50 : 100

      if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000
        isDeleting = true
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false
        wordIndex = (wordIndex + 1) % words.length
        typeSpeed = 500
      }

      setTimeout(typeEffect, typeSpeed)
    }

    typeEffect()
  }

  function animateCounter(element, target, duration = 2000) {
    let start = 0
    const increment = target / (duration / 16)

    function updateCounter() {
      start += increment
      if (start < target) {
        element.textContent = Math.floor(start)
        requestAnimationFrame(updateCounter)
      } else {
        element.textContent = target
      }
    }

    updateCounter()
  }

  const observerOptions = {
    threshold: 0.3,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains("hero-stats")) {
          statNumbers.forEach((stat) => {
            const target = Number.parseInt(stat.getAttribute("data-target"))
            animateCounter(stat, target)
          })
        }

        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  const animatedElements = document.querySelectorAll(
    ".service-card, .portfolio-item, .testimonial-content, .hero-stats",
  )
  animatedElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      filterButtons.forEach((btn) => btn.classList.remove("active"))
      this.classList.add("active")

      const filter = this.getAttribute("data-filter")

      portfolioItems.forEach((item) => {
        const category = item.getAttribute("data-category")

        if (filter === "all" || category.includes(filter)) {
          item.style.display = "block"
          setTimeout(() => {
            item.style.opacity = "1"
            item.style.transform = "scale(1)"
          }, 100)
        } else {
          item.style.opacity = "0"
          item.style.transform = "scale(0.8)"
          setTimeout(() => {
            item.style.display = "none"
          }, 300)
        }
      })
    })
  })

  
  let currentTestimonial = 0
  const testimonials = document.querySelectorAll(".testimonial-item")
  const dots = document.querySelectorAll(".dot")

  function showTestimonial(index) {
    testimonials.forEach((testimonial) => testimonial.classList.remove("active"))
    dots.forEach((dot) => dot.classList.remove("active"))

    testimonials[index].classList.add("active")
    dots[index].classList.add("active")
  }

  function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length
    showTestimonial(currentTestimonial)
  }

  setInterval(nextTestimonial, 5000)

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault()

      const submitBtn = this.querySelector('button[type="submit"]')
      const originalText = submitBtn.innerHTML

      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...'
      submitBtn.disabled = true

      setTimeout(() => {
        alert("Mensagem enviada com sucesso! Entraremos em contato em breve.")
        contactForm.reset()
        submitBtn.innerHTML = originalText
        submitBtn.disabled = false
      }, 2000)
    })
  }

  function createParticles() {
    const particles = document.getElementById("particles")
    if (!particles) return

    for (let i = 0; i < 50; i++) {
      const particle = document.createElement("div")
      particle.style.position = "absolute"
      particle.style.width = "2px"
      particle.style.height = "2px"
      particle.style.background = "rgba(255, 255, 255, 0.5)"
      particle.style.borderRadius = "50%"
      particle.style.left = Math.random() * 100 + "%"
      particle.style.top = Math.random() * 100 + "%"
      particle.style.animation = `float ${3 + Math.random() * 4}s ease-in-out infinite`
      particle.style.animationDelay = Math.random() * 2 + "s"
      particles.appendChild(particle)
    }
  }

  const style = document.createElement("style")
  style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 1; }
            50% { transform: translateY(-20px) rotate(180deg); opacity: 0.5; }
        }
        
        .nav-link.active {
            color: var(--primary-color) !important;
        }
    `
  document.head.appendChild(style)

  createParticles()

  function updateActiveNavLink() {
    const sections = document.querySelectorAll("section[id]")
    const scrollPos = window.pageYOffset + 100

    sections.forEach((section) => {
      const sectionTop = section.offsetTop
      const sectionHeight = section.offsetHeight
      const sectionId = section.getAttribute("id")

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active")
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active")
          }
        })
      }
    })
  }

  window.addEventListener("scroll", updateActiveNavLink)

  console.log("🚀 Landing Page TechSolutions carregada com sucesso!")
})

function changeTestimonial(direction) {
  const testimonials = document.querySelectorAll(".testimonial-item")
  const dots = document.querySelectorAll(".dot")
  let current = 0

  testimonials.forEach((testimonial, index) => {
    if (testimonial.classList.contains("active")) {
      current = index
    }
  })

  current += direction
  if (current >= testimonials.length) current = 0
  if (current < 0) current = testimonials.length - 1

  testimonials.forEach((testimonial) => testimonial.classList.remove("active"))
  dots.forEach((dot) => dot.classList.remove("active"))

  testimonials[current].classList.add("active")
  dots[current].classList.add("active")
}

function currentTestimonial(index) {
  const testimonials = document.querySelectorAll(".testimonial-item")
  const dots = document.querySelectorAll(".dot")

  testimonials.forEach((testimonial) => testimonial.classList.remove("active"))
  dots.forEach((dot) => dot.classList.remove("active"))

  testimonials[index - 1].classList.add("active")
  dots[index - 1].classList.add("active")
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId)
  if (section) {
    const offsetTop = section.offsetTop - 80
    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    })
  }
}

function isMobile() {
  return window.innerWidth <= 768
}

if (isMobile()) {
  const style = document.createElement("style")
  style.textContent = `
        @media (hover: none) {
            .service-card:hover,
            .portfolio-item:hover {
                transform: none !important;
            }
        }
    `
  document.head.appendChild(style)
}
