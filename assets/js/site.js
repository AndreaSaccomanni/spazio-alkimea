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

    /* Video player (Chi sono): play/pause, seek and volume controls. */
    var videoPlayers = document.querySelectorAll("[data-video-player]");
    Array.prototype.forEach.call(videoPlayers, function (root) {
        var video = root.querySelector("video");
        if (!video) return;
        var toggles = root.querySelectorAll("[data-video-toggle]");
        var seek = root.querySelector("[data-video-seek]");
        var time = root.querySelector("[data-video-time]");
        var mute = root.querySelector("[data-video-mute]");
        var volume = root.querySelector("[data-video-volume]");
        var lastVolume = 1;

        if ("controls" in video) video.removeAttribute("controls");
        root.classList.add("is-enhanced");

        var formatTime = function (seconds) {
            if (!isFinite(seconds) || seconds < 0) return "0:00";
            var total = Math.floor(seconds);
            var mins = Math.floor(total / 60);
            var secs = total % 60;
            return mins + ":" + (secs < 10 ? "0" : "") + secs;
        };

        var setRangeFill = function (input) {
            if (!input) return;
            var min = parseFloat(input.min) || 0;
            var max = parseFloat(input.max) || 100;
            var value = parseFloat(input.value) || 0;
            var pct = max > min ? ((value - min) / (max - min)) * 100 : 0;
            input.style.setProperty("--fill", pct + "%");
        };

        setRangeFill(seek);
        setRangeFill(volume);

        var setToggleState = function () {
            var playing = !video.paused && !video.ended;
            var label = playing ? "Metti in pausa" : (video.ended ? "Riavvia video" : "Riproduci video");
            root.classList.toggle("is-playing", playing);
            Array.prototype.forEach.call(toggles, function (button) {
                var icon = button.querySelector("use");
                if (icon) icon.setAttribute("href", playing ? "#i-pause" : "#i-play");
                if (button.hasAttribute("aria-label")) button.setAttribute("aria-label", label);
            });
        };

        var setVolumeState = function () {
            if (!volume || !mute) return;
            var muted = video.muted || video.volume === 0;
            volume.value = String(muted ? 0 : video.volume);
            setRangeFill(volume);
            mute.setAttribute("aria-pressed", muted ? "true" : "false");
            mute.setAttribute("aria-label", muted ? "Attiva audio" : "Disattiva audio");
            var icon = mute.querySelector("use");
            if (icon) icon.setAttribute("href", muted ? "#i-volume-muted" : "#i-volume");
        };

        var syncTime = function () {
            var duration = video.duration;
            var current = video.currentTime;
            if (seek && isFinite(duration) && duration > 0) {
                seek.value = String((current / duration) * 100);
                setRangeFill(seek);
            }
            if (time) time.textContent = formatTime(current) + " / " + formatTime(duration);
        };

        var play = function () {
            var promise = video.play();
            if (promise && typeof promise.catch === "function") promise.catch(function () {});
        };

        var togglePlayback = function () {
            if (video.paused || video.ended) play(); else video.pause();
        };

        Array.prototype.forEach.call(toggles, function (button) {
            button.addEventListener("click", togglePlayback);
        });

        video.addEventListener("click", togglePlayback);

        if (seek) {
            seek.addEventListener("input", function () {
                if (!isFinite(video.duration) || video.duration <= 0) return;
                video.currentTime = (parseFloat(seek.value) / 100) * video.duration;
                setRangeFill(seek);
            });
        }

        if (mute && volume) {
            mute.addEventListener("click", function () {
                if (video.muted || video.volume === 0) {
                    video.muted = false;
                    video.volume = lastVolume > 0 ? lastVolume : 1;
                } else {
                    lastVolume = video.volume;
                    video.muted = true;
                }
                setVolumeState();
            });
            volume.addEventListener("input", function () {
                var value = parseFloat(volume.value);
                video.volume = value;
                if (value > 0) lastVolume = value;
                video.muted = value === 0;
                setVolumeState();
            });
        }

        video.addEventListener("play", setToggleState);
        video.addEventListener("pause", setToggleState);
        video.addEventListener("ended", setToggleState);
        video.addEventListener("timeupdate", syncTime);
        video.addEventListener("volumechange", setVolumeState);
        video.addEventListener("loadedmetadata", function () {
            if (volume) volume.value = String(video.muted ? 0 : video.volume);
            setVolumeState();
            syncTime();
        });

        if (volume) volume.value = String(video.volume);
        setVolumeState();
        setToggleState();
        syncTime();
    });

    /* Small browser-surface detail: the year in the footer. */
    var year = document.querySelector("[data-year]");
    if (year) year.textContent = String(new Date().getFullYear());
})();
