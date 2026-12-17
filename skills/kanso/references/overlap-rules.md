# Overlap rules (locked)

| Job | Emil | Jakub | Rule |
|---|---|---|---|
| Motion values | /animate, /review-animations, /apple-design | better-motion | Project motion tokens win first. Then Emil wins on feel: whether to animate, curve, duration, spring, press scale, stagger and reduced motion. better-motion supplies recipes Emil doesn't spell out: icon cross-fades, shared layoutId, animated height, AnimatePresence mode and skipping state animation on first render, using Emil's values. /apple-design adds the reasoning for springs and momentum. /review-animations is the only motion judge. |
| Known conflicts | Press scale(0.97), stagger 30 to 80ms, spring bounce 0.2 | Press scale 0.96, stagger 100ms, spring bounce 0 | Use Emil's values, so the review gate never flags what the builder just wrote. |
| Breaking | /break-ui: worst-case data in the real UI behind a dev-only toggle, with a fix per break | /break: one component under every scenario on a harness page, reports and fixes only when asked | /break-ui runs on every build and owns the fixes. /break runs only when one component needs every scenario side by side. Its findings go to the owner it names, and fixes follow /break-ui. |
| Directions | /prototype: 2 to 4 directions on an isolated surface, never touches production | /variant: 3 versions of one existing component in the real page, on one axis (structure, density, emphasis, type, voice) | /prototype explores a new screen or flow before the direction is picked. /variant refines one component after that. Both stop at Harshit's pick (G1). |
| Review scope | /review-animations: motion in the diff | /interface-review: the diff. /better-interface: a whole screen, flow or app | /interface-review gates the branch. /better-interface runs on audit-only jobs and whole screens. Motion findings from either go to /review-animations. |
| Design to code | Paper holds the approved design | /build-design: builds to match a design and compares the result | The approved Paper frames are the design. /build-design maps them onto existing tokens and components and lists every deviation for Harshit. |

Precedence overall, kept from design-stack: Harshit's request, then the product's design system, then the project contracts, then a specialist skill's own rules.
