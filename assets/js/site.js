(function () {
    "use strict";

    var doc = document.documentElement;
    var body = document.body;

    /* Header material appears only when content moves underneath it. */
    var header = document.getElementById("site-header");
    if (header) {
        var onScroll = function () {
            header.classList.toggle("is-scrolled", window.scrollY > 6);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
    }

    /* Mobile menu */
    var toggle = document.getElementById("menu-toggle");
    var panel = document.getElementById("menu-panel");
    var main = document.getElementById("contenuto");
    var footer = document.querySelector(".site-footer");
    var brand = document.querySelector(".brand");
    var isOpen = false;
    var lastFocus = null;

    if (toggle && panel) {
        var focusables = function () {
            return Array.prototype.slice.call(
                panel.querySelectorAll('a[href], button:not([disabled])')
            ).filter(function (el) {
                return el.offsetParent !== null;
            });
        };

        var open = function () {
            if (isOpen) return;
            isOpen = true;
            lastFocus = document.activeElement;
            panel.removeAttribute("inert");
            panel.setAttribute("aria-hidden", "false");
            toggle.setAttribute("aria-expanded", "true");
            toggle.setAttribute("aria-label", "Chiudi il menu");
            body.classList.add("menu-open");
            if (main) main.inert = true;
            if (footer) footer.inert = true;
            if (brand) brand.inert = true;
            window.requestAnimationFrame(function () {
                panel.classList.add("is-open");
                var first = panel.querySelector(".menu-link");
                if (first) first.focus({ preventScroll: true });
            });
        };

        var close = function (restore) {
            if (!isOpen) return;
            isOpen = false;
            panel.classList.remove("is-open");
            panel.setAttribute("aria-hidden", "true");
            toggle.setAttribute("aria-expanded", "false");
            toggle.setAttribute("aria-label", "Apri il menu");
            body.classList.remove("menu-open");
            if (main) main.inert = false;
            if (footer) footer.inert = false;
            if (brand) brand.inert = false;
            var finish = function () {
                if (!isOpen) panel.setAttribute("inert", "");
            };
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                finish();
            } else {
                window.setTimeout(finish, 230);
            }
            if (restore !== false) {
                var target = lastFocus && document.contains(lastFocus) ? lastFocus : toggle;
                target.focus({ preventScroll: true });
            }
        };

        toggle.addEventListener("click", function () {
            if (isOpen) close(); else open();
        });

        panel.addEventListener("click", function (event) {
            var link = event.target.closest("a[href]");
            if (link) close(false);
        });

        document.addEventListener("keydown", function (event) {
            if (!isOpen) return;
            if (event.key === "Escape") {
                event.preventDefault();
                close();
                return;
            }
            if (event.key !== "Tab") return;

            var list = focusables();
            if (!list.length) return;
            var first = list[0];
            var last = list[list.length - 1];

            if (event.shiftKey && (document.activeElement === first || document.activeElement === toggle)) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                toggle.focus();
            }
        });

        var desktop = window.matchMedia("(min-width: 1061px)");
        var onDesktop = function (event) {
            if (event.matches) close(false);
        };
        if (typeof desktop.addEventListener === "function") {
            desktop.addEventListener("change", onDesktop);
        } else if (typeof desktop.addListener === "function") {
            desktop.addListener(onDesktop);
        }

        window.addEventListener("pageshow", function () {
            if (isOpen) close(false);
        });
    }

    /* Long reviews: clamp to six lines and reveal the full text on request. */
    var reviewCards = document.querySelectorAll(".review-card");
    if (reviewCards.length) {
        var reviewLineLimit = 6;
        var measureReview = function (card) {
            var text = card.querySelector(".review-text");
            var button = card.querySelector(".review-toggle");
            if (!text || !button) return;
            if (card.classList.contains("is-expanded")) {
                button.hidden = false;
                return;
            }
            card.classList.remove("is-clampable");
            var lineHeight = parseFloat(window.getComputedStyle(text).lineHeight) || 24;
            var overflow = text.scrollHeight > lineHeight * reviewLineLimit + 2;
            card.classList.toggle("is-clampable", overflow);
            button.hidden = !overflow;
        };
        Array.prototype.forEach.call(reviewCards, function (card) {
            var button = card.querySelector(".review-toggle");
            if (!button) return;
            button.addEventListener("click", function () {
                var expanded = card.classList.toggle("is-expanded");
                button.setAttribute("aria-expanded", expanded ? "true" : "false");
                button.textContent = expanded ? "Mostra meno" : "Mostra altro";
                measureReview(card);
            });
            measureReview(card);
        });
        var reviewFrame = 0;
        var refreshReviews = function () {
            window.cancelAnimationFrame(reviewFrame);
            reviewFrame = window.requestAnimationFrame(function () {
                Array.prototype.forEach.call(reviewCards, measureReview);
            });
        };
        window.addEventListener("resize", refreshReviews);
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(refreshReviews);
        }
    }

    /* Small browser-surface detail: the year in the footer. */
    var year = document.querySelector("[data-year]");
    if (year) year.textContent = String(new Date().getFullYear());
})();
