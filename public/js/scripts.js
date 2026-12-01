(function () {
	document.querySelectorAll(".skill-level_wrapper").forEach(function (item) {
		let levels = {
			1: "Середній",
			2: "Впевнений",
			3: "Просунутий"
		};

		for(let i = 1; i <= item.dataset.level; i++) {
			item.querySelectorAll(".level_part")[i - 1].classList.remove("gray");
			item.querySelectorAll(".level_part")[i - 1].classList.add("green");
		}
		item.querySelector(".level_status").innerText = levels[item.dataset.level];
	});
})();