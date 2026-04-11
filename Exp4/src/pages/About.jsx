import "./About.css";

function About() {
	const stats = [
		{ label: "Articles Published", value: "200+" },
		{ label: "Car Enthusiasts", value: "50K+" },
		{ label: "Restoration Guides", value: "45" },
		{ label: "Years Running", value: "5" },
	];

	const team = [
		{
			name: "Vishweswaran",
			role: "Founder & Editor",
			bio: "Classic car restorer with 5 years of experience. Currently restoring a TATA Force.",
		}
	];

	return (
		<div className="about-page">
			<div className="about-container">
				{/* About Header */}
				<section className="about-header">
					<h1>About AutoBlog</h1>
					<p>
						AutoBlog is a platform dedicated to automotive enthusiasts who share
						a passion for cars, restoration, performance driving, and car culture.
						From classic restorations to cutting-edge EV technology, we cover it all.
					</p>
				</section>

				{/* Stats Section */}
				<section className="stats-section">
					{stats.map((stat, index) => (
						<div key={index} className="stat-card">
							<span className="stat-value">{stat.value}</span>
							<span className="stat-label">{stat.label}</span>
						</div>
					))}
				</section>

				{/* Mission Section */}
				<section className="mission-section">
					<h2>Our Mission</h2>
					<div className="mission-cards">
						<div className="mission-card">
							<h3>🔧 Build</h3>
							<p>
								Provide detailed guides and tutorials that help enthusiasts restore,
								modify, and maintain their vehicles to the highest standards.
							</p>
						</div>
						<div className="mission-card">
							<h3>🏁 Drive</h3>
							<p>
								Share the thrill of driving through track guides, road trip stories,
								and performance reviews that celebrate the joy of the automobile.
							</p>
						</div>
						<div className="mission-card">
							<h3>🤝 Connect</h3>
							<p>
								Build a community where car enthusiasts can share their projects,
								ask questions, and connect with like-minded petrolheads.
							</p>
						</div>
					</div>
				</section>

				{/* Team Section */}
				<section className="team-section">
					<h2>Meet the Team</h2>
					<div className="team-grid">
						{team.map((member, index) => (
							<div key={index} className="team-card">
								<div className="team-avatar">
									{member.name.split(" ").map((n) => n[0]).join("")}
								</div>
								<h3>{member.name}</h3>
								<span className="team-role">{member.role}</span>
								<p>{member.bio}</p>
							</div>
						))}
					</div>
				</section>
			</div>
		</div>
	);
}

export default About;
