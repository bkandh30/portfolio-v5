import { portfolio } from "../data/portfolio";

// Experience: a split heading (the statement left, a lead sentence right) over
// one table, newest first, that ends with two compact Education rows. It takes
// over the #experience target the Header links to. Phones stack each row:
// dates, title, company, then the bullets.
export function ExperienceSection() {
	const { experience } = portfolio;

	return (
		<section
			id="experience"
			aria-labelledby="experience-title"
			className="band"
		>
			<div className="rails">
				<div className="career-head">
					<h2 id="experience-title" className="career-statement text-statement">
						{experience.statement.lead}{" "}
						<span className="quiet">{experience.statement.continuation}</span>
					</h2>
					<p className="career-lead text-lead">{experience.lead}</p>
				</div>

				<table className="career">
					<thead>
						<tr>
							<th scope="col" className="career-when">
								Dates
							</th>
							<th scope="col" className="career-role">
								Role
							</th>
							<th scope="col">What I did</th>
						</tr>
					</thead>
					<tbody>
						{experience.roles.map((role) => (
							<tr key={`${role.company} ${role.title}`}>
								<td className="career-when">{role.dates}</td>
								<td className="career-role">
									<p className="career-title">{role.title}</p>
									<p className="career-company">{role.company}</p>
								</td>
								<td className="career-what">
									{role.highlights.map((highlight) => (
										<p key={highlight}>{highlight}</p>
									))}
								</td>
							</tr>
						))}
					</tbody>
					{/* Education closes the same table under a slightly darker rule: the
					degree in Ink and the school in Slate on one line. */}
					<tbody className="career-education">
						{experience.education.map((entry) => (
							<tr key={entry.degree}>
								<td className="career-when">{entry.dates}</td>
								<td colSpan={2}>
									<span className="sr-only">Education: </span>
									<span className="text-ink">{entry.degree}</span>,{" "}
									<span className="career-company">{entry.school}</span>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
			<div className="rule" />
		</section>
	);
}
