import { useState } from 'react'
import './App.css'
import PersonalInfo from './components/PersonalInfo'
import AcademicBackground from './components/AcademicBackground'
import Result from './components/Result'

function App() {

	const [studentDetails, setStudentDetails] = useState([]);

	const [draftPersonalDetails, setDraftPersonalDetails] = useState({});

	const [stepCount, setStepCount] = useState(1);

	function handleNext(personal) {

		setDraftPersonalDetails(personal)

		setStepCount(2);

	}



	function handleSubmit(academic) {

		const fullDetails = { ...draftPersonalDetails, ...academic };


		setStudentDetails([...studentDetails, { ...fullDetails, ...academic }]);

		setDraftPersonalDetails({});

		setStepCount(1);




	}



	return (
		<div className="app-container">
			{stepCount == 1 && <PersonalInfo handleNext={handleNext} initialData={draftPersonalDetails} />}
			{stepCount == 2 && <AcademicBackground handleSubmit={handleSubmit} setStepCount={setStepCount} />}

			<Result studentDetails={studentDetails} />
		</div>
	)
}

export default App
