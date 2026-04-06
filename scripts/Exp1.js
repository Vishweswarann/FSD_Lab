const nameInput = document.getElementById("name");
const dobInput = document.getElementById("dob");
const phoneInput = document.getElementById("phoneNumber");
const voterIdInput = document.getElementById("voter_id");
const aadharInput = document.getElementById("aadhar");

const nameError = document.getElementById("name-error");
const dobError = document.getElementById("dob-error");
const phoneError = document.getElementById("phone-error");
const voterError = document.getElementById("voter-error");
const aadharError = document.getElementById("aadhar-error");


nameInput.addEventListener('blur', () => updateValidationUI(nameInput, nameError, validateName()));
dobInput.addEventListener('blur', () => updateValidationUI(dobInput, dobError, validateAge()));
phoneInput.addEventListener('blur', () => updateValidationUI(phoneInput, phoneError, validatePhone()));
voterIdInput.addEventListener('blur', () => updateValidationUI(voterIdInput, voterError, validateVoterId()));
aadharInput.addEventListener('blur', () => updateValidationUI(aadharInput, aadharError, validateAadhar()));



function validateName() {
	const nameValue = nameInput.value.trim();
	if (nameValue === "" || /\d/.test(nameValue)) {
		return "Please enter a valid name without numbers.";
	}
	return "";
}

function validateAge() {
	if (!dobInput.value) return "Please enter your date of birth.";

	const birthDate = new Date(dobInput.value);
	const today = new Date();
	let age = today.getFullYear() - birthDate.getFullYear();
	let monthDiff = today.getMonth() - birthDate.getMonth();

	if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
		age--;
	}

	if (age < 18) return "You must be 18 or older to vote.";
	return "";
}

function validatePhone() {
	const indianPhoneRegex = /^[6-9]\d{9}$/;
	if (!indianPhoneRegex.test(phoneInput.value)) return "Enter a valid 10-digit number (starts with 6-9).";
	return "";
}

function validateVoterId() {
	if (voterIdInput.value.trim().length !== 10) return "Voter ID must be exactly 10 characters.";
	return "";
}

function validateAadhar() {
	if (aadharInput.value.trim().length !== 12) return "Aadhar must be exactly 12 digits.";
	return "";
}

function updateValidationUI(inputElement, errorElement, errorMessage) {
	if (errorMessage === "") {
		inputElement.style.borderColor = "green";
		errorElement.style.display = "none";
		return true;
	} else {
		inputElement.style.borderColor = "red";
		errorElement.innerText = errorMessage;
		errorElement.style.display = "block";
		return false;
	}
}

function Vote() {
	const result = document.getElementById("Result");

	const isNameValid = updateValidationUI(nameInput, nameError, validateName());
	const isAgeValid = updateValidationUI(dobInput, dobError, validateAge());
	const isPhoneValid = updateValidationUI(phoneInput, phoneError, validatePhone());
	const isVoterIdValid = updateValidationUI(voterIdInput, voterError, validateVoterId());
	const isAadharValid = updateValidationUI(aadharInput, aadharError, validateAadhar());

	const partyChecked = document.querySelector("input[name='party']:checked");

	if (!partyChecked) {
		result.innerText = "Please select a party to vote for.";
		result.style.color = "red";
		return;
	}

	if (isNameValid && isAgeValid && isPhoneValid && isVoterIdValid && isAadharValid) {
		result.innerText = `You have voted for ${partyChecked.value}`;
		result.style.color = "green";
	} else {
		result.innerText = "Please fix the errors above before voting.";
		result.style.color = "red";
	}
}
