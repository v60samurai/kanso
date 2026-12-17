# Gesture checklist

A review check after /gestures. The lessons come from Sonner and Vaul, both by Emil Kowalski.

- Use CSS transitions, not keyframes, for anything that can retrigger.
- Dismiss on speed as well as distance. Sonner dismisses past a threshold or above 0.11 px per ms.
- Pause auto-dismiss timers on hover and while the tab is hidden.
- In a stack, give every item the front item's height.
- While dragging, set transform on the element itself, not an inherited CSS variable.
- Damp drags past the edge, ignore extra fingers until release, and block drag for 100ms after a scroll reaches the top.
- Sheets use cubic-bezier(0.32, 0.72, 0, 1) at 500ms and use visualViewport to stay above the keyboard.
