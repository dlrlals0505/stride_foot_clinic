/*
 * Injects content from data/content.json into the page, and wires up
 * small interactive behaviours (mobile nav, accordion, active link).
 *
 * All clinic-specific text lives in data/content.json — this file should
 * not need to change when you update the clinic's name, address, hours,
 * services, etc.
 */
(function () {
  "use strict";

  const DATA_URL = "data/content.json";

  /* ------------------------------------------------------------------
   * Minimal inline icon set (no external icon library / CDN required)
   * ------------------------------------------------------------------ */
  const STROKE_PATHS = {
    "shield-check": '<path d="M12 3l7 3v6c0 4.6-3 8.4-7 9-4-.6-7-4.4-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
    "credit-card": '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/><path d="M7 15h4"/>',
    "calendar-check": '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M8.5 14l2 2 4-4"/>',
    "wheelchair": '<circle cx="12" cy="4.5" r="1.6"/><path d="M11 8v4l3 3 3 1"/><path d="M8 11h6"/><circle cx="9" cy="17" r="4"/>',
    "check-circle": '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12l2.3 2.3L15.5 9.5"/>',
    "droplet": '<path d="M12 3c3.5 4.5 6 8 6 11a6 6 0 1 1-12 0c0-3 2.5-6.5 6-11z"/>',
    "insole": '<path d="M4 16c0-3 2-4 2-7 0-2 1-4 3-4 1.5 0 2 1 3.5 1 2 0 3.5-1.5 5.5-1 2 .5 3 3 3 6 0 3-1 6-4 6H7c-2 0-3-1-3-1z"/>',
    "scalpel": '<path d="M4 20l7-7"/><path d="M11 13l6-6a2 2 0 0 0 0-2.8l-.2-.2a2 2 0 0 0-2.8 0l-6 6"/>',
    "shoe": '<path d="M9 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/><path d="M8 10c-1.5 1-1.5 3-1 5s1 4-.5 5"/><path d="M17 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/><path d="M16 9c-1.5 1-1.5 3-1 5s1 4 2.5 5"/>',
    "clock": '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    "phone": '<path d="M6 3h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 6.2 2 2 0 0 1 6 3z"/>',
    "mail": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6 8.5-6"/>',
    "map-pin": '<path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    "chevron-down": '<path d="M6 9l6 6 6-6"/>',
    "instagram": '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1"/>',
    "footprint": '<path d="M8 17c-1.5 0-2.5-1.3-2.5-3 0-2 1.5-3 1.5-5S6 6 6 6c1.7 0 3 1.6 3 3.5 0 1.3-.6 2-.6 3.2 0 1.1.8 1.8 1.9 1.8.9 0 1.5-.6 1.5-1.6 0-1-.7-1.6-.7-2.8 0-1.9 1.4-3.4 3.1-3.4 0 0-1.2 1.2-1.2 3 0 1.6 1.3 2.6 1.3 4.4 0 1.7-1.3 2.9-3 2.9-1 0-1.7-.4-2.3-1-.5.7-1.3 1-2 1z"/>'
  };

  const FILL_PATHS = {
    "sparkle": '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/>',
    "facebook": '<path d="M14 8.5h2.5V5H14c-2 0-3.5 1.5-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.3l.4-3.5H14V9c0-.4.2-.5.5-.5z"/>'
  };

  function icon(name, extraClass) {
    const cls = "icon" + (extraClass ? " " + extraClass : "");
    if (STROKE_PATHS[name]) {
      return (
        '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        STROKE_PATHS[name] + "</svg>"
      );
    }
    if (FILL_PATHS[name]) {
      return (
        '<svg class="' + cls + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        FILL_PATHS[name] + "</svg>"
      );
    }
    return "";
  }

  function el(tag, attrs, html) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        node.setAttribute(key, attrs[key]);
      });
    }
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function setText(id, value) {
    const node = document.getElementById(id);
    if (node && value !== undefined && value !== null) node.textContent = value;
  }

  function telHref(phoneHref) {
    return "tel:" + phoneHref;
  }

  function mapsDirectionsUrl(query) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
  }

  /* ------------------------------------------------------------------
   * Render functions — one per section
   * ------------------------------------------------------------------ */
  function renderMeta(data) {
    document.title = data.site.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", data.site.description);
    const theme = document.querySelector('meta[name="theme-color"]');
    if (theme && data.site.themeColor) theme.setAttribute("content", data.site.themeColor);
  }

  function renderHeader(data) {
    const initials = data.clinic.logoInitials || data.clinic.name.slice(0, 2).toUpperCase();
    setText("logo-initials", initials);
    setText("clinic-name-nav", data.clinic.name);
    setText("footer-logo-initials", initials);
    setText("footer-clinic-name", data.clinic.name);

    const navList = document.getElementById("nav-list");
    navList.innerHTML = "";
    data.nav.forEach(function (item) {
      const li = document.createElement("li");
      const a = el("a", { href: item.href }, item.label);
      li.appendChild(a);
      navList.appendChild(li);
    });

    const footerNav = document.getElementById("footer-nav");
    footerNav.innerHTML = "";
    data.nav.forEach(function (item) {
      const li = document.createElement("li");
      const a = el("a", { href: item.href }, item.label);
      li.appendChild(a);
      footerNav.appendChild(li);
    });

    const headerCta = document.getElementById("header-cta");
    headerCta.href = telHref(data.clinic.phoneHref);
    headerCta.textContent = "Call " + data.clinic.phoneDisplay;
  }

  function renderHero(data) {
    const hero = data.hero;
    setText("hero-eyebrow", hero.eyebrow);
    setText("hero-heading", hero.heading);
    setText("hero-subheading", hero.subheading);

    const primary = document.getElementById("hero-primary-cta");
    primary.textContent = hero.primaryCta.label;
    primary.href = hero.primaryCta.hrefType === "phone" ? telHref(data.clinic.phoneHref) : (hero.primaryCta.href || "#contact");

    const secondary = document.getElementById("hero-secondary-cta");
    secondary.textContent = hero.secondaryCta.label;
    secondary.href = hero.secondaryCta.href || "#services";

    const highlights = document.getElementById("hero-highlights");
    highlights.innerHTML = "";
    hero.highlights.forEach(function (item) {
      const li = el("li", { class: "hero-highlight" }, icon(item.icon) + "<span>" + item.text + "</span>");
      highlights.appendChild(li);
    });
  }

  function renderAbout(data) {
    const about = data.about;
    setText("about-kicker", about.kicker);
    setText("about-heading", about.heading);
    setText("about-practitioner", about.practitionerName + " — " + about.practitionerTitle);

    const bio = document.getElementById("about-bio");
    bio.innerHTML = "";
    about.bio.forEach(function (paragraph) {
      bio.appendChild(el("p", null, paragraph));
    });

    const credentials = document.getElementById("about-credentials");
    credentials.innerHTML = "";
    about.credentials.forEach(function (item) {
      credentials.appendChild(el("li", null, icon("check-circle") + "<span>" + item + "</span>"));
    });

    const stats = document.getElementById("about-stats");
    stats.innerHTML = "";
    about.stats.forEach(function (stat) {
      stats.appendChild(
        el("div", { class: "stat-card" }, '<span class="stat-value">' + stat.value + '</span><span class="stat-label">' + stat.label + "</span>")
      );
    });
  }

  function renderServices(data) {
    const services = data.services;
    setText("services-kicker", services.kicker);
    setText("services-heading", services.heading);
    setText("services-intro", services.intro);

    const grid = document.getElementById("services-grid");
    grid.innerHTML = "";
    services.items.forEach(function (item) {
      const card = el(
        "div",
        { class: "service-card" },
        '<div class="service-icon">' + icon(item.icon) + "</div>" +
          "<h3>" + item.title + "</h3>" +
          "<p>" + item.description + "</p>"
      );
      grid.appendChild(card);
    });
  }

  function renderWhyChooseUs(data) {
    setText("why-heading", data.whyChooseUs.heading);
    const grid = document.getElementById("why-choose-grid");
    grid.innerHTML = "";
    data.whyChooseUs.items.forEach(function (item) {
      const card = el(
        "div",
        { class: "why-card" },
        '<div class="why-icon">' + icon(item.icon) + "</div>" +
          "<h3>" + item.title + "</h3>" +
          "<p>" + item.description + "</p>"
      );
      grid.appendChild(card);
    });
  }

  function renderFootCareInfo(data) {
    const info = data.footCareInfo;
    setText("foot-care-kicker", info.kicker);
    setText("foot-care-heading", info.heading);
    setText("foot-care-intro", info.intro);

    const list = document.getElementById("foot-care-list");
    list.innerHTML = "";
    info.items.forEach(function (item, index) {
      const panelId = "foot-care-panel-" + index;
      const buttonId = "foot-care-trigger-" + index;
      const wrapper = el("div", { class: "accordion-item" });
      wrapper.innerHTML =
        '<h3 style="margin:0;">' +
        '<button class="accordion-trigger" id="' + buttonId + '" aria-expanded="false" aria-controls="' + panelId + '">' +
        '<span class="accordion-title"><h3>' + item.title + "</h3><span>" + item.summary + "</span></span>" +
        icon("chevron-down", "accordion-chevron") +
        "</button></h3>" +
        '<div class="accordion-panel" id="' + panelId + '" role="region" aria-labelledby="' + buttonId + '">' +
        '<div class="accordion-panel-inner"><p style="margin:0;">' + item.details + "</p></div>" +
        "</div>";
      list.appendChild(wrapper);
    });

    list.addEventListener("click", function (event) {
      const trigger = event.target.closest(".accordion-trigger");
      if (!trigger) return;
      const item = trigger.closest(".accordion-item");
      const panel = item.querySelector(".accordion-panel");
      const isOpen = item.classList.contains("open");

      list.querySelectorAll(".accordion-item.open").forEach(function (openItem) {
        if (openItem !== item) {
          openItem.classList.remove("open");
          openItem.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false");
          openItem.querySelector(".accordion-panel").style.maxHeight = null;
        }
      });

      if (isOpen) {
        item.classList.remove("open");
        trigger.setAttribute("aria-expanded", "false");
        panel.style.maxHeight = null;
      } else {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  }

  function renderLocation(data) {
    const clinic = data.clinic;
    const location = data.location;
    setText("location-kicker", location.kicker);
    setText("location-heading", location.heading);
    setText("parking-note", location.parkingNote);
    setText("transit-note", location.transitNote);

    const address = document.getElementById("address-block");
    address.innerHTML = clinic.address.line1 + "<br>" + clinic.address.line2;

    const directions = document.getElementById("directions-link");
    directions.href = mapsDirectionsUrl(clinic.address.mapQuery);

    const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
    const tbody = document.querySelector("#hours-table tbody");
    tbody.innerHTML = "";
    clinic.hours.forEach(function (row) {
      const tr = document.createElement("tr");
      if (row.day === today) tr.classList.add("today");
      tr.innerHTML = "<td>" + row.day + "</td><td>" + row.time + "</td>";
      tbody.appendChild(tr);
    });
  }

  function renderContact(data) {
    const contact = data.contact;
    const clinic = data.clinic;
    setText("contact-kicker", contact.kicker);
    setText("contact-heading", contact.heading);
    setText("contact-intro", contact.intro);

    const cards = document.getElementById("contact-cards");
    cards.innerHTML = "";

    cards.appendChild(
      el(
        "div",
        { class: "contact-card" },
        '<div class="service-icon">' + icon("phone") + "</div><h3>Call Us</h3>" +
          '<p><a class="text-link" href="' + telHref(clinic.phoneHref) + '">' + clinic.phoneDisplay + "</a></p>"
      )
    );

    cards.appendChild(
      el(
        "div",
        { class: "contact-card" },
        '<div class="service-icon">' + icon("mail") + "</div><h3>Email Us</h3>" +
          '<p><a class="text-link" href="mailto:' + clinic.email + '">' + clinic.email + "</a></p>"
      )
    );

    cards.appendChild(
      el(
        "div",
        { class: "contact-card" },
        '<div class="service-icon">' + icon("map-pin") + "</div><h3>Visit Us</h3>" +
          "<p>" + clinic.address.line1 + "<br>" + clinic.address.line2 + "</p>" +
          '<a class="text-link" href="' + mapsDirectionsUrl(clinic.address.mapQuery) + '" target="_blank" rel="noopener noreferrer">Get directions →</a>'
      )
    );
  }

  function renderFooter(data) {
    const footer = data.footer;
    setText("footer-disclaimer", footer.disclaimer);
    setText("footer-copyright-name", footer.copyrightName);
    setText("footer-year", new Date().getFullYear());

    const social = document.getElementById("footer-social");
    social.innerHTML = "";
    const links = data.clinic.social || {};
    if (links.facebook) {
      social.appendChild(el("a", { href: links.facebook, "aria-label": "Facebook", target: "_blank", rel: "noopener noreferrer" }, icon("facebook")));
    }
    if (links.instagram) {
      social.appendChild(el("a", { href: links.instagram, "aria-label": "Instagram", target: "_blank", rel: "noopener noreferrer" }, icon("instagram")));
    }
  }

  /* ------------------------------------------------------------------
   * Interactive behaviour (independent of JSON content)
   * ------------------------------------------------------------------ */
  function setupMobileNav() {
    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("main-nav");
    toggle.addEventListener("click", function () {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function setupActiveNavOnScroll() {
    const sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
    const links = Array.prototype.slice.call(document.querySelectorAll(".nav-list a"));
    if (!sections.length || !links.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          links.forEach(function (link) {
            link.classList.toggle("active", link.getAttribute("href") === "#" + id);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ------------------------------------------------------------------
   * Boot
   * ------------------------------------------------------------------ */
  function renderAll(data) {
    renderMeta(data);
    renderHeader(data);
    renderHero(data);
    renderAbout(data);
    renderServices(data);
    renderWhyChooseUs(data);
    renderFootCareInfo(data);
    renderLocation(data);
    renderContact(data);
    renderFooter(data);
    setupMobileNav();
    setupActiveNavOnScroll();
  }

  function showLoadError() {
    const main = document.getElementById("main-content");
    if (main) {
      main.innerHTML =
        '<div style="max-width:640px;margin:80px auto;padding:0 24px;text-align:center;">' +
        "<h1>Content failed to load</h1>" +
        "<p>This page loads its content from <code>data/content.json</code> using <code>fetch()</code>, " +
        "which most browsers block when opening the file directly (the <code>file://</code> protocol). " +
        "Serve this folder with a local static server (see README.md) or view it on GitHub Pages.</p>" +
        "</div>";
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    fetch(DATA_URL)
      .then(function (response) {
        if (!response.ok) throw new Error("Failed to load " + DATA_URL);
        return response.json();
      })
      .then(renderAll)
      .catch(function (error) {
        console.error(error);
        showLoadError();
      });
  });
})();
