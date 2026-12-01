import { useRef } from "react";
import { portfolio } from "../data/portfolio";
import { useOverflowsX } from "../lib/use-overflows-x";

type How = typeof portfolio.how;

function Source({ source }: { source: { name: string; detail: string } }) {
	return (
		<p className="how-source text-small">
			Evidence: <span className="text-paper">{source.name}</span>
			{source.detail}
		</p>
	);
}

function CheckIcon() {
	return (
		<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
			<circle cx="7" cy="7" r="7" fill="var(--brand)" />
			<path
				d="M4 7.2 6 9.2 10 5"
				fill="none"
				stroke="#fff"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}

// One side of the split view. Long lines scroll inside the pane, and the pane
// becomes a focusable, labelled region only while it has something to scroll.
function DiffPane({
	label,
	lines,
	kind,
	rows,
}: {
	label: string;
	lines: readonly string[];
	kind: "del" | "add";
	rows: number;
}) {
	const ref = useRef<HTMLPreElement>(null);
	// Only a pane that scrolls is a named region with a Tab stop.
	const scrollArea = useOverflowsX(ref)
		? ({ role: "region", "aria-label": `${label}, code`, tabIndex: 0 } as const)
		: {};

	return (
		<div className="how-pane">
			<p className="how-pane-label">{label}</p>
			<pre ref={ref} className="how-diff" {...scrollArea}>
				{Array.from({ length: rows }, (_, index) => {
					const line = lines[index];
					// The shorter side is padded with blank lines, so both panes end
					// together side by side; phones hide them.
					return (
						<span
							// biome-ignore lint/suspicious/noArrayIndexKey: lines are static and may repeat
							key={index}
							className={
								line === undefined ? "how-diff-blank" : `how-diff-${kind}`
							}
						>
							{line ?? " "}
						</span>
					);
				})}
			</pre>
		</div>
	);
}

// The featured evidence: one pull request in a night window, with its spec,
// the agent's change, and the check as floating notes beside it.
function PullRequest({
	pullRequest,
	notes,
}: {
	pullRequest: How["pullRequest"];
	notes: How["notes"];
}) {
	const rows = Math.max(pullRequest.before.length, pullRequest.after.length);

	return (
		<figure className="how-pr" aria-label="A pull request, annotated">
			<div className="how-pr-window">
				<div className="how-pr-bar">
					<span className="how-pr-dots" aria-hidden="true">
						<i />
						<i />
						<i />
					</span>
					<span className="how-pr-title">{pullRequest.title}</span>
					<span className="how-pr-state">{pullRequest.state}</span>
				</div>
				<ul className="how-pr-checks" aria-label="Checks passed">
					{pullRequest.checks.map((check) => (
						<li key={check}>
							<CheckIcon />
							{check}
						</li>
					))}
				</ul>
				<p className="how-pr-signature">
					{pullRequest.file} <span aria-hidden="true">·</span>{" "}
					{pullRequest.signature}
				</p>
				<div className="how-split">
					<DiffPane
						label="Before"
						lines={pullRequest.before}
						kind="del"
						rows={rows}
					/>
					<DiffPane
						label="After"
						lines={pullRequest.after}
						kind="add"
						rows={rows}
					/>
				</div>
			</div>

			<div className="how-notes">
				{notes.map((note) => (
					<p key={note.title} className="how-note">
						<span className="how-note-body">
							<span className="how-note-title">{note.title}</span>
							{note.text}
						</span>
						{"code" in note ? (
							<code className="how-note-code">{note.code}</code>
						) : null}
					</p>
				))}
			</div>
		</figure>
	);
}

// How I Build: the page's one night band and its one larger statement. One
// principle is shown as an annotated pull request; the other two are text.
export function HowSection() {
	const { how } = portfolio;

	return (
		<section id="how" aria-labelledby="how-title" className="band band-night">
			<div className="rails">
				<h2 id="how-title" className="how-statement text-display">
					{how.statement.lead}{" "}
					<span className="quiet">{how.statement.continuation}</span>
				</h2>

				<div className="how-head">
					<div>
						<p className="how-lead text-lead">{how.lead}</p>
						<Source source={how.source} />
					</div>
				</div>

				<PullRequest pullRequest={how.pullRequest} notes={how.notes} />

				<div className="how-principles">
					{how.principles.map((principle) => (
						<article key={principle.title}>
							<h3 className="text-subtitle">{principle.title}</h3>
							<p className="how-principle-text">{principle.description}</p>
							<Source source={principle.source} />
						</article>
					))}
				</div>
			</div>
		</section>
	);
}
