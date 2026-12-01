import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { preconnect } from "react-dom";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import appCss from "../styles.css?url";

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
			{
				title: "TanStack Start Starter",
			},
		],
		links: [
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
});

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
