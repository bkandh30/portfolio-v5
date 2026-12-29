import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "../components/contact-section";
import { ExperienceSection } from "../components/experience-section";
import { GitHubSection } from "../components/github-section";
import { HeroSection } from "../components/hero-section";
import { HowSection } from "../components/how-section";
import { SkillsSection } from "../components/skills-section";
import { WorkSection } from "../components/work-section";
import { portfolio } from "../data/portfolio";
import { getGitHubActivity } from "../lib/github";

// The page only changes with GitHub's data, so the CDN keeps a copy and serves
// it straight away, refreshing in the background. Visitors never wait on
// GitHub; a failure is kept for five minutes, a good result for an hour.
// Browsers always ask again (max-age=0), so a new deploy shows at once.
const ONE_HOUR = 60 * 60;
const FIVE_MINUTES = 5 * 60;
const ONE_DAY = 24 * ONE_HOUR;

const { site, hero, contact } = portfolio;
// Link previews need the image's full address, not a path.
const imageUrl = new URL(site.image.src, site.url).href;

// Tells search engines who the page is about, from facts the page shows.
const profile = {
	"@context": "https://schema.org",
	"@type": "ProfilePage",
	url: site.url,
	mainEntity: {
		"@type": "Person",
		name: site.name,
		url: site.url,
		image: new URL(hero.portrait.src, site.url).href,
		jobTitle: site.jobTitle,
		worksFor: { "@type": "Organization", name: site.employer },
		alumniOf: site.schools.map((name) => ({
			"@type": "CollegeOrUniversity",
			name,
		})),
		sameAs: contact.links
			.filter((link) => link.href.startsWith("https://"))
			.map((link) => link.href),
	},
};

export const Route = createFileRoute("/")({
	head: () => ({
		meta: [
			{ title: site.title },
			{ name: "description", content: site.description },
			{ property: "og:type", content: "profile" },
			{ property: "og:title", content: site.title },
			{ property: "og:description", content: site.description },
			{ property: "og:url", content: site.url },
			{ property: "og:image", content: imageUrl },
			{ property: "og:image:type", content: "image/png" },
			{ property: "og:image:width", content: String(site.image.width) },
			{ property: "og:image:height", content: String(site.image.height) },
			{ property: "og:image:alt", content: site.image.alt },
			{ property: "profile:first_name", content: site.firstName },
			{ property: "profile:last_name", content: site.lastName },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: site.title },
			{ name: "twitter:description", content: site.description },
			{ name: "twitter:image", content: imageUrl },
			{ name: "twitter:image:alt", content: site.image.alt },
			{ "script:ld+json": profile },
		],
		links: [{ rel: "canonical", href: site.url }],
	}),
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
