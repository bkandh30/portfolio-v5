import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { preconnect } from "react-dom";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { portfolio } from "../data/portfolio";
import appCss from "../styles.css?url";

const { site } = portfolio;

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			// Each page sets its own title; the 404 page sets it in NotFound.
			{ property: "og:site_name", content: site.name },
			{ property: "og:locale", content: site.locale },
		],
		links: [
			// The SVG for current browsers; the ICO (16, 32 and 48px) for older ones
			// and for tools that only fetch /favicon.ico. Its sizes value stops
			// Chrome from picking the ICO over the SVG.
			{ rel: "icon", href: "/favicon.ico", sizes: "32x32" },
			{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
			{ rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
			{
				rel: "stylesheet",
				// Only the weights the page renders: Inter 400 and 500 (labels), Inter
				// Tight 400 and 600 (the wordmark), and Plex Mono 400. Inter and Inter
				// Tight are variable fonts, so each range is still one file; ranges
				// keep Google's stylesheet smallest.
				href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono&family=Inter+Tight:wght@400..600&family=Inter:wght@400..500&display=swap",
			},
			{
				rel: "stylesheet",
				href: appCss,
			},
		],
	}),
	shellComponent: RootDocument,
	notFoundComponent: NotFound,
});

// The router's default 404 content, plus a real title. React moves the title
// into the head. The page still returns a 404 status.
function NotFound() {
	return (
		<>
			<title>{`Page not found | ${site.name}`}</title>
			<p>Not Found</p>
		</>
	);
}

function RootDocument({ children }: { children: React.ReactNode }) {
	// React puts these hints at the top of the head, ahead of every stylesheet,
	// so the connections to Google Fonts open while the page's CSS is requested.
	// As plain links in head() they came after the stylesheets.
	preconnect("https://fonts.googleapis.com");
	preconnect("https://fonts.gstatic.com", { crossOrigin: "anonymous" });

	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body>
				<SiteHeader />
				{children}
				<SiteFooter />
				{import.meta.env.DEV ? (
					<TanStackDevtools
						config={{
							position: "bottom-right",
						}}
						plugins={[
							{
								name: "Tanstack Router",
								render: <TanStackRouterDevtoolsPanel />,
							},
						]}
					/>
				) : null}
				<Scripts />
			</body>
		</html>
	);
}
