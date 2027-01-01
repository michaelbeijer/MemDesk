<p align="center">
  <img src="icons/icon.svg" width="112" height="112" alt="">
</p>

<h1 align="center">MemDesk</h1>

<p align="center">
  <b>A Kanban board, a notebook and your week, inside Gmail.</b><br>
  Every card is an email. Every note is a message in your own mailbox.<br>
  Your calendar with your tasks in it. No server, no database, nothing to sign up for.
</p>

<p align="center">
  <img alt="Version 0.49.0" src="https://img.shields.io/badge/version-0.49.0-6D28D9">
  <img alt="Chrome, Manifest V3" src="https://img.shields.io/badge/Chrome-Manifest%20V3-7C3AED">
  <img alt="Android: Gmail panel and home-screen app" src="https://img.shields.io/badge/Android-panel%20%2B%20app-8B5CF6">
  <img alt="No server" src="https://img.shields.io/badge/server-none-9F67FA">
  <a href="LICENSE"><img alt="Source available" src="https://img.shields.io/badge/licence-source%20available-A78BFA"></a>
</p>

<p align="center">
  <a href="https://memdesk.app">memdesk.app</a> ·
  <a href="https://memdesk.app/demo/">Try the demo</a> ·
  <a href="https://memdesk.app/docs/">Help</a> ·
  <a href="#what-it-does">What it does</a> ·
  <a href="SETUP.md">Set it up</a> ·
  <a href="#usage">How to use it</a> ·
  <a href="#privacy">Privacy</a>
</p>

<p align="center">
  <img src="images/hero.jpg" width="100%" alt="Three Chrome windows, one for each tab - the board, the notes and the calendar - with the phone app's week in front of them">
</p>

## What it does

### 📋 A board made of your email

Columns are Gmail labels and cards are threads. Drag a card and its label
moves with it; drop it on **Done** and it leaves the Inbox. Give a card your
own title, a note and a colour without touching the email itself. Light or
dark, as Chrome is, or a theme of your choice: Dark, Sage or Midnight.

<img src="images/board.jpg" width="100%" alt="The board in Gmail: To do, Doing, Waiting and Done, half in light mode and half in dark">

### ✉️ Right where you read

While you read an email, one button in Gmail's top bar says where it is on
the board, and files it in a column without opening the board.

<img src="images/gmail.jpg" width="100%" alt="An email open in Gmail, with the On board: Doing menu open below it">

### 📝 Notes that live in Gmail

Headings, bold and italics, lists, checklists you tick, links, tables you
can sort, boards of cards you drag between columns, and pictures you size
with a drag. Notes save as you type, and a
paste from Word, Google Docs, Excel, a web page or Markdown arrives
formatted, a table as a table; paste a screenshot and it is in. Folders nest
as deep as you like, and fold away when the tree gets long; star the notes
and folders you use most and they wait at the top, on every device.

<img src="images/notes.jpg" width="100%" alt="The notes: nested folders on the left, the list in the middle, a checklist note open on the right">

### ✏️ A Scratchpad, always at hand

One note for whatever needs writing down right now, and the same one on every
computer and phone, so a line jotted on the train is waiting at your desk. It
floats over the board, the notes and the calendar alike: one click on the
**Scratchpad** bar at the bottom right opens it in the middle of the screen,
and Esc puts it away again. Pin it, and it opens by itself, cursor blinking,
every time MemDesk does.

<img src="images/scratchpad.jpg" width="100%" alt="The Scratchpad floating over the notes in Chrome, and on a phone">

### 🔎 Search that shows you where

The words you searched for are marked in the list and in the open note, with
a find bar to step from one to the next.

<img src="images/search.jpg" width="100%" alt="A search for termbase, marked in the results and in the open note">

### 📅 Your week, tasks and all

A third tab: your Google Calendar with Google Tasks woven into it. The week
by the hour, as in Google Calendar (with a second time zone beside yours if
you like), or as two rows; the month, or the next four weeks as one list. A
task with
a date sits in its day, ready to tick; the ones without a date, and any that
are overdue, wait at the side; a task made from an email opens the email.
Every calendar and task list shows or hides with one click. On the phone it is
the week as two columns of days, with the month as the eighth, swiped to the
next week - or the whole month, a tap on a day opening its week. And it works both ways: open an event and change it, tick a task
off, drag either to another day or an event to another time, drag an
event's bottom edge to change when it ends, click an empty hour to add one,
or press **+** on a day and type "Dentist 14:30" - it all goes straight to
Google Calendar and Google Tasks.

<img src="images/calendar.jpg" width="100%" alt="The calendar in Gmail: the week by the hour, with a second time zone, beside a small month, the calendars and the tasks with no date; on a phone, the whole month">

### 📱 And on your phone

A home-screen app with the board, the notes and the calendar: the board one
column to a screen, swiped sideways; your notes, with the same editor, folders
and search as in Chrome, and the Scratchpad a tap away; your week as two
columns of days. It opens on the phone's own copy of the notes and the
Scratchpad, so you can type before Gmail has even answered; if it was
changed on your computer meanwhile, both changes are kept. The board, too,
shows at once as you last saw it, and catches up with Gmail behind it. And a panel in the Gmail app puts
the open email on the board, one tap for its column.

<img src="images/phone.jpg" width="100%" alt="Three phones: the board, the Scratchpad, and the week as two columns of days">

### 🔒 Yours alone

There is no MemDesk server and no account to make. The board and the notes
are views of your own mailbox, and the calendar of your own Google Calendar
and Tasks, through Google's API, from your own browser. (A licence key, once
licences are on sale, is checked with Lemon Squeezy, the shop that sells
them: the key, and nothing of your mail.) MemDesk never sends
mail and never deletes mail; in the calendar it deletes an event or a task
only when you ask, confirm, and let its Undo pass. See [Privacy](#privacy).

## How it works

A Kanban board and a notes system inside Gmail, for one person, backed
entirely by Gmail itself.

Every card is a Gmail thread and every column is a Gmail label (`_Board/To do`,
`_Board/Doing`, `_Board/Waiting` and `_Board/Done` to start with). Moving a card
moves the label. Every note is a message in your own mailbox, never sent, filed
under `_Notes`. There is no separate database and no server: the board and the
notes are views of your mailbox. Because they are ordinary labels and messages,
they show up in the Gmail app on your phone too, so you can file a thread from
the train and see it on the board later, or look up a note. The leading
underscore sorts both labels to the top of Gmail's label list. The board and the
notes editor themselves only exist in desktop Chrome; on a phone, the **phone
panel** (a small Gmail add-on you install for yourself, see below) puts the
open email in a column from inside the Gmail app, and the **phone app** puts
the board, the notes, with the full editor, and the calendar on your home
screen.

The **Calendar** tab reads and changes Google Calendar and Google Tasks with
a sign-in of its own, asked for the first time you open it, so the board and
the notes never depend on it.

Version 0.49.0 (called Supermail until 0.17.1). Plain JavaScript, Manifest V3, no build step and no runtime
dependencies for the extension; the phone panel is one generated Apps Script
file.

## Getting started

**Sent a link to MemDesk?** Then **[INSTALL.md](INSTALL.md)** is all you
need: add it to Chrome, click **Connect Gmail**, done - about two minutes.

**Setting up your own copy** from this repository? **[SETUP.md](SETUP.md)**
walks through it step by step:

1. **The extension** (Chrome on a computer): download, load it in
   `chrome://extensions`, and connect it to Gmail through a free Google Cloud
   project of your own. About 15 minutes, once.
2. **The phone panel** (the Gmail app): paste two files into a new Apps Script
   project. About 5 minutes.
3. **The phone app** (a home-screen icon): one more click in that same
   project. About 3 minutes.

It works with Google Workspace and with @gmail.com accounts.

The manifest carries a public `key`, so the extension ID - and with it the
redirect URI that every user's OAuth client needs - is the same on every
install:

| | |
|---|---|
| Extension ID | `lfeogecmdohgofbifobhkolapmjikdih` |
| Redirect URI | `https://lfeogecmdohgofbifobhkolapmjikdih.chromiumapp.org/` |

The matching private key is not in the repository and is not needed to load the
extension. It only matters if you ever pack a `.crx`.

## Usage

- **Open the board** with the **Board** button in Gmail's top bar, beside the
  search box (in a narrow window: icons only, and in a very narrow one at the
  bottom left), the toolbar icon, or **Alt+Shift+K**. Change the shortcut at
  `chrome://extensions/shortcuts`. Press **Esc** to close it.
- **The MemDesk logo** at the top left opens a small menu: the version you
  have, the website and the privacy page, **Theme**, **Compact cards** and **Background picture**. In the phone app it also has
  **Advanced: startup timings**, how long the app took to open, for finding
  out what is slow.
- **Themes.** **Theme** in the logo's menu picks how MemDesk looks:
  **Automatic** (light or dark, as your computer or phone is set; the
  default), **Light**, **Dark**, **Sage** (soft green) or **Midnight** (deep
  navy and violet). The board, the notes, the Scratchpad, the calendar and
  every menu and dialogue change with it; the buttons in Gmail's own top bar
  keep following light or dark, to match Gmail. Each computer and phone
  keeps its own choice, so the phone app can be Midnight while Chrome stays
  Light.
- **Compact cards.** Tick **Compact cards** in the logo's menu to see more
  of a full board at once: each card shows only the sender and date, the
  subject and its labels, without the email preview (or your own note on
  the card). **Waiting on them** stays. Tick it again for full cards. Like
  the theme, each computer and phone keeps its own choice.
- **Background picture.** **Background picture…** in the logo's menu puts
  a photo of your choice behind the board, as in Trello: pick one from
  your computer (or, on a phone, your photos). Columns then end after their
  last card, so the picture shows under them. It is made smaller first (no
  side longer than 1920 pixels) and kept on that computer or phone only,
  never in Gmail, so each can have its own. **Remove background picture**
  takes it away again.
- The first time you open it, the board creates any column labels that are
  missing, plus their parent (`_Board`) so Gmail nests them in the sidebar.
- Columns remember their label's id as well as its name, so renaming a label in
  Gmail itself (say `Board` to `_Board`, which renames every column label under
  it) is followed rather than answered with a fresh, empty label. New columns
  go under whatever parent the existing ones share.
- **Your columns are the same everywhere.** The column layout (titles,
  labels, order, which column archives and which chimes) is kept in Gmail,
  as one message called **Board layout** under `_Board`, so every computer
  and the phone app show the same board. Saving the columns replaces that
  message; the old one goes to Trash, like an old version of a note. Each
  computer and phone also keeps a copy, used when Gmail cannot be reached.
  The first time a computer with columns of its own opens the board, its
  layout becomes the one in Gmail. The phone app's own copy never does, as
  it may be older; save the columns on the phone to make its layout the one.
- **Drag** a card to another column, or within a column to reorder it. A
  placeholder shows where it will land.
- Each card's **⋯** menu offers the same actions without a mouse: Open in Gmail,
  Move to another column, and Remove from board.
- **Edit card…** on the same menu gives a card your own title, a note and a
  colour. The title replaces the subject on the board, the note replaces the
  email preview, and the colour shows as a stripe down the card's left edge.
  None of it touches the email: the subject, the labels and what your
  correspondents see stay exactly as they were. Hover over a renamed card to see
  the email's real subject. "Use the email subject" in the editor, an empty note
  and "No colour" put the card back as it was. Enter saves from the title field,
  Ctrl+Enter from the note, and Esc cancels.
- **Click** a card to open the thread in Gmail. Ctrl-click or middle-click opens
  it in a new tab.
- The **+** on a column opens a search box that takes Gmail search syntax
  (`from:anna is:unread`). Leave it empty to list your Inbox. Click a result to
  add it to that column.
- **Done** archives on drop: moving a thread there also takes it out of the
  Inbox. You can switch this on or off for any column. A conversation with
  mail you haven't read yet (a reply that came after the board last
  loaded, say) moves to Done but stays in the Inbox, and the message that
  says so offers **Archive anyway**.
- **Done** chimes, too: a short, soft two-note sound when a card lands there,
  by drag, menu, search or the button in Gmail's top bar (not when you only
  reorder it). The column settings switch it on or off for any column;
  ticking the box plays it.
- **Remove from board** has a sound of its own: four soft notes rising to
  a settled close, from the card's ⋯ menu or the button in Gmail's top bar.
- The **columns button** in the header adds, renames, reorders and removes
  columns. Renaming a label there renames the Gmail label itself, so the mail
  filed under it stays put. Removing a column only takes it off the board. The
  Gmail label and its mail are left untouched. Every column's label is one
  of the board's own, under `_Board`: moving a card takes the board's labels
  on and off, and never one of yours.
- While you are reading a thread, a second button appears next to **Board**:
  **Add to board ▾**, or **On board: Doing ▾** if the thread is already on the
  board. Its menu files the thread without opening the board.
- Cards show the subject, the latest sender ("me" if it was you), how long ago
  the latest message arrived, two lines of the snippet, a message count, a star
  for starred threads, and bold text with a dot for unread ones.
- **Waiting on them**: a card whose latest message is yours (to someone else,
  with no reply being drafted) says so, in any column but Waiting and Done:
  the ball is in their court. Click it to move the card to the top of
  **Waiting** (or whichever column has "wait" in its name). Nothing moves by
  itself; "I'll start on it now" is yours to do, though you wrote last.
- **Colours from your Gmail labels**: give a label a colour in Gmail (the
  three dots beside it, **Label colour**), and every card whose conversation
  carries it shows the label's name as a small tag in that colour, with a
  stripe to match. A Gmail filter that labels mail (everything from
  `@supervertaler.com`, say) so colours its cards too. The board's own
  `_Board` labels, the notes' and Gmail's never count; with several coloured
  labels, the first two by name show, and the first gives the stripe. A
  colour you set with **Edit card…** wins over them.
- The board refreshes when you open it if what it shows is more than a minute
  old, and whenever you press the refresh button. Each column loads up to 100
  threads and says so when there are more.
- The setup page can move the buttons to a bottom corner, or hide them. In
  the top bar they are part of the bar, so nothing of Gmail's slides under
  them; in a corner, the last emails in the list can, and bottom right sits
  over Gmail's compose windows.

Card order within each column is stored in this browser (`storage.local`). The
column layout is kept in Gmail (above), with a copy in `storage.sync`; your card
edits are stored in `storage.sync`, so they follow your Chrome profile to other
computers. All of it is kept per Gmail account.

### Notes

- **Open the notes** with the **Notes** tab next to **Board** at the top of the
  board, or the **Notes** button beside **Board** in Gmail's top bar.
  The board reopens on whichever tab you used last.
- **More room for the note.** The folders and the list of notes each fold
  away to a slim strip with the **«** button at the top of their column. The
  folders' strip says Folders; the list's says which folder you are in and how
  many notes it has, and has **New** and **Search** buttons. Click a strip to
  bring its column back. To widen the note in one click, use the **⤢** button
  on the note's own bar: it folds both away,
  and clicked again brings both back. What you fold stays folded on this computer. A phone
  shows one thing at a time anyway, so it has no such buttons.
- **Folders** are in the column on the left: **All notes**, then your folders
  as a tree, each with how many notes it holds. Choose one to see only its
  notes (and to search only inside it). The **+** at the top makes a folder;
  a folder's **⋯** menu renames it (its subfolders come along), makes a
  subfolder, or deletes it - only once it is empty. Move a note by dragging it
  onto a folder (onto **All notes** to take it out of its folder), or with the
  folder button above the note. A new note starts in the folder you are
  looking at. A folder with subfolders has a small arrow beside it that folds
  them away (or the left and right arrow keys, on a folder): handy once the
  tree grows long. Which ones are folded is remembered on that computer. Each
  folder is a Gmail label under `_Notes` - `_Notes/Work`,
  `_Notes/Work/Clients` - so the same tree shows in Gmail's label list on the
  phone.
- **Favourites** sit at the top of the folders, above **All notes**: the
  notes and folders you star, in the order you starred them. Star a note with
  the star at the top of it (it turns yellow), and a folder with **Add to
  favourites** in its **⋯** menu. Click a favourite note to open it, or a
  favourite folder to see its notes; the star on a favourite's row takes it
  off again, as does the note's own star or the folder's menu. They are the
  same on every computer and phone: MemDesk keeps them in one message,
  "Favourites", under `_Notes` (never in your Inbox, never sent, and never
  shown in the list of notes), and changing them replaces it. A favourite
  note you delete, or folder you remove, just stops showing. On a phone they
  are at the top of the folders, which the app opens on.
- The list in the middle shows your notes, newest first, with their first lines.
- **Where you left off.** Notes opens on the folder you chose last and the
  note you had open last, on this computer. With no note open, the note's
  place shows your favourites and the eight notes edited most recently, as
  cards with their first lines: click one to open it.
- The **Scratchpad** floats over every tab. Closed, it is a small
  **Scratchpad** bar at the bottom right; click it (or the Scratchpad at the
  top of the list of notes) and it opens in the middle of the screen, with
  the page still showing round its edges and the cursor in it. Esc, the ✕,
  or a click on the page round it puts it away again. Its **pin** button
  decides how it starts: pinned, it opens by itself, ready to type, every
  time MemDesk opens; unpinned, it waits closed at the bottom right. This
  computer remembers which. It is one note, saved like any other (as
  "Scratchpad" under `_Notes`), and the same one on every computer and phone,
  so a line typed on the phone is waiting in Chrome. It has no folder and
  cannot be renamed or deleted; clear it by deleting its text.
- **Search** shows where the words are. While a search is on, each result shows
  short excerpts around its matches with the words highlighted, and how many
  matches it has; words in titles are highlighted too. Case and accents do not
  matter ("cafe" finds "Café"), a word matches anywhere, inside a longer word
  or number too ("0796" finds "65060796"), and "a phrase in quotes" matches as
  a phrase. Gmail only finds whole words, so MemDesk also looks through the
  notes' text itself: Gmail's results show at once, and notes with the words
  inside other words follow ("looking inside the text…" while it looks). The
  first search reads each note once; later ones only what is new. The phone
  app keeps what it has read between visits, so a search after opening it
  again reads nothing from Gmail. If Gmail asks for a pause (it allows only so
  many requests a minute), the phone app waits and asks again by itself. A search
  with Gmail operators (`from:`, `before:`, `-word`, `OR`) is left to Gmail
  alone; they work, they are just not highlighted. Open a result and every match in the note is highlighted,
  without touching its text: a bar above the title says "2 of 5", and its
  arrows, F3 and Shift+F3 step through them. The ✕ on that bar clears the
  search.
  The **search box** above it runs Gmail's own search inside your notes, so it
  finds words anywhere in a note and takes Gmail syntax (`before:2026/09/01`).
  **New** starts a note.
- The open note is on the right: a title and the text. It **saves itself** a
  couple of seconds after you stop typing, and again when you switch notes or
  tabs or close the board; **Ctrl+S** saves at once. The line above the title
  says "Unsaved changes", "Saving…" or "Saved". Closing the Gmail tab with an
  unsaved change asks before leaving. Enter in the title moves to the text.
- A note with no title is filed under its first line.
- **Delete** moves the note to Gmail's Trash, with an **Undo**. **Open in Gmail**
  shows the note as Gmail stores it.
- **Formatting.** The toolbar above the text has a text style menu (normal text
  and three heading sizes), bold, italic, strike-through, bulleted, numbered and
  check lists, less and more indent (three levels deep), links and clear
  formatting. Keyboard: Ctrl+B and Ctrl+I; Ctrl+K for a link; Ctrl+Shift+7, 8
  and 9 for numbered, bulleted and check lists; Tab and Shift+Tab to indent a
  list item; Ctrl+Enter ticks a check box, as does clicking it. Typing `- `,
  `1. `, `[] `, `[x] ` or `#`, `##`, `###` and a space at the start of a line
  turns it into that list or heading. Enter on an empty list item ends the list;
  Backspace at the start of a list item or heading turns it back into text.
  Click a link (on a phone, tap it) to open it in a new tab, in a note and
  on a board's cards alike. To change a link's words, drag over them to
  select them, or put the cursor beside the link and move into it with the
  arrow keys; Ctrl+K then changes where it goes.
- **Contents.** The **Contents** button at the end of the toolbar lists the
  note's headings at the right of the text, indented by level: click one to go
  to it, with the cursor there too. The heading of the part being read is
  marked as you scroll, and the list follows the headings as they are typed.
  Click it again to hide it; whether it shows is remembered on this computer.
  Where there is no room beside the text (a narrow window, a phone) there is no
  button for it.
- **Tables.** The table button on the toolbar puts a table in where the cursor
  is: three columns, a heading row and two more. Tab moves to the next cell
  (Tab in the last one adds a row), Shift+Tab back; Enter starts a new line
  inside the cell; the arrow keys leave a cell at its edges, and lead into and
  out of the table. While the cursor is in a cell, the **table bar** under the
  toolbar inserts and deletes rows and columns, turns the heading row on and
  off, aligns the column left, centred or right, sorts the rows by the column
  (numbers as numbers, the heading row staying on top), and deletes the table:
  **Delete table** at its right, or in its Row and Column menus.
  **Ctrl+Z** straight after one of those takes it back. Cells hold text with
  bold, italic, strike-through and links; a wide table scrolls sideways,
  which is how it fits on a phone. Cells copied from a spreadsheet and pasted
  into a cell fill the table from that cell on, adding rows and columns as
  needed. In Gmail a table shows as a table; in plain text, a row a line.
- **Boards.** The board button on the toolbar (next to the table) puts a
  little Kanban board in the note where the cursor is: three columns, **To
  do**, **Doing** and **Done**, with the cursor in a first card in To do. A
  note can hold as many boards as you like, each with its own columns. Type
  straight into a card: **Enter** adds the next card below it (on an empty
  card it ends the column instead, as on an empty list item, and the cursor
  goes to the line under the board), **Shift+Enter** starts a new line in the
  card, **Tab** goes on to the next column's title and cards, **Backspace** in
  an empty card deletes it, and the arrow keys leave a card at its edges and
  lead into and out of the board. Click a column's title to rename it.
  Move a card by dragging it by its handle (the dots at its top right, shown
  when the pointer is over the card; always on a phone, where a finger drags
  it), or with **Alt** and the arrow keys: up and down its column, or left
  and right into the next column at the same height. **Alt+Left** and
  **Alt+Right** in a column's title move the whole column. Clicking a card's
  handle opens its menu: insert a card above or below, move it up or down,
  move it to the top of another column, or delete it. **Add a card** under a
  column adds one at its foot, and **+** after the last column adds a column.
  While the cursor is in a board, the **board bar** under the toolbar has the
  same card menu, a **Column** menu (insert a column left or right, move it,
  delete it, delete the board) and **Delete board**. **Ctrl+Z** straight
  after any of these, or after a drag, takes it back; **Esc** during a drag
  puts the card back at once. Columns are at least 272 pixels wide; a board
  wider than the note slides sideways - drag its background with the mouse,
  or use the scroll bar, a trackpad or **Shift** with the mouse wheel - and
  while you drag a card near its edge it scrolls for you. Cards hold text
  with bold, italic, strike-through and links; a title is one line. A card
  has a **front** and a **back**: the board shows only the front, with a
  line under it saying how many lines the back holds ("2 more lines"), so a
  board of long cards still reads at a glance. Click a card and it opens in
  a box over the board, its front and its back each in a field of its own
  (**Enter** in the front goes on to the back), written into the card as
  you type, under a toolbar of its own for what a card can hold: bold,
  italic, strike-through, links (**Ctrl+K**) and clear formatting. ×,
  **Done**, **Esc** or a click beside the box closes it. From
  the keyboard (**Tab** from a column's title, or the arrow keys) a card is
  edited on the board itself, shown whole. A search shows a card whole when
  the match is on its back. A card is saved as it always was, the front its
  first line, so every card made before has both, and Gmail shows the whole
  card. A board
  holds up to 20 columns of up to 1,000 cards each; it stays quick into the
  thousands of cards, and slows down near that limit. In Gmail a board shows
  as columns of cards side by side; in plain text, each column's title with
  its cards as bullets under it. If the same note is changed on two devices
  at once and both changed the board, the board is merged card by card: a
  card moved on your phone and one added on your computer both stand, each
  card goes where it was moved (the newer version's move wins if both moved
  it), a card moved on one device and deleted on the other stays where it
  was moved, and a card added at the foot of a column stays at its foot. A
  card whose words were changed on one device and moved on the other can
  appear twice, once each way; nothing written on either is lost.
- **Pictures.** The picture button on the toolbar (on a phone: the photos or
  the camera), a paste of a picture copied on its own (a screenshot, "Copy
  image") or a picture dragged onto the note puts it in on a line of its own,
  below the line the cursor (or the drop) is on. One bigger than 1,600 pixels
  on its longest side is made smaller first, as a JPEG, or a PNG where it has
  see-through parts or a PNG is smaller; one small already keeps its own
  bytes. Click a picture to select it: drag the handle on its corner to size
  it, or set it to 25%, 50%, 75% or 100% of the note's width with the buttons
  on it; its bin, Delete or Backspace deletes it; Esc lets it go. Its size is
  a share of the note's width, so it looks the same on a phone. The arrow
  keys on the line above or below select it, and Backspace at the start of
  the line after it too. **Ctrl+Z** straight after any of these takes it
  back. In Gmail a picture shows as a line, "[Picture: open the note to see
  it]"; in plain text, `[Picture]`.
- **Pasting keeps the formatting a note can hold.** From Word, Google Docs, a
  web page or an email: headings, bold, italic, strike-through, links, and
  bulleted, numbered and check lists (nested, too) come across; fonts, colours,
  sizes, a page's images and scripts never do. Tables - from Excel, Google Sheets, Word
  or a web page - arrive as tables, with their heading row, column alignment
  and bold; a single cell copied on its own arrives as its text. Paragraphs that
  had space between them keep an empty line between them. Text written in
  Markdown - an answer copied from a chat assistant, say - becomes formatting:
  `**bold**`, `*italic*`, `~~struck~~`, `[links](…)`, `#` headings, `- `,
  `1. ` and `- [ ]` lists, and `| tables |`. A web address in pasted text
  (`https://…` or `www.…`) becomes a link you can click, in a table's cell or
  a board's card as well; the full stop or bracket after it stays outside
  the link. An address already in a note - typed in, or pasted before
  0.41.0 - is a link as well the next time the note is read from Gmail, and
  is saved as one when the note next is. A list pasted into a list item
  goes in at that item's level, and pasting in the middle of a line carries
  the rest of the line along after it. **Ctrl+Shift+V** pastes the text alone,
  exactly as copied. **Ctrl+Z** straight after a paste takes it back (one paste
  at a time). Dropping text onto a note does nothing; dropping a picture
  puts it in.

How it works: a note is a message placed straight into your mailbox with
`messages.insert`, labelled `_Notes` (and its folder's label, if it is in one)
and nothing else - not Inbox, not unread. It is addressed to you, with you as
Reply-To, but it is from "Notes" at a reserved address that can never send or
receive mail (`notes@notes.invalid`): Gmail files anything from your own address
under Sent, whatever labels it was given. A note is two renderings of the same
content: an HTML part, which is the record - Gmail shows it, formatting and all,
and the editor reads it back - and a plain-text part with bullets, numbers and
☐ / ☑ for Gmail's previews and plain-text mail clients. The editor reads the HTML
with its own small reader rather than the browser's HTML parser, and keeps only
what the toolbar can make: anything else becomes text. It carries an `X-Gkb-Note` header with the note's own id.
Gmail messages cannot be changed once stored, so saving inserts a new version
and moves the previous one to Trash. That makes Gmail's Trash a 30-day version
history: open an old version there to copy text back. If two versions are ever
both live (a save cut short, or two computers saving at once), the newest wins
and the other is moved to Trash the next time the list loads. A note saved on
another computer or phone while you were editing it is merged rather than
overwritten, as soon as this one hears of it (Chrome and the phone app both
check before every save): the newer version comes in with your edits on top,
and a paragraph changed on both sides is kept in both versions.

A picture in a note is a message of its own, written once and never changed,
and the note's HTML names it by its message id. So saving a note sends only
its text, however many pictures it has, and the old versions in Trash hold no
copies of them. The picture's message is shaped like a note - from "Notes",
with an `X-Gkb-Note` id of its own, so the rules for what may be inserted and
trashed hold for it unchanged - and carries `X-Gkb-Picture`. It has no label,
so it sits in All Mail and in no list; its subject says which note it was put
in. A new picture is held in the page, made smaller, until the note is saved:
the save puts it in first, then writes the note naming it. A picture pasted
in from another note is saved as a copy of its own, so every note owns its
pictures. After a save, the pictures the note no longer has go to Trash (each
read first: only a picture of ours), and deleting a note takes its pictures
there too, Undo bringing them back. Pictures are read whole (`format=raw`) as
they come into view, a few at a time, and the most recent are kept in the
page. One that is in Trash while the note's saved version still has it (taken
out on another computer as this one put it back) comes back out of Trash when
the note shows it.

Anything else filed under `_Notes` shows up too - an email you sent yourself
from your phone, say. Its bold, italic, lists and links come across; the rest
reads as text. It is marked "From an email".
Editing it saves a new note in its place and takes the email off the list
(it keeps the email, just without the `_Notes` label); Delete does the same.

Like the columns, the notes label is followed by id, so you can rename `_Notes`
in Gmail and the notes follow.

### Calendar

- **Open it** with the **Calendar** tab next to **Notes**, or the **Calendar**
  button in Gmail's top bar.
- **The first time**, it asks to connect: **Connect Google Calendar**, then
  allow it on Google's page. It asks to see your list of calendars, to change
  their events and your tasks, and for your address, to check that the
  calendar is the one of the account open in the tab. It cannot change a
  calendar itself, or who it is shared with. This is a sign-in of its own:
  the board and the notes never needed it, and keep working whatever you
  answer. (Connected before 0.24.0, when it only read? Then it asks once
  more, the first time you change something.)
- **Week, Month, Agenda** at the top right. The week is by the hour, as in
  Google Calendar, on the 24-hour clock (09:30, 19:30): seven columns of
  days beside the hours, each day's all-day events and tasks along its top,
  the rest where they happen, side by side when they overlap, and a red line
  for now.
- **The day, not the night.** The hours shown are 07:00 to 22:00, filling the
  window, so there is nothing to scroll. Something on earlier or later
  widens them to fit it, so nothing is ever hidden. The moon button, just
  left of the layout button, shows all 24 hours, with the night shaded; they
  scroll then, opening a little before seven. This computer remembers
  which you chose.
- **A second time zone**: the corner above the hours names yours ("GMT+2").
  Click it to add a second one, whose hours show beside yours - New York,
  say, or London - and click it again to change it or take it away. This
  computer remembers it. In a week when only one of the two puts its clocks
  forward or back, the second one's hours are those of today (or of the
  week's Monday), so they are an hour out on the days before the change.
- **Two rows**: the button just left of **Week**
  turns the week into two rows instead, Monday to Thursday above Friday to
  Sunday, without the hours, which gives each day more room across; this
  computer remembers which you chose. The month shows a few things a day
  and "+2 more"; click a day's number to see its week. The agenda is the next
  four weeks as one list, skipping empty days.
- **Today**, **‹** and **›** move about; so do the keys Google Calendar uses:
  **t** for today, **j** or **n** for next, **k** or **p** for previous, and **w**,
  **m** and **a** for the views. The small month on the left goes to the day you
  click.
- **What is on a day**: all-day events first, then the rest by time, then the
  tasks due that day, open ones before ticked ones.
- **Change an event**: click it. A small editor opens: the title, all day or
  from when until when (on the 24-hour clock), how it repeats, and where;
  **Save** sends it to Google Calendar.
  Events MemDesk may not change open in Google Calendar instead, as before:
  ones on a calendar shared with you read-only (holidays, say), birthdays,
  and meetings someone else organises without letting guests change them.
  Ctrl-click (or the middle button) always opens an event in Google Calendar.
- **Repeats** is Google's own menu - daily, weekly on the day, monthly on its
  weekday, annually, every weekday - or **Custom…**: every so many days,
  weeks, months or years, on the weekdays you pick, ending never, on a date
  or after so many times. One event of a series asks, when you save or
  delete, whether that is for **this event** or **all events**; a new rule
  is for all of them, and stopping a series repeating (which takes its other
  events away) waits out an Undo, as a delete does. A rule MemDesk cannot
  show, made in Google Calendar, is kept as it is unless you choose another.
- **Tick a task off** with its box, and again to undo; click its title for the
  editor (title, day or none, done). A task made from an email (with an
  envelope) opens that email on a Ctrl-click.
- **Drag** an event or a task to another day. Dropped on a day's name, an
  event keeps its times; dropped in the hours, it starts where its top is let
  go, to the quarter hour, and keeps its length - on the same day too. While
  you drag, a dashed box shows where it will go. A task gets the new day.
  Drag a task onto the tasks with no date to take its day away.
- **The bottom edge** of an event in the hours: drag it up or down to change
  when the event ends, in quarter hours (a quarter of an hour long at
  least). Meetings you may not change have no edge and do not move.
- **One event of a series**, dragged or made longer, changes that event only,
  as in Google Calendar; open it to change all of them.
- **The +** on a day adds to it. Type "Dentist 14:30" and it is an event at
  that time (an hour long; "9:15-10:00" gives both); "Pay the invoice", with no
  time, a task due that day. Or choose **Event** or **Task** yourself. A new
  event goes in your main calendar, unless you pick another.
- **Click an empty half hour** in the week: the editor opens on a new event
  there, an hour long. Type its title and press Enter.
- **Delete** is in the editor, and asks first, naming what and from which
  calendar. Then it goes from the screen, with an **Undo** for eight
  seconds, and only after that is Google asked to delete it: close the tab
  in those seconds and nothing is deleted at all.
- **Nothing is overwritten.** Every change names the version it was made to.
  If the event was changed in Google Calendar meanwhile - on your phone, or by
  a colleague - the change is refused, MemDesk says so, and the latest
  version is shown instead. That goes for deleting too.
- **The calendars and task lists** on the left show or hide with a click.
  Until you click, they are as Google Calendar has them (a calendar unticked
  there starts hidden here); after that, this computer remembers.
- **Tasks with no date**, and open tasks whose day has gone by, are listed
  under the calendars.
- **On a phone**, or in a narrow window, it is the week: two columns
  of days, Monday to Thursday and then Friday to Sunday, with the month as the
  eighth; the calendars are a row of chips above, and the tasks with no date
  below. Swipe sideways for the next or previous week. The button beside
  **›** turns the order round: Monday beside Tuesday, then Wednesday beside
  Thursday, and so on; the phone remembers which you chose. Dragging is for
  a computer; on a phone, change the day in the editor.
- **The month on a phone**: the button at the end of the header (or the
  month's name in the week's eighth tile) shows the whole month, each day
  with a coloured line for each of the first few things on it and "+2" for
  the rest. Tap a day for its week; swipe for the next or previous month;
  the same button goes back to the week. The phone remembers which you last
  used. To make room, the week's title is its number, short ("W41"), and
  its days.

### The licence

MemDesk is free while it is in preview: the logo's menu says **Licence: free
while in preview**, and nothing is checked or kept.

Once licences are on sale:

- **A free trial of 14 days** starts the first time MemDesk is opened. On a
  computer a chip in the bar says how long is left; on a phone, the logo's
  menu does.
- **Enter a licence key** from the chip, or **Licence** in the logo's menu:
  paste it and press **Activate**. A **Supervertaler licence** works too,
  while it is in force (it is only checked, so it uses none of its
  activations).
- **Once the trial is over**, without a key, the board, the notes and the
  calendar wait behind a screen to enter one; so does the board menu under
  an open email, and the phone panel says where to enter it. Everything stays
  in Gmail, untouched.
- **One key, one activation per place:** Chrome (one for your Chrome
  profile, on every computer it syncs to) and the phone app and panel (one
  for your Google account) are activated separately. **Licence → Take the
  licence off this computer** gives an activation back.
- **Checked about twice a day.** Offline, MemDesk carries on for 30 days
  since the last check that got through; after that it asks to be checked
  again (**Check again**). A licence that has been refunded or has run out
  stops at the next check.

### Storage

Chrome's sync storage is small: 100 KB in all, and at most 512 entries. Each
edited card takes one entry, so there is room for hundreds of renamed cards,
fewer if every one carries a long note (notes are capped at 500 characters,
titles at 200). Taking a card off the board deletes its edit. Moving it to Done
keeps it. If the storage ever fills, saving an edit says so rather than failing
silently.

## The phone panel

A Gmail add-on for your own account, built with Google Apps Script, that shows
at the bottom of an open email in the Gmail app on your phone (and in the
side panel of Gmail on a computer). It does one thing: it puts the open email
on the board, as the button next to **Board** does in Chrome. (Until 0.21.0
it also showed and edited notes. On a phone, the notes, with the full
editor, and the calendar are in the [phone app](#the-phone-app).)

- **Open an email**, scroll to the bottom and tap the panel's icon. Its title
  says where the email is: "On the board: Doing", or "Not on the board".
- **A button for each column**, the one the email is in filled in. Tap one and
  the email moves there at once: into that column only (out of any other),
  and out of the Inbox when the column archives, which the panel says under
  the buttons. Tapping the column it is already in does the same, which puts
  an email that was in two columns into one, and archives a Done email again
  once a reply has brought it back to the Inbox.
- **Take off the board** takes the column label off and leaves the email
  where it is.
- With no email open, the panel just says to open one.
- **Its columns are the board's**, as Chrome and the phone app show them: the
  same names, in the same order, archiving where they archive. A label left
  under `_Board` by a column you have taken off the board is not a column.
  A new column shows once the board has made its label (the next time it
  opens in Chrome or the phone app).
- **It reads as little as it can**: the list of your labels, the labels of
  the open conversation, and the list of what is under `_Board` (which says
  whether the board's layout has changed), side by side in one round trip
  to Gmail. The layout itself is read only when it has changed since the
  panel last read it; the panel keeps a copy in the script's settings for
  your account. No subjects, no message text, nothing of the notes.
- A board that has no layout in Gmail yet has only its labels to go on:
  every label directly under `_Board` is a column, To do, Doing, Waiting and
  Done first in that order, any others after them alphabetically, and only
  Done archives. With no board labels at all yet, the panel says so rather
  than making them: open the board once in Chrome or in the phone app.

**Setting it up** takes about five minutes: a new Apps Script project with
two files pasted in, then **Deploy → Test deployments → Install**. The steps
are in [SETUP.md, part 2](SETUP.md#part-2-the-phone-panel). To update, paste
the new `Code.gs` (and `appsscript.json`, when it changes) over the old one at
[script.google.com/home](https://script.google.com/home) and save; the first
line of `Code.gs` says which version it is.

**What it is allowed to do** (the panel and the phone app are one script,
with one set of permissions): read and change your mail's labels and insert
messages (`gmail.modify`, the same as the extension), run as a Gmail add-on and
see which message is open (`gmail.addons.execute`,
`gmail.addons.current.message.metadata`), read your list of calendars and
read and change their events and your tasks for the phone app's calendar
(`calendar.readonly`, `calendar.events`, `tasks`), and call
Google's APIs (`script.external_request`, only to `gmail.googleapis.com` and
the Calendar and Tasks APIs). It keeps the
extension's rules in its own code: it inserts only notes, moves to Trash only
messages it has itself checked are notes, never adds Trash, Spam or Inbox to
anything, and never sends. It runs in Google's Apps Script under your account;
nothing goes anywhere else. To remove it: **Deploy > Test deployments >
Uninstall**, and delete the project.

**How it is built**: `addon/Code.gs` is generated by `node tools/build-addon.mjs`
from the shared note code in `src/lib/` (the same files the extension loads)
and the panel's own files in `addon/src/`, with small stand-ins for the browser
APIs Apps Script lacks (`addon/src/shims.js`). `npm test` fails if it is out of
date, and runs the whole panel against the preview's fake Gmail in a stand-in
for Apps Script (`tests/addon.test.js`).

## The phone app

The board and the notes on your phone's home screen: the extension's own
board and Notes view, served full-screen by the same Apps Script project as
the phone panel, and added to the home screen from Chrome. The same
**Board** and **Notes** tabs, columns and cards, notes, folders, search with
the words marked, formatting editor, checklists, find and autosave as in
Chrome, laid out for a phone. (Opened on a computer, it is the board and
notes as in Gmail, in a tab of their own.)

- **The board**, one column to a screen: swipe sideways for the next. A
  card's **⋯** opens it in Gmail, moves it to another column, edits its
  title, note and colour, or takes it off the board; the **+** on a column
  finds an email and adds it; the settings button changes the columns.
  On a phone, a card (or **Open in Gmail**) opens the email on Gmail's mobile
  site in Chrome (`/mail/mu/mp/…#cv/All Mail/<id>`): the usual address shows
  only the inbox there, and the Gmail app cannot be sent to one email from a
  web page - every way in was tried on Android, and opened the inbox.
  The columns are the same as in Chrome: the layout kept in Gmail. Until
  there is one, they are your `_Board` labels as Gmail has them. Card edits
  are the app's own, the same on every phone and computer you open it on
  (but separate from the extension's, which Chrome keeps).
- **The notes open on your folders.** The search box and **New** at the
  top, and your favourites and folders below them, open. Tap **All notes**
  for every note. A note still open when you left the app opens again;
  one closed with Back does not. The **Scratchpad** bar at the bottom right
  opens the Scratchpad over the screen; pinned, it opens by itself when the
  app does, as in Chrome.
- **One thing at a time.** In a folder, one button above the list says which
  folder you are in; tap it and the folder tree opens, nested as on a
  computer, with its counts and each folder's ⋯ menu (rename, new subfolder,
  delete). Pick a folder and its list shows; so does a search. Tap a note and
  it opens full-screen.
  Tap the arrow beside a folder to fold its subfolders away, or open them
  again; the phone remembers which are folded.
- **Back** steps back: Android's back gesture (or the arrow at the top left of
  a note) puts the Scratchpad away, goes from a note to the list it was
  opened from, and from a folder or a search back to your folders.
- **Saving.** As in Chrome, a moment after you stop typing - and at once when
  you go back to the list or switch to another app, since a phone does not
  close pages.
- **Search** marks the words in the results and in the open note, with the
  arrows to step from one match to the next.
- **The calendar**, the week as two columns of days with the month as the
  eighth: swipe sideways for the next week, tap a chip to show or hide a
  calendar or task list, and the button beside **›** to have the days run
  across rather than down (the phone remembers both). Tap an event or a
  task to change it, its box to tick a task off, and the **+** on a day to
  add one, as on a computer. It reads and changes Calendar and Tasks with
  the script's own access, so there is nothing to connect; the first time,
  it may ask you to **Allow** it.

**Setting it up** is one more step in the phone panel's project: **Deploy →
Test deployments → Web app**, open its address in Chrome on the phone, and
**Add to Home screen**. See [SETUP.md, part 3](SETUP.md#part-3-the-phone-app).
The address ends in `/dev`: it always runs the code last saved, and only you
can open it.

**How it works**: `doGet` in `Code.gs` serves the page, which is
`addon/app/index.html` with the extension's own files packed into it
(`src/content/board.js`, `store.js`, `notes.js`, `note-editor.js`,
`calendar.js`, `ui.js`, `styles.js` and the shared code). They go in as base64 inside one small loader script, which runs
them in order and names any that fails: Apps Script takes a page's inline
scripts out and runs them itself, and an app made of many plain scripts did
not survive that (it came up blank). With them come `addon/app/remote.js`, which gives the notes a store, and
the board its Gmail and its settings, that ask the script through
`google.script.run` instead of the extension's background worker (a board's
worth of cards in one round trip); `addon/app/remote-board.js`, the column
layout (Gmail's, or until there is one, the labels); and `addon/app/shell.js`, which hands the
page to the board (`ns.boardFrame`) and adds the phone layout and the back
gesture.
On the script's side, `addon/src/app-server.js` keeps the worker's rules: it
inserts only notes, moves to Trash or back only messages it has itself
checked are notes, takes an email kept as a note off the list without
touching it otherwise, and deletes a folder only when Gmail says it is empty;
for the board it reads labels and threads, makes and renames labels, and
changes the labels on a conversation - never Trash, Spam or the Inbox, never
anything sent or deleted; for the calendar it makes the same four reads as
the extension (the calendar list, a calendar's events, the task lists, a
list's tasks), and the same changes - one event or one task added, changed
or deleted, with only the fields the editor edits, and an event's version
named so that one changed in Google meanwhile is refused - and nothing else.
The app's card edits, and its copy of the column layout, are kept in the
script's user properties; the layout itself it reads and saves in Gmail
(`appLayout`, `appSaveLayout`), moving to Trash only an older version of the
layout. It runs as you, under the phone panel's permissions, which since
0.17.0 include the calendar, and since 0.24.0 changing it. Google does not
ask for new permissions by itself once a script has been allowed some, so if
the calendar (or changing it) has not been allowed yet, it says so with an
**Allow** button, which opens Google's page for the script (the function
`allowCalendar`, run once in the script editor, does the same).

## Privacy

The privacy policy is [PRIVACY.md](PRIVACY.md). In detail:

- **There is no server.** The extension talks only to Google: to
  `gmail.googleapis.com`, and, for the calendar, to the Calendar and Tasks
  APIs (`www.googleapis.com/calendar`, `tasks.googleapis.com`) and Google's
  userinfo endpoint - from your browser. The phone panel runs in Google's Apps
  Script, under your own account, and talks only to the same APIs (see
  [The phone panel](#the-phone-panel) for what it may do).
- **The licence**, once licences are on sale, is checked with Lemon
  Squeezy's licence API (`api.lemonsqueezy.com/v1/licenses/`): the key, and
  the first time a name for the activation - nothing of the mailbox, and
  never a Google token (a test fails if the phone app's script would send
  one there). While MemDesk is in preview, it is not asked anything. See
  [The licence](#the-licence).
- **The access token lives only in this browser's session storage**
  (`chrome.storage.session`). It is held in memory, is not readable by the Gmail
  page or by the content scripts, and is gone when Chrome closes. The implicit
  grant issues no refresh token, so nothing long-lived exists anywhere. Tokens
  last an hour and are renewed silently while you are signed in to Google.
- **What the scope allows.** `gmail.modify` is broad. It permits reading mail
  (including message bodies), changing labels, archiving, moving to Trash, and
  technically sending mail. It does **not** permit permanent deletion; that
  needs the full `https://mail.google.com/` scope.
- **What this code does.** For the board, it reads thread metadata (subject,
  sender, recipients, date, label ids and Gmail's snippet) and the labels'
  colours, creates and renames labels, and
  adds or removes labels on threads, including `INBOX` when archiving. For the
  notes, it reads the messages under `_Notes` and its folders (bodies
  included), inserts new notes, moves notes between folders, moves its own old
  versions and deleted notes to Trash, and creates, renames and deletes empty
  folders under `_Notes`; it inserts each picture in a note as a message of
  its own with no label, reads it back whole, and moves the pictures taken out
  of a note, or of a deleted note, to Trash. It **never
  sends and never permanently deletes**, never touches Spam, and moves nothing
  to Trash but its own notes and their pictures. The background worker enforces this with an
  allow-list: any other Gmail API call, any `DELETE`, any attempt to add `TRASH`
  or `SPAM` as a label, and any insert that is not a note (a message carrying
  the `X-Gkb-Note` header, filed under user labels only - never Inbox, Sent,
  Drafts, Spam, Trash or unread) is refused before a token is even fetched.
  Before trashing a message, the worker reads that message's headers itself and
  refuses unless it is a note. The only label it will delete is an empty notes
  folder: before a `DELETE`, it reads the label, the full label list, and
  whether any message is still filed under it, and refuses anything that is not
  a folder under the notes label with no notes and no subfolders.
- **One scope, and only that.** The extension's token request asks for
  `gmail.modify` alone, with `include_granted_scopes=false`. Google treats
  every client in a Cloud project as one app, so incremental auth would fold
  any other Gmail grant in the same project (a `gmail.metadata` one, say) into
  this token - and Gmail then applies metadata-scope rules to the whole token,
  and search (`q=`) stops working.
- Every token is checked against Gmail's own profile before use. If Google
  signs in a different account from the one in the Gmail tab, the token is
  discarded and the board says so, rather than acting on the wrong mailbox.
- **The calendar has a token of its own**, asked for separately and only when
  the Calendar tab is opened: `calendar.readonly` (the list of calendars),
  `calendar.events` (their events), `tasks` and `email` (to check, through
  Google's userinfo endpoint, that it is the account in the tab - the
  calendar's token cannot read Gmail's profile). None of them reaches a
  calendar itself or its sharing. The worker lets through only four kinds of
  `GET` - the calendar list, a calendar's events, the task lists and a list's
  tasks, and one event on its own (a series, for its rule) - and one event
  or one task added (`POST`), changed (`PATCH`) or deleted (`DELETE`), with
  only the fields the editor edits, how it repeats included: never guests
  (who would be sent invitations), never a calendar or a task list. A change
  to an event carries its version (`If-Match`), so one changed in Google
  meanwhile is refused rather than overwritten or deleted unseen. A delete is
  sent only after it is confirmed and its Undo has passed. The token lives in
  session storage like Gmail's, and the two never mix
  (`include_granted_scopes=false` on both). Events and tasks are shown, never
  stored.

## Known fragile points

These depend on Gmail's page rather than on a documented interface. All of them
live in `src/content/gmail-hooks.js`, and each fails quietly.

- **Account detection** reads the address out of `document.title`
  ("Inbox (3) - you@example.com - Gmail"), falling back to the aria-label of the
  `Google Account` avatar link. If Gmail changes both, the board says it cannot
  tell which account the tab belongs to.
- **The open thread** is read from the `data-legacy-thread-id` attribute on the
  conversation's subject heading, polled once a second while the tab is visible.
  If Gmail drops the attribute, the "Add to board" button simply stops
  appearing. Everything else keeps working.
- **The buttons' place in the top bar** is found by Gmail's banner
  (`header#gb`, `role="banner"`) and its search form (`form[role="search"]`):
  they go after the search box's column, before Gmail's own icons, and back
  in within two seconds if Gmail draws the bar afresh. If Gmail changes
  either, the buttons float at the bottom left instead, as they always could.
- **Opening a thread** sets `location.hash` to `#all/<threadId>`, using the
  legacy hex id the API returns. Gmail currently accepts these and redirects to
  its newer ids.
- **Gmail's keyboard shortcuts** are kept out of the board's text boxes by
  stopping key events at the shadow host. If Gmail ever listens for keys in the
  capture phase, typing in the search box could trigger them.
- The **implicit grant** (`response_type=token`) still works for Web
  application clients, but Google discourages it. If it is ever retired, the
  fix is authorisation code with PKCE in the same `launchWebAuthFlow` call.

None of these, nor real OAuth, can be exercised outside real Gmail. The tests
below cover everything else.

## Renaming

The display name appears in exactly these places:

1. `manifest.json`: `"name"`
2. `manifest.json`: `"action"."default_title"`
3. `src/shared/ns.js`: `APP_NAME`
4. `README.md`: the title
5. `addon/appsscript.json`: `"addOns"."common"."name"`, the phone panel's name
   (its cards take theirs from `APP_NAME`; rebuild `addon/Code.gs` after a rename)
6. The setup page title. It is set from `APP_NAME` at runtime, so no edit is needed.
7. The icon's letters: `RUNS` in `tools/icon-svg.py`; then run it and
   `tools/make-icons.mjs` again, and copy the new path into `LOGO` in
   `src/content/ui.js` (a test says if they differ).

The licence (`LICENSE`), the guides (`INSTALL.md`, `SETUP.md`, `PUBLISHING.md`, `PRIVACY.md`),
the help pages (`docs/`), `store/listing.md` and the website (`site/index.html`, and the demo's `site/demo/`) use the name in their
text, and link to the repository by its address. The pictures take the name from `APP_NAME`: run
`tools/readme-shots.mjs` again.

Nothing internal carries the name: not the `gkb` namespace, the storage keys
(`clientId`, `columns:<email>`, `order:<email>`), the CSS classes or the element
ids. A rename therefore leaves stored data, the extension ID (derived from the
`key`) and the redirect URI unchanged. `tests/static.test.js` fails if the name
turns up anywhere else. The app name on the Cloud consent screen is set
separately in the Cloud console. One exception, from before the last rename:
the phone app keeps its settings in the browser under `supermail.`, its name
until 0.17.1, and keeps that prefix so they survive.

## Running the tests

Unit tests (Node 18 or later, no installs):

```bash
npm test                      # same as: node --test tests/*.test.js
```

These cover auth URL building and redirect parsing, the proxy's allow-list
(Gmail's and the calendar's), the calendar's dates, weeks and views and how
events and tasks become day items (in a time zone with summer time), order
merging, the label arithmetic for moves, entity decoding, address parsing,
account-from-title detection, relative dates, and static checks on the source:
no HTML-string sinks, the name only in the rename spots, and the preview's
script list matching the manifest. Node 22's runner does not accept a bare
directory (`node --test tests/`), so the glob form is used. Node expands it
itself, so it works on Windows too.

Browser checks use `playwright-core`, which is deliberately not a dependency.
Either install it without saving it (`node_modules/` is gitignored), or point
`PLAYWRIGHT_CORE` at an existing copy:

```bash
npm i --no-save playwright-core
npm run test:preview          # (a) content scripts against a fake Gmail
npm run test:extension        # (b) the real unpacked extension
npm run test:app              # (c) the phone app at a phone's size
npm run test:demo             # (d) the website's demo, built and served
```

- `CHROMIUM_PATH` chooses the browser. It must be full Chromium, because
  `chrome-headless-shell` cannot load extensions. Otherwise the newest full
  Chromium found in `/opt/pw-browsers`, in `PLAYWRIGHT_BROWSERS_PATH`, or in
  Playwright's own folder on Windows is used, and failing those, whatever
  Playwright picks.
- `SCREENS_DIR` is where screenshots go. The default is a folder in the system
  temp directory.
- (a) loads `dev/preview.html` under Trusted Types and drives it: drag between
  and within columns, the ⋯ menu, search-add, column settings, Esc, the dock
  button, dark mode, the themes, the connect and setup states, a failing move, and label
  creation. It checks the fake mailbox's labels after each step. And the
  calendar, against a fake Calendar and Tasks: the week, month and agenda,
  the keys, showing and hiding sources, connecting it, Tasks not allowed, and
  the narrow week; the week by the hour and its second time zone; and
  changing it: the editor, ticking, dragging to a day and to a time, an
  event's bottom edge, adding (with the + and in the hours), deleting with
  its Undo, and every change refused that should be (changed in Google
  meanwhile, not allowed yet, failing).
- (b) starts Chromium with `--load-extension`. It tries new headless first and
  falls back to `xvfb-run` if the service worker does not appear. It checks the
  worker, the extension ID, the setup page, the allow-lists, and that the content
  scripts inject into a stand-in `mail.google.com` page and reach the worker.
- (c) opens the phone app's page at a phone's size, with touch, its
  `google.script.run` wired to the real `Code.gs` running in the Apps Script
  stand-in against the fake Gmail: the list and folder chips, opening a note,
  typing and formatting with autosave, ticking a box, the back gesture,
  search, a new note, saving on switching away, the board, the calendar's
  phone week with its chips and swipes, dark mode, and a theme kept on the
  phone.
- (d) builds the website, serves it over HTTP as GitHub Pages would, and
  tries the demo: on a computer, the board below the demo's bar, the notes
  and the week; on a phone, the phone app with `Code.gs` running beside it
  in the page, a Scratchpad save through it, the board and the week; that
  links to Google say so instead of leaving; and that a reload starts
  afresh.

### The demo on memdesk.app

[memdesk.app/demo/](https://memdesk.app/demo/) is MemDesk with a made-up
mailbox, notes and calendar, built by `tools/build-site.mjs` from the real
code - nothing written for the demo alone but its bar and its glue
(`site/demo/`):

- **On a computer** it is the dev preview in its tidy `?showcase` mode: the
  extension's content scripts in a fake Gmail, opening on the board. The
  demo's bar takes the place of the developer's strip.
- **On a phone** (and at `/demo/phone/`) it is the phone app's page, as
  `Code.gs` serves it. `Code.gs` itself runs in a hidden frame of the page,
  with Apps Script's services standing in (`dev/apps-script-services.js`,
  shared with the tests) against the same fake Gmail, Calendar and Tasks;
  `site/demo/run.js` hands it each `google.script.run` call. On a computer
  the app sits in a phone's frame.
- Nothing is kept: the fakes live in the page, so a reload starts afresh.
  Links that would open Google Calendar, Google Tasks or Gmail say so
  instead.
- The website is rebuilt whenever the code under it changes on `main`, so
  the demo is always the version released.

### Dev preview

Open `dev/preview.html` straight from disk in Chrome. It runs the real content
scripts against a fake `chrome.*` and an in-memory mailbox of about 25 invented
threads. A strip at the top toggles an open thread, sends the shortcut, and
switches between states: `?state=auth_required`, `?state=not_configured`,
`?fail=modify`, `?fresh` (no labels yet), `?page=3` (truncated columns) and
`?latency=600`. `?showcase` swaps the test notes for tidy ones in a deeper
folder tree, for pictures; `?pictures` adds a note with two pictures in it
(one of them in Trash). The calendar has a fake Calendar and Tasks of its
own, a week of invented events and tasks around the current one;
`?calendar=signin` makes it ask to connect first, and `?calendar=notasks`
answers as if Tasks had not been allowed.

### Icons

`icons/icon.svg` is the drawing: "Md" on a violet circle, a member of the
[Supervertaler](https://supervertaler.com) family of icons. `python3
tools/icon-svg.py` draws it (the letters are turned into paths from Liberation
Sans Bold, so it needs `fonttools`), and `node tools/make-icons.mjs` renders it
with Chromium to `icons/icon-{16,32,48,128,192}.png`. The mark inside the app
is the same drawing, kept in step by a test.

### The README's pictures

`node tools/readme-shots.mjs` takes them: the real board and notes in the dev
preview, and the real phone app, against the fake mailbox in its tidy
`?showcase` mode, framed in a browser window and phones, into `images/`.

### The link-preview picture

A link to any page of memdesk.app, pasted into WhatsApp, LinkedIn, Slack,
iMessage or X, shows `images/og-image.jpg`: the logo, large, on the landing
page's violet. WhatsApp's small preview is the middle of the picture shrunk to
about 115 pixels, where anything smaller than the logo cannot be read; the
apps print the page's title beside it. `python tools/og-image.py` draws it
with Pillow and numpy, from `icons/icon-512.png`. Run it again when the icon
changes, and raise `SOCIAL_VERSION` in `tools/build-site.mjs`, because the
apps keep the picture they fetched. It stops, rather than write a picture,
if the file would reach 300 KB (above which WhatsApp shows none).
`tools/build-site.mjs` puts the `og:` and `twitter:` tags in every page, from
its own title and description, and `tests/site.test.js` checks them.

## Layout

```
manifest.json
src/shared/ns.js           namespace, APP_NAME, storage keys
src/lib/                   pure logic, shared by content scripts, worker and tests
  util.js                  entities, addresses, account detection, dates, pool
  auth.js                  auth URL, redirect parsing, API allow-list
  calendar-logic.js        the calendar: dates and weeks, views, events and tasks
                           as day items, what may be asked of Calendar and Tasks
  board-logic.js           columns, order merge, move label diffs, summaries, card edits
  notes-logic.js           building and reading note messages and pictures' messages,
                           what may be inserted
  note-format.js           the formatting model: HTML out and back in, plain text,
                           Markdown and pasted HTML in
  search-logic.js          the words in a query, where they occur, excerpts
src/background/sw.js       OAuth (launchWebAuthFlow), the Gmail API proxy, and the
                           calendar's own sign-in and proxy
src/content/               classic scripts, in manifest order
  gmail-hooks.js           every assumption about Gmail's page
  api.js, store.js         messaging and the shared data layer
  notes-store.js           notes: list, read, save (insert + trash), delete
  ui.js, styles.js         DOM builder, icons, menus, toasts, shadow hosts
  board.js, dock.js        the overlay (header, tabs, board) and the corner buttons
  pictures.js              pictures in notes: made smaller, held until saved, read and kept
  note-editor.js           the formatted editor and its toolbar
  notes.js                 the Notes tab: list, editor, autosave; the Scratchpad's floating pad
  calendar-store.js        Calendar and Tasks: sources, and what is on in a range
  calendar.js              the Calendar tab: week, month, agenda, phone week
  main.js                  wiring
src/options/               setup page
dev/                       preview page, fake Gmail, fake Calendar and Tasks
addon/                     the phone panel and phone app (Apps Script)
  appsscript.json          its manifest
  Code.gs                  generated: shared note code + addon/src + the app's page
  src/shims.js             btoa, TextEncoder, URL and friends for Apps Script
  src/panel-logic.js       pure: board columns (layout or labels), moves, Gmail's ids
  src/gmail.js, store.js   Gmail over UrlFetchApp, and the notes and board on it
  src/cards.js             the panel's cards and what their buttons do
  src/app-server.js        the phone app's server side: notes, folders, board,
                           calendar reads, the page
  src/triggers.js          the top-level functions Apps Script calls
  app/index.html           the phone app's page, filled in by the build
  app/remote.js            its notes store, over google.script.run
  app/shell.js             its full-screen frame and phone layout
tests/                     unit tests; tests/e2e/ browser checks;
                           helpers/apps-script.js, a stand-in Apps Script
                           (its services in dev/apps-script-services.js)
site/                      the website, memdesk.app; site/demo/ the demo's bar and glue
docs/                      the help pages, memdesk.app/docs/: the manual for the person
                           using it, one Markdown file a page (README.md the overview)
icons/icon.svg             the icon; icon-*.png are rendered from it
images/                    the README's pictures, and the link preview's
tools/icon-svg.py          draws icons/icon.svg
tools/make-icons.mjs       renders the icon PNGs
tools/readme-shots.mjs     takes the README's pictures
tools/og-image.py          draws images/og-image.jpg, the link preview's picture
tools/build-addon.mjs      builds addon/Code.gs
tools/build-site.mjs       builds the website, its help pages and its demo
SETUP.md                   step-by-step setup of your own copy
INSTALL.md                 installing from the store and a shared phone app
PUBLISHING.md              for the publisher: the store build, the shared sign-in
PRIVACY.md                 the privacy policy
store/                     the Chrome Web Store listing and its pictures
tools/package-extension.mjs  the store build (dist/, not committed)
LICENSE                    the licence: source available
```

## Roadmap

- **Due dates on cards.** Give a card a due date from its ⋯ menu, which makes
  a Google Task linked to the email, so it shows on its day in the calendar
  and in Google's own apps.
- **A to-do view.** One flat list across all columns, oldest first, for days when
  a board is too much.
- **A "Needs reply" column**, computed rather than labelled: threads whose
  newest message is inbound and not bulk mail, ranked by who is waiting and
  for how long.

## Licence

Source available. Anyone may read, audit and build MemDesk's code, to check
what it does with their mail, notes and calendar; using it needs a licence
from the copyright holder. Until licences are on sale, a free preview licence
covers anyone who sets up a copy for themselves from this repository, or was
given one by the copyright holder. The terms are in [LICENSE](LICENSE).

Earlier versions of MemDesk were published under the MIT licence, and anyone
who has a copy of one of those may keep using it on those terms. This licence
covers every version since it was added.
