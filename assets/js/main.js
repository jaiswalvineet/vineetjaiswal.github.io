(() => {
  const loadComponent = async (target, file) => {
    const container = document.querySelector(target);
    if (!container) return;
    const response = await fetch(file);
    if (!response.ok) throw new Error(`Could not load ${file}`);
    container.innerHTML = await response.text();
  };

  const setupNavigation = () => {
    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");
    if (!menuButton || !nav) return;

    const currentPath = window.location.pathname.replace(/index\.html$/, "");
    nav.querySelectorAll("a[data-page]").forEach(link => {
      const href = new URL(link.href).pathname;
      const active = href === currentPath || (href !== "/" && href === currentPath.replace(/\/$/, "") + "/");
      if (active) link.setAttribute("aria-current", "page");
    });

    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  };

  const setupPage = () => {
    setupNavigation();
    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    const revealItems = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealItems.forEach(item => observer.observe(item));
    } else {
      revealItems.forEach(item => item.classList.add("is-visible"));
    }

    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    if (form && status) {
      form.addEventListener("submit", async event => {
        event.preventDefault();
        const accessKey = form.querySelector('[name="access_key"]').value.trim();
        if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
          status.textContent = "The contact form is not activated yet. Please email connect@vineetjaiswal.com directly.";
          status.classList.add("error");
          return;
        }

        const button = form.querySelector('button[type="submit"]');
        const originalText = button.innerHTML;
        button.disabled = true;
        button.textContent = "Sending…";
        status.textContent = "Sending your message…";
        status.classList.remove("error", "success");
        try {
          const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: new FormData(form) });
          const result = await response.json();
          if (response.ok && result.success) {
            form.reset();
            status.textContent = "Thank you. Your message has been sent successfully.";
            status.classList.add("success");
          } else {
            throw new Error(result.message || "Submission failed");
          }
        } catch (error) {
          status.textContent = "Sorry, your message could not be sent. Please email connect@vineetjaiswal.com directly.";
          status.classList.add("error");
        } finally {
          button.disabled = false;
          button.innerHTML = originalText;
        }
      });
    }
  };

  Promise.all([
    loadComponent("#site-header", "/components/header.html"),
    loadComponent("#site-footer", "/components/footer.html")
  ]).then(setupPage).catch(error => console.error("Site components failed to load:", error));
})();
