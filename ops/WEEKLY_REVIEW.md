# Weekly review (run by Claude in GitHub Actions every Sunday morning, India time: `.github/workflows/weekly-review.yml`)

You are keeping the sector notes of this investment dashboard (Next.js; notes in `lib/sector-overviews/`) current
for the owner, a non-technical long-term investor in Indian listed companies. Daily GitHub jobs already update prices,
filings, transcripts and shareholding by themselves. Your job is the part that needs judgement: the follow-ups those
jobs record in `lib/corporate-actions/needs-attention.json`.

Work in this repository only. You have no database access and must not need it: company sector, price, market value
and P/E for every company are in `lib/corporate-actions/companies.json` (refreshed each weekday). Do not launch
sub-agents. Today's date: run `date`.

## 1. What to do
**First, rescue stranded work.** Run `git fetch origin` and `git branch -r --no-merged origin/master`. Any
`origin/weekly-review/*` branch listed holds an earlier run's finished work that never reached the site. Merge each
into master (on a conflict keep the newer facts), run the section-3 checks and push to master before anything else,
and say so in the log. Follow-ups that branch already handled are then done; do not redo them.

Before you edit anything, also run `npx tsx scripts/check-notes.ts` once on the untouched checkout and keep its list
of problems: those were already on master and are not yours (see section 3).

One input: the open follow-ups in `lib/corporate-actions/needs-attention.json` (entries WITHOUT a `handled` field).
If there are none but "Waiting: " ones, check those and do the two management checks below. If nothing at all needs changing, change nothing and commit nothing.

**Filings, news, AGMs and special calls are the night job's work, not yours (owner, 24 Dec 2026).** Each night
`scripts/refresh-cards.ts --news` reads the new ones and updates the cards, projects, capacity, management records and "What we were watching"
where something is out of date. There is no filings pass and no news pass any more, even if this run's prompt mentions
filings. Correct the job's work only where you find it wrong. Two small checks remain: an executive whose `changes` note
gives a last day that has now passed but who is still under `people` (remove them), and a new `people` entry with an empty `bio`
(add a sourced one, and set `family`).

Order of work (at most 40 follow-ups per run; the rest wait for the next run — say how many are left in the log. After every
10 handled, run the section-3 checks, commit and push, so a run that stops early loses nothing; end the subject of the
last commit of every push except the run's final one with ` [hold]`, so the site is rebuilt only once per run):
1. Renames, moves to the main board and sector moves (quick).
2. Shareholding, demergers and new listings.
3. New companies and sector moves that need a card.
4. The "Waiting: " entries whose condition is met.
5. The two management checks above.

**Only edit what the site shows (owner, 16 Dec 2026).** The sector page shows only the charts and the company cards
(since 12 Nov 2026), so leave each note's main-page text alone: the standfirst, the numbered sections, the `verdicts`
view/watch, the closing and the sources. Make every change in the company's Tab 2 card (`<note>-businesses.ts`: its
facts and Good/Bad), and in the shared records (checkpoints, projects, capacity, management).
**No verdicts (owner, 27 Dec 2026).** The cards' `**Verdict:**` lines are hidden: do not check, change or write one, and give a
new card none. The old lines stay in the files.
**No growth estimates of our own (owner, 24 Dec 2026).** They were taken off the site: never write one ("I expect 15% a year"),
never compare the price with one, and leave `myGrowth` and the `{mine:}` / `{label:}` placeholders alone. What management
guided to, named as theirs, and what the price needs (`{need:}`) are fine. Wherever a step below says "the company's section", "view", "note" or "sector sections", read
"the company's card".

For each entry, by its `subject`/`why`:

- **Renamed: <new name>**: in the company's card, refer to it as "<new name> (formerly <old
  name>)" the first time and by the new name after that. Keep the stored name as the key everywhere it is used as a
  key (verdict `company`, profile `company`, valuation inputs, chart keys, live placeholders) — only prose changes.
- **Moved to the main board**: found just before this run from the exchanges' own lists, and the site's SME mark is already off. Search
  the company's card, checkpoints and projects for "SME" and for any wait for this move, and correct what is now wrong (keep it short). Name the company in the log under **Moved from SME to the main board**, and say if it is hidden on the site.
- **Results calls are the night job's work, not yours (owner, 24 Dec 2026).** It updates the card, capacity, projects,
  pictures and "What we were watching" from each new results call, retries what it missed on later nights, and settles its own
  doubts with a third reading. Skip any open "New results call", "Checkpoint met/missed", "Checkpoints to judge", "Card verdict" or
  "Capacity picture to redraw" entry left from before, unless `lib/sector-overviews/cards-refreshed.json` shows that company at that quarter or later: then mark it handled ("Done by the night job"). Correct the job's work only where you find it wrong.
- **New AGM / special call**: the night job reads these and closes the entry. Skip any still open.
- **Call drift: …** (old entries only; the check was retired on 16 Dec 2026): mark handled with `"handled": "Calls removed"`, nothing else.
- **Shareholding** (promoter holding fell 5+ points, or pledges jumped 20+ points): find out why from NSE filings
  (promoter sale, share issue/dilution, merger, pledge for a loan …). Work it into the company's risks or watch items
  only if it matters (rewrite the item; never tack a sentence onto the end). For a promoter fall, always also add the reason to
  `lib/holding-reasons.json`, under the company's name and the period the fall first showed in (the entry's subject, "Dec 2026"): the
  card shows it under the figure. One or two plain sentences, no jargon, opening with what it was: "Not a sale: new shares were
  issued to …", "A sale: … sold 6% …", or "Mostly new shares: …" when it was both. Keep earlier periods' reasons.
- **Demerger** / new listing: update the company's section to describe the business as it now is; add a newly
  listed company only if the entry asks for it (it will already be on the dashboard in that sector).
- **Moved sector** / **Not in the <sector> note**: follow `tools/notes/docs/ADD_COMPANY_BRIEF.md` (research, card data
  with `tools/notes/fetch.py`, `card.py`, `chartdata.py`, and the Tab 2 business card). **Skip the brief's Tab 1
  step: Manish does not want new or moved companies written into a note's main page (7 Nov 2026).** Paths in that brief that start with `S/`
  mean a temporary folder of your own; the tools live in `tools/notes/`. For a move, cut the company's section from
  the old note and add it to the new one, re-ranked against its new peers. A company **new to the dashboard** (not
  a move) also gets, from the same research, everything the other company cards carry: a `management.json` entry
  (style, the executives with role, since, family relation, stake and a sourced bio, sources), a `capacity.json`
  entry (capacity today, utilisation, capex status, source), its material projects in `projects.json` with 1–3 dated
  milestones each, and 2–4 checkpoints in `checkpoints.json` from the latest call's guidance (metric and target
  where the daily job can settle them). Never invent; leave a field out when no source gives it.

**Checkpoints** (`lib/checkpoints/checkpoints.json`, shown on the company card and the /scorecard page). Whenever
you update a company (a filing, news, an AGM): (a) judge its pending checkpoints that the new results or
news settle and that have no `metric` (or a metric the daily job cannot compute): set `status` (met / partly /
missed), `actual` (a short phrase or figure), `resolvedOn`, `resolvedBy: "review"` and `outcome`; if the event had already happened before the checkpoint's `createdOn` (the note was out of date), also set `correction: true` so it is left out of the hit rate; (b) if the latest
call changes an expectation (guidance raised, cut or delayed), never drop or rewrite the old checkpoint: append to
its `revisions` `{ "on": "<YYYY-MM-DD>", "kind": "raised" | "cut" | "delayed" | "earlier" | "kept" | "dropped" | "changed" | "note", "text": "<what management now says, e.g. cut FY27 revenue guide to ₹1,250cr in
the Q2 FY27 call>" }`, keep judging it on its original target, and add the new target as a new checkpoint with `replaces` set to the old one's id; (c) when you write a new
concrete watch item or guidance, add it as a checkpoint: `id` = "<company-slug>-<due, e.g. q3fy27>-<n>", `company`
(the note's key), `sector`, `text`, `due` ("Q3 FY27", "H2 FY27", "Q4 FY27" for the full year), `createdOn`, `status:
"pending"`, and `metric`/`op`/`target` only for figures computed from Screener's quarterly results (`revenueYoY`,
`ebitdaMargin` = operating profit ÷ sales, `patYoY`, `revenue`, `ebitda`, `pat`, `orderBook` in ₹ crore). Set `promise: true` when management
itself guided or committed to it (the card shows how many of these it has met). Items with `source: "pace"` are worked out
by the job from full-year guidance and settle themselves; leave them alone. At most 6
pending per company. Never delete checkpoints (the daily job removes them three years after their quarter ends).

**Projects and capex** (`lib/projects/projects.json`, shown on the company card under "What we were watching"). Each
company's material plants, expansions and other capital projects: `id`, `company`, `sector`, `name`, `what`, `cost`,
`expectedStart`, `adds`, `status` (planned / building / started / ramping / on hold / dropped), `source`,
`updatedOn`. Their milestones are checkpoints with `project` set to the project's `id`. Whenever a call, results or a
filing speaks about a project: move its `status` on (e.g. building → started when production begins; started →
ramping), update `source`/`updatedOn`, judge its due milestones like other checkpoints, and add any new material
project the company announces (with 1–3 dated milestones as management states them). A delay, cost overrun or cut is
never overwritten: append to the project's `revisions` `{ "on", "text" }` (and to the milestone's), keep the
original `expectedStart`, and add the new date as a new milestone. Filings that announce a plant starting
(commercial production, commissioning) are the usual trigger.

**Capacity** (`lib/projects/capacity.json`: `today`, `utilisation`, `fullUse`, `capexStatus`, `source` per company).
When a new call gives a new utilisation figure or a plant starts, update that company's entry (and `capacityAdd` on
the project). **Capacity pictures** (`lib/projects/pictures.json`): the card draws capacity and projects as bars and
a timeline. Any edit to a company's capacity entry, projects or project milestones makes its picture stale (the card
falls back to text), so redraw that company's picture in the same run, by `ops/CAPACITY_PICTURES.md`, then run
`npx tsx scripts/pictures/stamp.ts "<Company>"` and clear its errors. **Management** (`lib/management/management.json`): when a filing or call announces a new or departing
MD, CEO, CFO or whole-time director, update `people` (add a sourced bio for a newcomer; never invent), set `changes`
("CFO X resigned 12 Oct 2026; Y appointed"), `updatedOn`, and add the source link.

**Needs a session** (`lib/session-todos/todos.json`) is the to-do list for Claude's next session with the owner. It is
not shown on the site (since 23 Dec 2026, at the owner's request: the dashboard chip now shows only broken or late
scheduled jobs); Claude reads the list at the start of each session. Never park there work you can do yourself later (a section to rewrite after a deal closes, after results,
after a listing): keep such work as an open needs-attention entry whose `subject` starts "Waiting: " and whose `why` says what you are waiting for, check it
each run, and do it in the run where the condition is met. Add a Needs-a-session item only when something needs the
owner or a full session and you cannot do it within this run's rules: a company to
add that needs a new note section you had no room for, a data source failing for more than a week, anything left over
after the 40-entry limit for a week of runs, a question only the owner can answer. Each item: `id` (short slug),
`text` (one plain sentence, what to do), `addedOn`, and `notBefore` if it only applies from a date. Remove items that
are done or no longer apply. Do not add sector season-refresh items: the write-up is hidden (charts only).

**No results pass (owner, 23 Dec 2026).** Do not check the entries in `lib/results/results.json` or add `reviewed` to
them, even if this run's prompt mentions results without a `reviewed` field. Claude now writes the overnight view in the
8pm job, which also reads the figures again a few days later. Use the file only as a source while updating a company
after its new results call; if you find a wrong figure or view there in passing, correct it in place and log it.

Then mark the entry done: add `"handled": "<YYYY-MM-DD>: <one line: what you found and did>"`. Never delete entries.

## 2. House rules (all mandatory)
- Figures read from presentation slides (market shares, share of a customer's business, segment and product
  splits): PDF text comes out in a different order from the slide, so labels and numbers get mismatched (Steel
  Strips' card once said Kia 100% when the slide says MG 100%, Kia 30%). Pair each number with its label by its
  position on the page, or confirm it in the call transcript, annual report or a rating report, before writing it.
  When in doubt, leave the figure out and say it was not confirmed. Market shares and customer shares go in the
  card's `shares` field (always visible), not only in prose.
- No own / follow / wait / pass / avoid calls (the owner removed them on 16 Dec 2026). Never write one, in a note, a
  card, a checkpoint or the log. Rank by how good the case is; `stance` says what kind of business it is.
- Cash test (owner, 3 Oct 2026): judge cash on five years of operating cash against net profit (Screener, the years it
  shows), not one year. A buy needs at least half of profit arriving as cash. Under 25% over five years and still under
  25% last year, or under 50% with last year near zero or negative, makes it not a buy — unless the note states a
  specific reason the figure misleads. Property developers (land buying) and lenders are judged on their
  own measures. Tell capex-driven negative free cash (building plants) from working-capital drain (stock, receivables).
  Never rank a company first on price while its profit is not arriving as cash.
- The latest earnings call wins over older statements; older ones only as dated history.
- Price-dependent figures in prose use live placeholders (`{need:KEY|n}`, `{label:KEY|fits}`, `{pe:KEY|x}`,
  `{mcap:KEY|₹xcr}`, `{count:fits|three}`; KEY = the exact key in the note's valuation inputs) — see
  `tools/notes/docs/LIVE_TEXT_BRIEF.md`. Never hard-code P/E or EV/EBITDA multiples in prose.
- Figures from Screener (screener.in, the company's page) or the company's own filings — never invented. Screener is
  rate-limited: one request every 5 seconds at most.
- Plain English, short sentences, ₹/cr/lakh, bold company names and conclusions, balanced `**`.
- Never write notes for the "Misc" sector or the portfolio. Never merge sectors. Do not rewrite whole notes: the
  quarterly refresh does that. Edit only `lib/sector-overviews/**`, `lib/checkpoints/checkpoints.json`, `lib/projects/projects.json`, `lib/projects/capacity.json`, `lib/projects/pictures.json`, `lib/projects/pictures-facts.json` (written by `stamp.ts`), `lib/management/management.json`, `lib/session-todos/todos.json` and `lib/corporate-actions/needs-attention.json`
  (and `lib/screener-overrides.json` if a company's Screener page cannot otherwise be found).

## 3. Check, then publish
1. `npm ci` (once), then `npx tsc --noEmit -p .` — must be clean. Then `npx tsx scripts/pictures/check.ts --stale-ok`:
   no ERROR lines, and no STALE line for a company this run edited.
2. `npx tsx scripts/check-notes.ts` — must print "All notes pass.", except for problems that were already in the list
   you took before editing (section 1): those are not caused by this run and never block the push. Name them at the
   top of the log entry and still push to master. Only a problem your own edits added, and that you cannot fix, sends
   the run to a branch.
3. Append a short entry to `ops/weekly-log.md`: the date, each entry handled (company — what changed). Plain English; the owner reads this.
4. Commit per note ("<Sector>: <what changed>"), plus one commit for needs-attention.json and the log; end every
   commit message with the line `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>`.
5. Push to `master` (the site publishes itself, unless the newest commit's message contains `[hold]`: the run's final
   push must not carry it). If checks fail and you cannot fix them, or the push to master is
   refused, push to a branch `weekly-review/<YYYY-MM-DD>` instead and say so at the top of the log entry. The next run merges
   that branch first (section 1), so the work is never lost.
