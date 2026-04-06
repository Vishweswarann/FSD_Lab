import { useRef, useState } from "react";

function AcademicBackground({ handleSubmit, setStepCount }) {


	const course = useRef("");
	const schoolName = useRef("");
	const totalMarks = useRef("");

	const errors = useRef({
		"course": false,
		"schoolName": false,
		"totalMarks": false
	})


	function handleError(field, error) {

		const fieldRef = document.getElementById(field + "Id");

		if (error == "") {
			fieldRef.innerText = ``;
			errors.current[field] = '';
		}

		else {
			fieldRef.innerText = `${error}`;
			errors.current[field] = `${error}`;
		}

	}


	function validateCourse() {

		const courseValue = course.current.value.trim();

		if (courseValue === "") {
			return "Course is required.";
		}
		return "";
	}

	function validateSchoolName() {
		const schoolNameValue = schoolName.current.value;

		if (schoolNameValue == "") {
			return "School Name is required.";
		}

		return "";
	}


	function validateTotalMarks() {
		if (totalMarks.current.value == "") {
			return "Enter a mark";
		}

		const totalMarksValue = Number(totalMarks.current.value);

		if (isNaN(totalMarksValue)) {
			return "Enter proper mark";
		}
		else if (totalMarksValue < 0 || totalMarksValue > 600) {
			return "Enter Proper mark between 0 and 600";
		}

		return "";
	}


	function handleBlur(field) {

		let error = "";

		switch (field) {
			case "course":
				error = validateCourse();
				break;

			case "schoolName":
				error = validateSchoolName();
				break;

			case "totalMarks":
				error = validateTotalMarks();
				break;

			default:
				break;
		}

		handleError(field, error);


	}





	function submitHandler(event) {

		event.preventDefault();

		const academic = {
			"schoolName": schoolName.current.value,
			"course": course.current.value,
			"totalMarks": totalMarks.current.value
		}

		const newErrors = {
			course: validateCourse(),
			schoolName: validateSchoolName(),
			totalMarks: validateTotalMarks()
		};

		const hasError = Object.values(newErrors).some(error => error != false);

		const submitError = document.getElementById("submitId");

		if (hasError) {
			submitError.innerText = `Enter proper values before submitting`;
			return;
		}

		handleSubmit(academic);

		course.current.value = ``;
		schoolName.current.value = ``;
		totalMarks.current.value = ``;

		submitError.innerText = ``;
	}

	return (
		<>
			<form onSubmit={submitHandler}>

				<label htmlFor="">Course of study</label>

				<select name="course" ref={course} defaultValue="" onBlur={(e) => handleBlur("course")}>
					<option value="" disabled hidden >Select a course </option>
					<option value="be-cse">B.E CSE</option>
					<option value="be-aids">B.E AIDS</option>
					<option value="be-ece">B.E ECE</option>
					<option value="be-civil">B.E CIVIL</option>
					<option value="be-mech">B.E MECHANICAL</option>
				</select>

				<div id="courseId" style={{ color: "red", fontSize: "14px", marginTop: "5px" }}>

				</div>

				<br /><br />

				<label htmlFor="">School Name</label>
				<input type="text" name="name" ref={schoolName} onBlur={(e) => handleBlur("schoolName")} />
				<div id="schoolNameId" style={{ color: "red", fontSize: "14px", marginTop: "5px" }}>

				</div>

				<br /><br />

				<label htmlFor="">Total Marks(HSC)</label>
				<input type="text" name="name" ref={totalMarks} onBlur={(e) => handleBlur("totalMarks")} />

				<div id="totalMarksId" style={{ color: "red", fontSize: "14px", marginTop: "5px" }}>

				</div>

				<br /><br />
				<button type="submit">Submit</button>
				<div id="submitId" style={{ color: "red", fontSize: "14px", marginTop: "5px" }}>
				</div>
			</form >

			<button type="button" onClick={() => (setStepCount(1))}>Previous</button>

		</>
	)
}

export default AcademicBackground;
