(function () {
    "use strict";

    var CHIAVE_CONSENSO = "spazio_alkimea_cookie_consent";
    var VERSIONE_CONSENSO = 1;
    var radice = document.documentElement;
    var statoConsenso = null;

    function leggiConsenso() {
        try {
            var salvato = window.sessionStorage.getItem(CHIAVE_CONSENSO);
            if (!salvato) return null;
            var dati = JSON.parse(salvato);
            if (!dati || dati.versione !== VERSIONE_CONSENSO) return null;
            if (dati.scelta !== "all" && dati.scelta !== "necessary") return null;
            return dati.scelta;
        } catch (errore) {
            return null;
        }
    }

    function scriviConsenso(scelta) {
        try {
            window.sessionStorage.setItem(
                CHIAVE_CONSENSO,
                JSON.stringify({ scelta: scelta, versione: VERSIONE_CONSENSO })
            );
        } catch (errore) {
            // Storage bloccato: la scelta vale per la pagina corrente.
        }
    }

    function banner() {
        return document.getElementById("cookieBanner");
    }

    function mostraBanner() {
        var el = banner();
        if (el) el.hidden = false;
    }

    function nascondiBanner() {
        var el = banner();
        if (el) el.hidden = true;
    }

    function mostraPlaceholder(iframe, mostra) {
        var box = iframe.closest("[data-consent-embed]");
        var placeholder = box ? box.querySelector("[data-consent-placeholder]") : null;
        if (placeholder) placeholder.hidden = !mostra;
    }

    function caricaIframe(iframe) {
        var src = iframe.dataset.consentSrc;
        if (!src) return;
        iframe.hidden = false;
        if (iframe.getAttribute("src") !== src) {
            iframe.src = src;
        }
        mostraPlaceholder(iframe, false);
    }

    function scaricaIframe(iframe) {
        if (iframe.hasAttribute("src") && iframe.getAttribute("src") !== "about:blank") {
            iframe.src = "about:blank";
        }
        iframe.hidden = true;
        mostraPlaceholder(iframe, true);
    }

    function caricaScriptEsterni() {
        var templates = document.querySelectorAll('script[type="text/plain"][data-consent-src]');
        Array.prototype.forEach.call(templates, function (template) {
            if (template.dataset.consentLoaded === "true") return;
            var script = document.createElement("script");
            script.src = template.dataset.consentSrc;
            script.async = true;
            script.dataset.consentLoaded = "true";
            document.head.appendChild(script);
        });
    }

    function applicaContenuti(scelta) {
        var iframe = document.querySelectorAll("iframe[data-consent-src]");
        if (scelta === "all") {
            Array.prototype.forEach.call(iframe, caricaIframe);
            caricaScriptEsterni();
        } else {
            Array.prototype.forEach.call(iframe, scaricaIframe);
        }
    }

    function impostaConsenso(scelta) {
        var precedente = statoConsenso;
        statoConsenso = scelta;
        scriviConsenso(scelta);
        radice.dataset.cookieConsent = scelta;
        nascondiBanner();
        applicaContenuti(scelta);

        document.dispatchEvent(new CustomEvent("consentchange", {
            detail: { scelta: scelta }
        }));

        // Dopo una revoca, un reload pulito evita che script analytics gia' eseguiti restino attivi.
        if (precedente === "all" && scelta === "necessary" &&
            document.querySelector('script[data-consent-loaded="true"]')) {
            window.location.reload();
        }
    }

    document.addEventListener("click", function (event) {
        var target = event.target instanceof Element ? event.target : null;
        if (!target) return;

        var azione = target.closest("[data-cookie-action]");
        if (azione) {
            event.preventDefault();
            var scelta = azione.getAttribute("data-cookie-action") === "all" ? "all" : "necessary";
            impostaConsenso(scelta);
            return;
        }

        var apri = target.closest("[data-cookie-open]");
        if (apri) {
            event.preventDefault();
            mostraBanner();
            return;
        }

        var carica = target.closest("[data-consent-load]");
        if (carica) {
            event.preventDefault();
            var box = carica.closest("[data-consent-embed]");
            var iframe = box ? box.querySelector("iframe[data-consent-src]") : null;
            if (iframe) caricaIframe(iframe);
        }
    });

    function avviaConsenso() {
        var scelta = leggiConsenso();
        if (scelta) {
            statoConsenso = scelta;
            radice.dataset.cookieConsent = scelta;
            nascondiBanner();
            applicaContenuti(scelta);
        } else {
            delete radice.dataset.cookieConsent;
            mostraBanner();
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", avviaConsenso, { once: true });
    } else {
        avviaConsenso();
    }
})();
