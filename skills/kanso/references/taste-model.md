# Where taste lives

| Layer | File | Written by | Scope |
|---|---|---|---|
| Taste canvas | `taste/<slug>/` | /extract-taste, /refine-taste | One look: values, rules, Swaps, Avoid and coded pieces. Never the source's logo, words or photos |
| Taste decisions | `taste/<slug>/decisions.md` | /refine-taste | Every later version of that taste holds them |
| Project contract | `DESIGN.md` | /create-design-md for tokens and system, Kanso after G3 for rules | One product |
| Harshit's profile | `~/.kanso/profile.md` | Kanso after G3, only for rules he says apply everywhere | Every project |
| Taste library | `~/.kanso/library/<slug>/` | `taste save`, after G2, with his yes | Every project |

## How a correction travels

1. He comments in Paper. `page v2 --comment "<his words> => <change>" --system "<change on the system frame>"` records it.
2. When the change moves a value, add `--sets "--taste-accent: #0a5"`. That value is now part of the approved language.
3. After G2 Kanso compares the approved language with the newest canvas. A value that is missing sends you back to /refine-taste for a new version. `taste save` refuses until the canvas holds everything he approved.
4. So the library holds what he approved, not what was extracted, and the next project starts there.
5. A rule approved at G3 with `--to taste` takes the same road. With `--sets` it moves a value: new canvas version, DESIGN.md, library. Either way its words go into the taste's `decisions.md`, so the next project reads them at G0, and two projects that share a taste both keep theirs. Send a rule there when it belongs to the look. Keep it in DESIGN.md when it is about this product.

A correction about one screen stays in that screen.

## Reading a canvas

Read the `:root` values and the header rules, then only the pieces of the kinds the work needs. Where the canvas, DESIGN.md and the frames are all silent, choose what its Application piece would.

## What never leaves the machine that extracted it

`source.*`, the picture of someone else's work. It is gitignored in the project, and `taste save` leaves it behind. Give the Source piece this, so the canvas still reads without it:

```html
<img src="source.png" alt="First screen of example.com" onerror="this.replaceWith('Source kept out of this copy: https://example.com')">
```

The library is append only. A version another project changed is never written over: `taste save` refuses, and you pick a new slug.
