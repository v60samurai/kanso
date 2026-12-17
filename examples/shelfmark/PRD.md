# PRD: Shelfmark, the counter

Everything here is made up: the library, the tools, the people and the numbers.

## 1. Problem

Haldane Street Tool Library lends 80 tools from four racks, one tool to a shelf. It is run by volunteers, and most of them work one Saturday a month. Last month 11 of 48 returns went back to the wrong shelf, and a loan takes about four minutes, because the list is a spreadsheet and the racks are in the next room.

## 2. Who it is for

- **The volunteer at the counter**, on a tablet, with a queue.
- **The same volunteer in the racks**, with a tool in one hand and a phone in the other.

## 3. What we are building

One screen, the **Counter**. It answers one question first: which shelf.

- One field takes a tool number or a name. The slip for that tool shows as you type.
- The slip: the shelf, where that shelf is in its rack, what the tool is, what goes out with it, and what is wrong with it.
- A tool is on its shelf, out, late, or in repair. On the shelf, you type a member number and lend it. Out or late, you take it back. In repair, you can do nothing but read why.
- A list of what is due back today. Choosing a line fills the field.

## 4. Decided

- The layout: the field on top, the slip under it, today's list under that.
- It must work without a mouse. The field has a barcode scanner on it, and a scanner types the number and presses Enter.
- A static page: HTML, CSS and a little JavaScript. No framework, no build step, no component library. Nothing on it needs to move.

## 5. Constraints

- A tool can have a long name, no parts and no notes. Two tools can have the same name.
- A wrong member number must say what to do, and must not clear the field.

## 6. Out of scope

Sign-in, payments, adding tools, a public page.
