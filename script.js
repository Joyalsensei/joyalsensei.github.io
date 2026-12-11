const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(function (entries) {
	entries.forEach(function (entry) {
		if(entry.isIntersecting) {
			entry.target.classList.add("is-visible");
			console.log("visible:", entry.target.id);
		}
	});
});

sections.forEach(function (s) {observer.observe(s); });

const nav = document.querySelector("header nav");
const links = Array.from(nav.querySelectorAll("a"));
const NO_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 
nav.addEventListener("pointermove", function (event) {
	if (NO_MOTION || event.pointerType !== "mouse") return;
	links.forEach(function (link) {
		const box = link.getBoundingClientRect();
		const center = box.left + box.width / 2;
		const closeness = Math.max(0, 1 - Math.abs(event.clientX - center) / 122);
		link.style.transform = "translateY(" + (-closeness * 4) + "px) scale(" + (1 + closeness * 0.18) + ")";
	});
});
 
nav.addEventListener("pointerleave", function () {
	links.forEach(function (link) { link.style.transform = ""; });
});