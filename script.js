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