import { type RefObject, useEffect, useState } from "react";

// True while an element's content is wider than its box. A scroll area uses it
// to take a Tab stop only when there is something to scroll, so keyboard users
// are not stopped on panels that fit.
export function useOverflowsX(ref: RefObject<HTMLElement | null>) {
	const [overflows, setOverflows] = useState(false);

	useEffect(() => {
		const element = ref.current;
		if (!element) return;

		const update = () =>
			setOverflows(element.scrollWidth > element.clientWidth + 1);
		update();

		// The box resizes with the viewport; the content widens once the web
		// fonts arrive.
		const observer = new ResizeObserver(update);
		observer.observe(element);
		document.fonts?.ready.then(update);

		return () => observer.disconnect();
	}, [ref]);

	return overflows;
}
