# Paper and Mobbin

**Paper is the design source of truth.** Harshit comments, edits and approves there. After G2 the canvas and DESIGN.md must agree with the system frame. When they differ, Paper wins and the canvas gets a new version.

## First pass

1. Load the Paper guide through its MCP, then find or create one file for the project.
2. In a repo with components, sync its coss ui components and tokens into a Components frame as Paper Components, linked to their files. Refresh the ones whose code changed at the start of every later pass.
3. Draw one **Design System** frame: values, type scale, palette, signature pieces, components, motion notes. Copy them from the canvas.
4. Draw one proof screen with it, at 390px and 1440px: the landing page for a site, the core screen for an app. Don't tune the system before this screen exists, and build nothing beyond it.
5. Record it: `page v1 --link <page link>`.

## Each round

1. Read every open comment with the Paper MCP, and compare the page with what you last wrote. A small change Harshit made by hand is a comment too: pass it as `--edit`.
2. Make a **new page**. Never change the old one: he compares them and rolls back.
3. Update the system frame with each accepted change, then the screen.
4. Record the round with `page v2`, every comment and what it changed. Load /learn-taste.

## When Paper can't be reached

Say so and stop. Paper is where he comments. If he says to go on without it, draw the same frames as HTML under `.kanso/paper/`, one file per version, and record the change with `decide`.

## Mobbin, Refero, Taste Search

Mobbin first: flows, screens and website sections. Save picks to one collection per project, with a comment on why. Refero when Mobbin is down or thin. Taste Search on landing pages only. The gallery at https://www.ui-skills.com/design-md shows the DESIGN.md format, never a look to copy.
