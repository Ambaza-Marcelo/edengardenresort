(function () {
	const STORAGE_KEY = "eden-lang";

	function detectLanguage() {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved === "fr" || saved === "en") return saved;

		const candidates = [];
		if (Array.isArray(navigator.languages)) candidates.push(...navigator.languages);
		if (navigator.language) candidates.push(navigator.language);
		if (navigator.userLanguage) candidates.push(navigator.userLanguage);

		for (const raw of candidates) {
			const code = String(raw || "").toLowerCase();
			if (code.startsWith("fr")) return "fr";
			if (code.startsWith("en")) return "en";
		}
		return "fr";
	}

	function applyLanguage(lang) {
		const current = lang === "en" ? "en" : "fr";
		document.documentElement.lang = current;

		document.querySelectorAll("[data-fr][data-en]").forEach((el) => {
			const value = el.getAttribute("data-" + current);
			if (value == null) return;
			if (el.hasAttribute("data-i18n-html")) {
				el.innerHTML = value;
			} else {
				el.textContent = value;
			}
		});

		document.querySelectorAll("[data-fr-placeholder][data-en-placeholder]").forEach((el) => {
			el.setAttribute("placeholder", el.getAttribute("data-" + current + "-placeholder") || "");
		});

		document.querySelectorAll("[data-fr-title][data-en-title]").forEach((el) => {
			el.setAttribute("title", el.getAttribute("data-" + current + "-title") || "");
		});

		document.querySelectorAll("[data-fr-alt][data-en-alt]").forEach((el) => {
			el.setAttribute("alt", el.getAttribute("data-" + current + "-alt") || "");
		});

		const titleEl = document.querySelector("title[data-fr][data-en]");
		if (titleEl) document.title = titleEl.getAttribute("data-" + current) || document.title;

		document.querySelectorAll(".lang-switch button").forEach((btn) => {
			btn.classList.toggle("active", btn.getAttribute("data-lang") === current);
			btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === current ? "true" : "false");
		});
	}

	function setLanguage(lang) {
		const current = lang === "en" ? "en" : "fr";
		localStorage.setItem(STORAGE_KEY, current);
		applyLanguage(current);
	}

	function mountSwitcher() {
		if (document.querySelector(".lang-switch")) return;
		const wrap = document.createElement("div");
		wrap.className = "lang-switch";
		wrap.setAttribute("role", "group");
		wrap.setAttribute("aria-label", "Language");
		wrap.innerHTML =
			'<button type="button" data-lang="fr">FR</button>' +
			'<button type="button" data-lang="en">EN</button>';
		document.body.appendChild(wrap);
		wrap.addEventListener("click", (event) => {
			const btn = event.target.closest("button[data-lang]");
			if (!btn) return;
			setLanguage(btn.getAttribute("data-lang"));
		});
	}

	window.EdenLang = { detectLanguage, applyLanguage, setLanguage };

	document.addEventListener("DOMContentLoaded", function () {
		mountSwitcher();
		applyLanguage(detectLanguage());
	});
})();
