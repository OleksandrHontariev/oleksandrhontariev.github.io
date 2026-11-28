// switch each skill
(function () {
	document.querySelectorAll(".skils-container .row").forEach(function (item) {
		item.querySelector(".indicator-fill").dataset.indicate = item.dataset.precentage;
		item.querySelector(".precentage").innerHTML = item.dataset.precentage + "%";
		item.querySelector(".status span").dataset.status = item.dataset.precentage;
	});
})();

// init skils indicator
(function () {

	document.querySelectorAll(".skils-container .row").forEach(function (item) {
		// 1. Select parent element
		let skilBase = item.querySelector(".indicator-wrapper");

		// 2. select skil child
		let skilIndicator = item.querySelector(".indicator-fill");

		// 4. get precentage
		let precentage = skilIndicator.dataset.indicate;

		// 5 compute child width
		let computedWidth = skilBase.offsetWidth / 100 * precentage;

		// 6. set computed width
		skilIndicator.style.width = `${parseInt(`${computedWidth}`)}px`;
	});

})();

// init skils status
(function () {

	// select elements
	document.querySelectorAll(".skils-container .row .status span").forEach(function (item) {
		item.innerHTML = setLabel(item.dataset.status);
	});

	function setLabel (precentage) {
		// list of statuses
		let statuses = {
			15: "Початковий",
			35: "Базовий",
			55: "Середній",
			75: "Впевнений",
			95: "Просунутий"
		};

		if (precentage <= 15) {
			precentage = 15;
		} else if (precentage <= 35) {
			// 15, 35
			precentage = 35;
		} else if (precentage <= 55) {
			// 15, 35, 55
			precentage = 55;
		} else if (precentage <= 75) {
			// 15, 35, 55, 75
			precentage = 75;
		} else {
			// 15, 35, 55, 75, 100
			precentage = 95;
		}
		return statuses[precentage];
	}
})();