import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "../components/contact-section";
import { ExperienceSection } from "../components/experience-section";
import { GitHubSection } from "../components/github-section";
import { HeroSection } from "../components/hero-section";
import { HowSection } from "../components/how-section";
import { SkillsSection } from "../components/skills-section";
import { WorkSection } from "../components/work-section";
import { getGitHubActivity } from "../lib/github";

// The page only changes with GitHub's data, so the CDN keeps a copy and serves
// it straight away, refreshing in the background. Visitors never wait on
// GitHub; a failure is kept for five minutes, a good result for an hour.
// Browsers always ask again (max-age=0), so a new deploy shows at once.
const ONE_HOUR = 60 * 60;
const FIVE_MINUTES = 5 * 60;
const ONE_DAY = 24 * ONE_HOUR;

export const Route = createFileRoute("/")({
	loader: () => getGitHubActivity(),
	headers: ({ loaderData }) => {
		const fresh =
			loaderData?.status === "unavailable" ? FIVE_MINUTES : ONE_HOUR;
		return {
			"Cache-Control": `public, max-age=0, s-maxage=${fresh}, stale-while-revalidate=${ONE_DAY}`,
		};
	},
	component: App,
});

function App() {
	const githubActivity = Route.useLoaderData();

	return (
		<main id="main-content">
			<HeroSection />
			<WorkSection />
			<HowSection />
			<GitHubSection activity={githubActivity} />
			<SkillsSection />
			<ExperienceSection />
			<ContactSection />
		</main>
	);
}
