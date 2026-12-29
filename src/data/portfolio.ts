// Draft content stays centralized so final copy can change without reshaping components.
export const portfolio = {
	// The page title, description, link previews, canonical link and structured
	// data. `public/robots.txt` and `public/sitemap.xml` repeat the address;
	// change all three together. Facts here must match Experience and the resume.
	site: {
		name: "Bhavya Kandhari",
		firstName: "Bhavya",
		lastName: "Kandhari",
		title: "Bhavya Kandhari | Backend Software Engineer",
		// About 150 characters, the most Google shows.
		description:
			"Backend software engineer at Soft Point, previously at PayPal and Visa. Go, Python and Java services built to stay correct when things fail.",
		jobTitle: "Software Development Engineer",
		employer: "Soft Point",
		schools: ["Arizona State University", "Amity University"],
		url: "https://bhavyakandhari.vercel.app/",
		locale: "en_US",
		// The link-preview image. LinkedIn and Slack keep old copies by address,
		// so a changed image needs a new file name.
		image: {
			src: "/og-image.png",
			width: 1200,
			height: 630,
			alt: "Bhavya Kandhari, Backend Software Engineer",
		},
	},
	hero: {
		// One two-tone sentence: the lead in Ink, the rest in Quiet Slate.
		// Budget: 25 words, 4 lines on desktop.
		statement: {
			lead: "Hi, I'm Bhavya.",
			continuation:
				"A backend engineer who turns ambiguous requirements into production-ready services.",
		},
		actions: {
			primary: { label: "See my work", href: "/#work" },
			secondary: { label: "Get in touch", href: "/#contact" },
		},
		availability: "Open to opportunities",
		portrait: {
			src: "/images/bhavya-kandhari-cutout.webp",
			// A half-size copy for phones and 1x screens. Remake it from the final
			// portrait when that arrives.
			srcSet:
				"/images/bhavya-kandhari-cutout-432.webp 432w, /images/bhavya-kandhari-cutout.webp 864w",
			alt: "Portrait of Bhavya Kandhari",
			width: 864,
			height: 1080,
		},
		// Must match the current and past roles in Experience.
		note: {
			role: "Software Development Engineer, Soft Point",
			previously: "Previously at PayPal, Visa and EY",
		},
	},
	work: {
		// One two-tone sentence. Budget: 20 words, 3 lines.
		statement: {
			lead: "Selected work.",
			continuation: "Projects I've built, and the decisions behind them.",
		},
		// The lead project sits beside the statement and then in the colour field.
		// The future flagship replaces Scouttrace here with content changes only.
		// Budget: 2 sentences.
		lead: {
			name: "Scouttrace",
			summary:
				"I built the authenticated path from discovery and import through persisted processing states and streaming AI summaries.",
			stack: [
				"TanStack Start",
				"TypeScript",
				"PostgreSQL",
				"Prisma",
				"Better Auth",
			],
			links: [
				{ label: "Live product", href: "https://scouttrace.vercel.app/" },
				{ label: "Source", href: "https://github.com/bkandh30/scouttrace" },
			],
			// The dashboard from the public landing page; its items are demonstration
			// data. A screen from the logged-in app would be stronger.
			image: {
				src: "/images/projects/scouttrace-dashboard.webp",
				alt: "Scouttrace dashboard showing saved items with Completed and Pending states",
				width: 2048,
				height: 822,
			},
			// One decision, explained over the screen without covering what it explains.
			// `code` is a real term or state from the project; arrows and bars are
			// drawn in violet.
			note: {
				title: "Why I persisted every state",
				body: "So a failed import stays visible instead of disappearing.",
				code: "pending → processing → completed | failed",
			},
		},
		// Compact rows on Pale Paper. Each diagram must match the source: the first
		// node leads to each branch, and each branch is a chain.
		supporting: [
			{
				name: "EchoForge",
				summary:
					"A text-to-speech workspace. I modeled organization-owned voices and generations, and connected typed APIs to a Python speech service and generated media.",
				stack: [
					"Next.js",
					"TypeScript",
					"tRPC",
					"PostgreSQL",
					"Python",
					"FastAPI",
					"Modal",
					"Cloudflare R2",
				],
				links: [
					{ label: "Live product", href: "https://echoforgelabs.vercel.app/" },
					{ label: "Source", href: "https://github.com/bkandh30/echoforge" },
				],
				diagram: {
					label:
						"EchoForge: typed tRPC APIs lead to Prisma and PostgreSQL for records, to a FastAPI speech service on Modal, and to Cloudflare R2 for generated media",
					from: "tRPC",
					branches: [
						["Prisma", "PostgreSQL"],
						// One node: Modal hosts the FastAPI service, it is not a next step.
						["FastAPI on Modal"],
						["Cloudflare R2"],
					],
				},
			},
		],
	},
	how: {
		// The page's one larger statement: Display size, two-tone.
		statement: {
			lead: "How I build.",
			continuation: "I decide; the agent types.",
		},
		// The featured principle: a lead paragraph (18px, two or three sentences),
		// then one annotated pull request as its evidence.
		lead: "I write the spec and the checks first. An AI agent writes the change, and I review and measure it before it merges. When it is wrong, I fix the spec, not the code.",
		// PLACEHOLDER: no real Go concurrency work of Bhavya's is on hand. Replace
		// the pull request and its notes with a real one before launch; the
		// flagship project is the likely source. The layout takes any pull request.
		source: { name: "a pull request of mine", detail: "" },
		pullRequest: {
			title: "fix: bound concurrent fetches and stop dropping errors",
			state: "Merged",
			checks: ["go vet", "go test -race", "golangci-lint", "Build"],
			file: "internal/sync/fetch.go",
			signature:
				"func (s *Syncer) FetchAll(ctx context.Context, ids []string) ([]Record, error)",
			// Two-space indents. Keep each line short enough to fit its pane at
			// 1440px (about 50 characters); longer lines scroll inside the pane.
			before: [
				"  var wg sync.WaitGroup",
				"  var mu sync.Mutex",
				"  var out []Record",
				"  for _, id := range ids {",
				"    wg.Add(1)",
				"    go func(id string) {",
				"      defer wg.Done()",
				"      r, _ := s.client.Get(ctx, id)",
				"      mu.Lock()",
				"      out = append(out, r)",
				"      mu.Unlock()",
				"    }(id)",
				"  }",
				"  wg.Wait()",
				"  return out, nil",
			],
			after: [
				"  out := make([]Record, len(ids))",
				"  g, ctx := errgroup.WithContext(ctx)",
				"  g.SetLimit(8)",
				"  for i, id := range ids {",
				"    g.Go(func() error {",
				"      r, err := s.client.Get(ctx, id)",
				"      if err != nil {",
				'        return fmt.Errorf("fetch %s: %w", id, err)',
				"      }",
				"      out[i] = r",
				"      return nil",
				"    })",
				"  }",
				"  return out, g.Wait()",
			],
		},
		// Work's annotation note: a title, one sentence, an optional code strip.
		// Exactly three, in this order.
		notes: [
			{
				title: "My spec",
				text: "At most eight calls to the upstream at once. Keep the input order. One failure stops the rest and reaches the caller.",
			},
			{
				title: "The agent's change",
				text: "An errgroup with a limit replaced the WaitGroup, the mutex, and the error it threw away.",
				code: "g.SetLimit(8)",
			},
			{
				title: "My check",
				text: "Ran it under the race detector with 5,000 IDs and an upstream that fails halfway.",
				code: "go test -race -count=20 ./internal/sync",
			},
		],
		// The other two principles, as text only. Evidence comes from jobs
		// (described without internal detail), this site's documented process, or
		// the future flagship; never from the tutorial-built projects. Budget: a
		// short title and two sentences. A source's detail carries its own leading
		// punctuation.
		principles: [
			{
				title: "I make failure visible.",
				description:
					"When work can fail, I give the failure a place to land and someone to tell, instead of letting it disappear in a log.",
				source: {
					name: "Soft Point",
					detail:
						", where retried settlement messages no longer duplicate, and errors are classified and audit-logged.",
				},
			},
			{
				title: "I ship the smallest useful version.",
				description:
					"I look for the smallest change that fixes the real problem, then measure whether it did.",
				source: {
					name: "Soft Point",
					detail:
						", where replacing emulated Docker builds with Go cross-compilation cut median build time from 8 to 2 minutes.",
				},
			},
		],
	},
	github: {
		// One two-tone sentence that also says what the calendar covers.
		// Budget: 20 words, 2 lines on desktop.
		statement: {
			lead: "In public.",
			continuation:
				"My day-to-day engineering is in private repositories, so this is side projects only.",
		},
		username: "bkandh30",
		profile: {
			label: "View GitHub profile",
			href: "https://github.com/bkandh30",
		},
		stats: {
			contributions: "Contributions",
			activeDays: "Active days",
			longestStreak: "Longest streak",
			repositories: "Repos with commits",
		},
		// Under the calendar, beside the profile link: what the year covers.
		coverage: "Public repositories, last 12 months",
		empty: {
			title: "No public activity in the last year",
			description:
				"Recent work hasn't been published yet. Everything that is public lives on my GitHub profile.",
		},
		unavailable: {
			title: "Live activity is unavailable right now",
			description:
				"GitHub's contribution data couldn't be loaded. My public repositories are always available on my profile.",
		},
	},
	skills: {
		// One two-tone sentence. Budget: 20 words, 3 lines.
		statement: {
			lead: "How my stack fits together.",
			continuation:
				"Each layer hands off to the next, and every tool names where I've used it.",
		},
		// Names in a tool's evidence that are employers: they are set a shade
		// darker than project names, and a tool citing one gets the
		// professional-use dot. Must match the evidence spelling below.
		employers: ["Soft Point", "PayPal", "Visa", "EY"],
		// The key under the stage, explaining the dot.
		professionalKey: "Used in a professional role",
		// The stack drawn as the system it is: Client, APIs, Services and Data left
		// to right, on a Platform base. Every tool names where it was used, so each
		// skill carries its own proof. Mapped from the resume (December 2026) and
		// the projects' source. Left off because no role or project names them:
		// AWS, GCP, Kubernetes, Terraform, RabbitMQ and Pub/Sub.
		layers: [
			{
				name: "Client",
				role: "Interfaces people use",
				tools: [
					{ name: "React", evidence: "EY, Scouttrace, EchoForge" },
					{ name: "TypeScript", evidence: "Scouttrace, EchoForge, this site" },
					{ name: "Next.js", evidence: "EchoForge" },
					{ name: "TanStack Start", evidence: "Scouttrace, this site" },
					{ name: "Tailwind CSS", evidence: "Scouttrace, this site" },
				],
			},
			{
				name: "APIs",
				role: "Contracts between systems",
				tools: [
					{ name: "REST APIs", evidence: "PayPal, Visa, EY" },
					{ name: "OAuth 2.0", evidence: "Visa" },
					{ name: "JWT", evidence: "Visa, EY" },
					{ name: "tRPC", evidence: "EchoForge" },
				],
			},
			{
				name: "Services",
				role: "Where most of my production work lives",
				// The one Night panel, larger and raised.
				core: true,
				tools: [
					{ name: "Go", evidence: "Soft Point" },
					{ name: "Java", evidence: "Visa, EY" },
					{ name: "Spring Boot", evidence: "Visa, EY" },
					{ name: "Python", evidence: "PayPal, EchoForge" },
					{ name: "FastAPI", evidence: "PayPal, EchoForge" },
					{ name: "Kafka", evidence: "Visa" },
					{ name: "Node.js", evidence: "Scouttrace, EchoForge" },
				],
			},
			{
				name: "Data",
				role: "Storage and access",
				tools: [
					{
						name: "PostgreSQL",
						evidence: "PayPal, Visa, EY, Scouttrace, EchoForge",
					},
					{ name: "MySQL", evidence: "Soft Point" },
					{ name: "Redis", evidence: "Visa" },
					{ name: "Prisma", evidence: "Scouttrace, EchoForge" },
				],
			},
			{
				name: "Platform",
				role: "Build, ship, and run everything above",
				// The base: a full-width row under the four layers on desktop.
				base: true,
				tools: [
					{ name: "Docker", evidence: "Soft Point, Visa" },
					{ name: "Oracle Cloud", evidence: "Soft Point" },
					{ name: "Testcontainers", evidence: "Soft Point" },
					{ name: "GitHub Actions", evidence: "This site" },
					{ name: "Vercel", evidence: "Scouttrace, this site" },
					{ name: "Cloudflare R2", evidence: "EchoForge" },
				],
			},
		],
	},
	experience: {
		// A split heading: the two-tone statement on the left, the lead sentence
		// on the right. Statement budget: 20 words, 2 lines.
		statement: {
			lead: "Where I've worked.",
			continuation: "Backend services that keep working.",
		},
		// One sentence, 18px. Describes the range of the work; it should not
		// narrow Bhavya to one domain such as payments.
		lead: "Go at Soft Point, Python at PayPal, Java at Visa and EY: different stacks, the same focus on services that stay correct when something fails.",
		// One table row each, newest first; must match the Opening's note and the
		// resume. Budget: one short paragraph of two sentences per role, describing
		// the work rather than listing resume bullets.
		roles: [
			{
				title: "Software Development Engineer",
				company: "Soft Point",
				dates: "May 2026 to present",
				highlights: [
					"Building event-driven Go services that generate settlement records for four card networks. The focus is reliability and extensibility: retries that can't settle twice, clear failure handling, and network layouts defined as data instead of code.",
				],
			},
			{
				title: "Software Development Engineer 1",
				company: "PayPal, contract",
				dates: "Nov 2025 to May 2026",
				highlights: [
					"Built backend services in Python and FastAPI for operational workflows, focused on request validation, asynchronous processing and faster PostgreSQL queries. Also made event-driven processing recover cleanly from failures.",
				],
			},
			{
				title: "Software Development Engineer",
				company: "Visa",
				dates: "Aug 2024 to Oct 2025",
				highlights: [
					"Built payment authorization services in Java and Spring Boot, covering transaction validation, API performance and secure access. Also worked on Kafka event handling and the logging and tracing behind production support.",
				],
			},
			{
				title: "Associate Software Engineer",
				company: "EY",
				dates: "Sep 2020 to Jul 2023",
				highlights: [
					"Developed enterprise workflow services in Java and Spring Boot, with an emphasis on business validation and maintainable service layers. Also built responsive React interfaces on those APIs, and the tests behind each release.",
				],
			},
		],
		// Two compact rows at the end of the same table. Degree names follow the
		// resume; the dates come from the legacy portfolio.
		education: [
			{
				degree: "Master of Computer Science",
				school: "Arizona State University",
				dates: "Aug 2023 to May 2025",
			},
			{
				degree: "Bachelor of Technology in Computer Science and Engineering",
				school: "Amity University",
				dates: "Aug 2017 to May 2021",
			},
		],
	},
	contact: {
		// The page's closing statement: one Display line, two-tone.
		statement: {
			lead: "Let's talk.",
			continuation: "I'm open to new roles and to relocation.",
		},
		email: {
			address: "bhavyakandhari.sde@gmail.com",
			send: "Send email",
			copy: { idle: "Copy email", copied: "Copied", failed: "Copy failed" },
			announcements: {
				copied: "Email address copied to clipboard.",
				failed: "Couldn't copy automatically. Select the address to copy it.",
			},
		},
		// Quiet text links under the actions; each opens in a new tab, as the
		// Header's Resume does.
		links: [
			{ label: "LinkedIn", href: "https://linkedin.com/in/kandharibhavya" },
			{ label: "GitHub", href: "https://github.com/bkandh30" },
			{ label: "Resume", href: "/resume.pdf" },
		],
	},
	footer: {
		builtWith: [
			{ label: "TanStack Start", href: "https://tanstack.com/start" },
			{ label: "TypeScript", href: "https://www.typescriptlang.org" },
			{ label: "Tailwind CSS", href: "https://tailwindcss.com" },
		],
		owner: "Bhavya Kandhari",
	},
} as const;
