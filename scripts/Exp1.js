function Vote() {
	const name = document.getElementById("name").value;
	const dob = document.getElementById("dob").value;
	const voterid = document.getElementById("voter_id").value;
	const result = document.getElementById("Result");
	const phoneNumber = document.getElementById("phoneNumber").value;

	const indianPhoneRegex = /^[6-9]\d{9}$/;


	const birthDate = new Date(dob);
	const today = new Date();

	let age = today.getFullYear() - birthDate.getFullYear();
	let monthDiff = today.getMonth() - birthDate.getMonth();

	if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
		age--; // Subtract 1 year
	}


	if (!name) {
		result.innerText = `Enter your name `;
	}

	else if (age < 18) {
		result.innerText = `You must be above 18 to vote `;
	}

	else if (!voterid || voterid.length != 10) {
		result.innerText = `Enter proper Voter Id `;
	}

	else if (!indianPhoneRegex.test(phoneNumber)) {
		result.innerText = `Enter proper phone number`;

	}


	else {

		radioButton = document.querySelector("input[name='party']:checked")

		result.innerText = `You have voted for ${radioButton.value} `;
	}





}
