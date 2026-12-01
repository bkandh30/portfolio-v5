import { Fragment } from "react";
import { portfolio } from "../data/portfolio";

type Layer = (typeof portfolio.skills.layers)[number];

const employers: readonly string[] = portfolio.skills.employers;

// Skills: the Stack Map, drawn as a system on a dotted diagram stage. Client,
// APIs, Services and Data are joined left to right by solid violet connectors,
// on a Platform base. Services is the one Night panel, because most of the
// production work lives there. Every tool names where it was used, and a
// violet dot marks the tools used in a professional role.
export function SkillsSection() {
	const { skills } = portfolio;

	return (
		<section id="skills" aria-labelledby="skills-title" className="band">
			<div className="rails">
				<h2 id="skills-title" className="skills-statement text-statement">
					{skills.statement.lead}{" "}
					<span className="quiet">{skills.statement.continuation}</span>
				</h2>

				<div className="stack-stage">
					<div className="stack-map">
						{skills.layers.map((layer, index) => (
							<StackTier
								key={layer.name}
								layer={layer}
								// Data ends the row of layers, so it draws no connector to the right.
								last={index === skills.layers.length - 2}
							/>
						))}
					</div>
				</div>
				<p className="stack-key">
					<span className="stack-key-dot" aria-hidden="true" />
					{skills.professionalKey}
				</p>
			</div>
			<div className="rule" />
		</section>
	);
}

// "Liberty Mutual, Scouttrace" with employer names set a shade darker.
function Evidence({ evidence }: { evidence: string }) {
	const names = evidence.split(", ");
	const professional = names.some((name) => employers.includes(name));

	return (
		<span
			className={`stack-evidence${professional ? " stack-evidence-pro" : ""}`}
		>
			{professional ? (
				<span className="sr-only">{portfolio.skills.professionalKey}: </span>
			) : null}
			{names.map((name, index) => (
				<Fragment key={name}>
					{index > 0 ? ", " : null}
					{employers.includes(name) ? (
						<span className="stack-employer">{name}</span>
					) : (
						name
					)}
				</Fragment>
			))}
		</span>
	);
}

function StackTier({ layer, last }: { layer: Layer; last: boolean }) {
	const classes = ["stack-tier"];
	if ("core" in layer) classes.push("stack-tier-core");
	if ("base" in layer) classes.push("stack-tier-base");
	if (last) classes.push("stack-tier-last");

	return (
		<div className={classes.join(" ")}>
			<h3 className="stack-tier-name text-subtitle">{layer.name}</h3>
			<p className="stack-tier-role text-small">{layer.role}</p>
			<ul aria-label={`${layer.name} tools`}>
				{layer.tools.map((tool) => (
					<li key={tool.name}>
						<span className="stack-tool">{tool.name}</span>
						<Evidence evidence={tool.evidence} />
					</li>
				))}
			</ul>
		</div>
	);
}
