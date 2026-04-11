import { useState } from "react";

function PersonalInfo({ handleNext, initialData }) {

	const [name, setName] = useState(initialData?.name || "");
	const [dob, setDob] = useState(initialData?.dob || "");
	const [gender, setGender] = useState(initialData?.gender || "");
	const [email, setEmail] = useState(initialData?.email || "");
	const [phone, setPhone] = useState(initialData?.phone || "");
	const [address, setAddress] = useState(initialData?.address || "");

	const [errors, setErrors] = useState({
		name: "",
		dob: "",
		email: "",
		phone: "",
		address: ""
	})

	const [touched, setTouched] = useState({
		name: false,
		dob: false,
		email: false,
		phone: false,
		address: false
	})

	function validateName(value) {
		const nameValue = value.trim();
		if (nameValue === "") {
			return "Name is required.";
		}
		if (/\d/.test(nameValue)) {
			return "Name cannot contain numbers.";
		}
		return "";
	}

	function validateDob(value) {
		if (!value) {
			return "Date of birth is required.";
		}
		return "";
	}

	function validateEmail(value) {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!value) {
			return "Email is required.";
		}
		if (!emailRegex.test(value)) {
			return "Please enter a valid email address.";
		}
		return "";
	}

	function validatePhone(value) {
		const indianPhoneRegex = /^[6-9]\d{9}$/;
		if (!value) {
			return "Phone number is required.";
		}
		if (!indianPhoneRegex.test(value)) {
			return "Enter a valid 10-digit number (starts with 6-9).";
		}
		return "";
	}

	function validateAddress(value) {
		if (!value.trim()) {
			return "Address is required.";
		}
		return "";
	}

	function handleBlur(field, value) {
		setTouched(prev => ({ ...prev, [field]: true }));

		let error = "";
		switch (field) {
			case "name":
				error = validateName(value);
				break;
			case "dob":
				error = validateDob(value);
				break;
			case "email":
				error = validateEmail(value);
				break;
			case "phone":
				error = validatePhone(value);
				break;
			case "address":
				error = validateAddress(value);
				break;
			default:
				break;
		}

		setErrors(prev => ({ ...prev, [field]: error }));
	}

	function handleChange(field, value, setElement) {

		// field contains values like "name", "phoneNumber" to represent the field
		// value contains the value that was typed into the input tag
		// setElement contains the set function of the state variable for that corresponding field

		setElement(value);

		if (touched[field]) {
			handleBlur(field, value);
		}
	}

	function getInputClassName(field) {
		if (!touched[field]) return "";
		return errors[field] ? "input-invalid" : "input-valid";
	}

	function sendData() {
		const newTouched = {
			name: true,
			dob: true,
			email: true,
			phone: true,
			address: true
		};
		setTouched(newTouched);

		const newErrors = {
			name: validateName(name),
			dob: validateDob(dob),
			email: validateEmail(email),
			phone: validatePhone(phone),
			address: validateAddress(address)
		};
		setErrors(newErrors);

		const hasErrors = Object.values(newErrors).some(error => error !== "");

		if (hasErrors) {
			return;
		}

		const personal = {
			"name": name,
			"dob": dob,
			"gender": gender,
			"email": email,
			"phone": phone,
			"address": address
		}

		console.log(personal);
		handleNext(personal);
	}

	return (
		<div className="form-card">
			<h2>Personal Information</h2>
			<form>
				<div className="form-group">
					<label htmlFor="name">Name </label>
					<input
						type="text"
						name="name"
						id="name"
						value={name}
						onChange={(e) => handleChange("name", e.target.value, setName)}
						onBlur={(e) => handleBlur("name", e.target.value)}
						className={getInputClassName("name")}
					/>
					{touched.name && errors.name && (
						<div className="error-message">{errors.name}</div>
					)}
				</div>

				<div className="form-group">
					<label htmlFor="dob">DOB </label>
					<input
						type="date"
						name="dob"
						id="dob"
						value={dob}
						onChange={(e) => handleChange("dob", e.target.value, setDob)}
						onBlur={(e) => handleBlur("dob", e.target.value)}
						className={getInputClassName("dob")}
					/>
					{touched.dob && errors.dob && (
						<div className="error-message">{errors.dob}</div>
					)}
				</div>

				<div className="form-group">
					<label htmlFor="gender">Gender </label>
					<select
						name="gender"
						id="gender"
						value={gender}
						onChange={(e) => handleChange("gender", e.target.value, setGender)}
					>
						<option value="" disabled hidden>Select a Gender</option>
						<option value="male">Male</option>
						<option value="female">Female</option>
						<option value="other">Other</option>
					</select>
				</div>

				<div className="form-group">
					<label htmlFor="email">Email </label>
					<input
						type="email"
						name="email"
						id="email"
						value={email}
						onChange={(e) => handleChange("email", e.target.value, setEmail)}
						onBlur={(e) => handleBlur("email", e.target.value)}
						className={getInputClassName("email")}
					/>
					{touched.email && errors.email && (
						<div className="error-message">{errors.email}</div>
					)}
				</div>

				<div className="form-group">
					<label htmlFor="phone">Phone Number </label>
					<input
						type="text"
						name="phone"
						id="phone"
						value={phone}
						onChange={(e) => handleChange("phone", e.target.value, setPhone)}
						onBlur={(e) => handleBlur("phone", e.target.value)}
						className={getInputClassName("phone")}
					/>
					{touched.phone && errors.phone && (
						<div className="error-message">{errors.phone}</div>
					)}
				</div>

				<div className="form-group">
					<label htmlFor="address">Address </label>
					<textarea
						rows="4"
						cols="30"
						id="address"
						value={address}
						onChange={(e) => handleChange("address", e.target.value, setAddress)}
						onBlur={(e) => handleBlur("address", e.target.value)}
						className={getInputClassName("address")}
					></textarea>
					{touched.address && errors.address && (
						<div className="error-message">{errors.address}</div>
					)}
				</div>
			</form>

			<div className="button-group">
				<button type="button" onClick={sendData} className="button-next">Next</button>
			</div>
		</div>
	)
}

export default PersonalInfo;
