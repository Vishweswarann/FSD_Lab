function Result({ studentDetails }) {



	const tableContent = (
		<table>
			<thead>
				<tr>
					<th>Name</th>
					<th>DOB</th>
					<th>Gender</th>
					<th>Email</th>
					<th>Phone</th>
					<th>Address</th>
				</tr>
			</thead>

			<tbody>
				{
					studentDetails?.map((data, index) => (
						<tr key={index}>
							<td>{data.name}</td>
							<td>{data.dob}</td>
							<td>{data.gender}</td>
							<td>{data.email}</td>
							<td>{data.phone}</td>
							<td>{data.address}</td>
						</tr>
					))
				}
			</tbody>
		</table>
	)





	return (
		<div className="result-table-container">
			<h2>Student Details</h2>
			{studentDetails.length > 0 ? tableContent : <p>No student data available.</p>}
		</div>
	)
}



export default Result;
