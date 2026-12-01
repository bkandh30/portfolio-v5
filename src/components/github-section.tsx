import { useRef } from "react";
import { portfolio } from "../data/portfolio";
import type { Contribution, GitHubActivityData } from "../lib/github";
import { useOverflowsX } from "../lib/use-overflows-x";
import { ActionLink } from "./ui/button";

const MONTH = new Intl.DateTimeFormat("en-US", {
	month: "short",
	timeZone: "UTC",
});
const DAY = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
	year: "numeric",
	timeZone: "UTC",
});

// A month is labelled on the first week it starts, but only when it runs for
// at least three weeks; a shorter run is narrower than its label.
function monthLabels(weeks: Contribution[][]) {
	const monthOf = (week: Contribution[] | undefined) =>
		week?.[0]?.date.slice(0, 7);
	const labels: (string | null)[] = weeks.map(() => null);

	let start = 0;
	for (let index = 1; index <= weeks.length; index++) {
		if (index < weeks.length && monthOf(weeks[index]) === monthOf(weeks[start]))
			continue;
		const first = weeks[start]?.[0];
		if (index - start >= 3 && first) {
			labels[start] = MONTH.format(new Date(`${first.date}T00:00:00Z`));
		}
		start = index;
	}

	return labels;
}

function describe({ count, date }: Contribution) {
	const noun = count === 1 ? "contribution" : "contributions";
	return `${count} ${noun} on ${DAY.format(new Date(`${date}T00:00:00Z`))}`;
}

// The standard GitHub calendar, drawn as a grid whose week columns share the
// content width, so square cells fill it at every desktop width. Server
// rendered. Phones keep a 40rem minimum and scroll inside their own box; the
// right-to-left wrapper opens them on the newest week. Only while it scrolls is
// the box a named region with a Tab stop.
function ContributionCalendar({
	contributions,
	total,
}: {
	contributions: Contribution[];
	total: string;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const scrollArea = useOverflowsX(ref)
		? ({
				role: "region",
				"aria-label": "Contribution calendar",
				tabIndex: 0,
			} as const)
		: {};

	const weeks: Contribution[][] = [];
	for (let index = 0; index < contributions.length; index += 7) {
		weeks.push(contributions.slice(index, index + 7));
	}
	const labels = monthLabels(weeks);

	return (
		<div ref={ref} className="calendar-scroll" {...scrollArea}>
			<div
				className="calendar-inner"
				style={{ "--weeks": weeks.length } as React.CSSProperties}
			>
				<div className="calendar-months" aria-hidden="true">
					{weeks.map((week, index) => (
						<span key={week[0]?.date}>{labels[index]}</span>
					))}
				</div>
				<div
					className="calendar-days"
					role="img"
					aria-label={`${total} contributions in the last year`}
				>
					{contributions.map((day) => (
						<span key={day.date} data-level={day.level} title={describe(day)} />
					))}
				</div>
			</div>
		</div>
	);
}

function ProfileLink() {
	const { profile } = portfolio.github;

	return (
		<ActionLink href={profile.href} target="_blank" rel="noreferrer">
			{profile.label}
			<span className="sr-only"> (opens in a new tab)</span>
		</ActionLink>
	);
}

// In Public: the second half of the night band, under a rule after How I
// Build, with no panel. The statement and four stats share the top row; the
// standard calendar runs the full width below, kept conventional on purpose so
// evaluators read it instantly. Data is live, fetched on the server.
export function GitHubSection({ activity }: { activity: GitHubActivityData }) {
	const { github } = portfolio;

	return (
		<section
			id="github"
			aria-labelledby="github-title"
			className="band band-night github-band"
		>
			<div className="rails">
				<div className="github-divider" />
				{activity.status === "ready" ? (
					<Activity activity={activity} />
				) : (
					<>
						<Statement />
						<div className="github-fallback">
							<h3 className="text-subtitle">{github[activity.status].title}</h3>
							<p className="mt-3 text-night-text-secondary">
								{github[activity.status].description}
							</p>
							<div className="mt-3">
								<ProfileLink />
							</div>
						</div>
					</>
				)}
			</div>
		</section>
	);
}

function Statement() {
	const { statement } = portfolio.github;

	return (
		<h2 id="github-title" className="github-statement text-statement">
			{statement.lead} <span className="quiet">{statement.continuation}</span>
		</h2>
	);
}

function Activity({
	activity,
}: {
	activity: Extract<GitHubActivityData, { status: "ready" }>;
}) {
	const { stats, coverage } = portfolio.github;
	const total = activity.contributions
		.reduce((sum, day) => sum + day.count, 0)
		.toLocaleString("en-US");
	const streak = `${activity.longestStreak} ${activity.longestStreak === 1 ? "day" : "days"}`;

	return (
		<>
			<div className="github-head">
				<Statement />
				<dl className="github-stats">
					<div>
						<dt>{stats.contributions}</dt>
						<dd>{total}</dd>
					</div>
					<div>
						<dt>{stats.activeDays}</dt>
						<dd>{activity.activeDays}</dd>
					</div>
					<div>
						<dt>{stats.longestStreak}</dt>
						<dd>{streak}</dd>
					</div>
					<div>
						<dt>{stats.repositories}</dt>
						<dd>{activity.repositoryCount}</dd>
					</div>
				</dl>
			</div>
			<ContributionCalendar
				contributions={activity.contributions}
				total={total}
			/>
			<div className="github-footer">
				<p>{coverage}</p>
				<ProfileLink />
			</div>
		</>
	);
}
