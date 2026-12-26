# Real-estate collections dashboard

An interactive collections and receivables dashboard for a real-estate developer, built as a course project with a team. It is a static site: open `index.html` in a browser and everything works, with no build step, no server and no database.

![Executive overview](screenshots/01-executive-overview.png)

The demo portfolio: **8 residential projects**, **3,088 sales records**, **73,943 adopted units**, **EGP 13.88B billed**, **EGP 13.09B collected**, **EGP 791M still open**, a **94.3% collection rate** across 10 banks and 7 payment installments.

> **The data is illustrative course data.** It was assembled for a data-analysis course project. It is not an extract from a company ERP or CRM, and it does not describe the finances of any real project. The project keeps the branding of the original coursework, as it was handed in.

## What it answers

- How much of the portfolio has actually been collected, and how much is still open?
- Which projects carry the open balance, and which are collecting worst against what they billed?
- When does collection happen, day by day inside a period and month by month across five years?
- Which banks financed the sales, and how concentrated is the open balance across lenders?
- For a single project, which payment installment (P1–P7) is the weak link, and is it bank business or cash business?
- Where should a collections team start this week? (the review-priorities drawer)
- What are the numbers behind the chart? (CSV export on every page)

## Screenshots

| Executive overview | Collection by date |
|---|---|
| ![Executive overview](screenshots/01-executive-overview.png) | ![Collection by date](screenshots/02-collection-by-date.png) |
| Portfolio KPIs, collections by project, the bank/cash split of the open balance, and a project performance table. | Daily collection for 1 Jul – 12 Aug 2026, period billing by project, and new outstanding created in the period. |

| Bank exposure | Project page |
|---|---|
| ![Bank exposure](screenshots/03-bank-exposure.png) | ![Project page](screenshots/04-project-page.png) |
| Collections, concentration and open balance by lending bank, with the rate each bank's customers pay at. | One Kattameya: installment schedule P1–P7 with invoice counts, paid %, open % and amounts. |

| Review priorities drawer | Filters drawer |
|---|---|
| ![Review priorities](screenshots/05-review-priorities.png) | ![Filters](screenshots/06-filters.png) |
| Three starting points for a collections meeting: largest balance, lowest collection rate, largest single open installment. | Filter by project, channel, installment, bank and an inclusive date range. |

## Pages

- **Intro film** (`index.html`): a short brand film, then the project gallery. `report.html` skips straight to the report.
- **Portfolio gallery**: the 8 projects as tiles with collected amount and reported completion.
- **Executive overview** (page 1 of 35): collected, outstanding, collection rate and sales records; collections by project; outstanding split bank/cash; outstanding by project; project performance table.
- **Collection by date** (page 2): period KPIs, collected by day, period billing by project, new outstanding by project, and an earlier-versus-period table. A **monthly series** mode shows the 40 reported months from Jul 2021 to Aug 2026.
- **Bank exposure** (page 3): collections by bank, outstanding concentration, open balance by bank, bank performance table.
- **Project pages** (pages 4–35, four per project): **Overview** (installment schedule and invoice matrix), **Bank collections**, **Cash collections**, **By bank** (lender comparison for that project).
- **Everywhere**: filters drawer, review-priorities drawer, per-page CSV export, day/night theme, full screen, keyboard navigation (`←`/`→` between pages, `Esc` to clear filters).

## KPI definitions

| Measure | Definition | Notes |
|---|---|---|
| **Collection rate** | collected ÷ billed, where billed = collected + outstanding | Amount-weighted, in EGP. This is the headline rate on the overview and project pages. |
| **Invoice yield** (collection rate by count) | collected invoices ÷ issued invoices | Count-weighted. Shown as "Paid %" / "Collection rate by count" in the invoice matrices. |
| **Open rate** (outstanding % by count) | outstanding invoices ÷ issued invoices | The complement of invoice yield. Shown as "Open %". |
| Billed | collected + outstanding | EGP invoiced or contracted in the selection. |
| Sales records | number of customer/contract rows in the selection | Not units: one row is one sale. |

An open balance is not automatically overdue. The data carries no due dates, so the dashboard shows open amount and open invoice counts and says so in the review-priorities drawer.

## Data dictionary

All tables are in `data/`. The same seven tables are also bundled into `data/data.js` as `window.DATA` so the pages run straight from the filesystem.

### `data/projects.csv`: one row per project (8 rows)

| Column | Meaning |
|---|---|
| `project_id` | 0–7. Joins to every other table. |
| `project_name` | Project name as it appears in the dashboard. |
| `adopted_units` | Units adopted in the project plan (total inventory). |
| `sold_rows` | Sales records (contracts) in the extract. |
| `unit_price` | Value of the sold units in the row, in EGP. Despite the name it is a row total, not a price per unit: project 0 has 640 sales and EGP 3.41B. The dashboard sums it as "sold value". |
| `completion` | Reported completion ratio, 0–1. |
| `collected` | EGP collected to date. |
| `outstanding` | EGP still open. |
| `cash_outstanding` | The part of `outstanding` that sits on cash sales. |
| `bank_outstanding` | The part of `outstanding` that sits on bank-financed sales. |

### `data/banks.csv`: the lending banks (10 rows)

| Column | Meaning |
|---|---|
| `bank_id` | 0–9. Joins to `bank_wise.csv`. |
| `bank_en` | Bank name in English. |
| `bank_ar` | Bank name in Arabic. |

### `data/segments.csv`: sales by channel (16 rows)

| Column | Meaning |
|---|---|
| `project_id` | Project. |
| `segment` | `B` = bank-financed sales, `C` = cash sales. |
| `rows` | Sales records in that channel. |
| `completion` | Reported completion ratio for that channel. |

### `data/installments.csv`: the installment schedule (71 rows)

One row per project × channel × payment number.

| Column | Meaning |
|---|---|
| `project_id` | Project. |
| `segment` | `B` = bank, `C` = cash. |
| `installment` | Payment number in the schedule, 1–7 (`P1`…`P7`). |
| `issued_invoices` | Invoices issued for that payment. |
| `collected_invoices` | Invoices fully collected. |
| `collected_amount` | EGP collected for that payment. |
| `outstanding_amount` | EGP still open for that payment. |

### `data/bank_wise.csv`: bank-financed sales (66 rows)

One row per project × bank.

| Column | Meaning |
|---|---|
| `project_id` | Project. |
| `bank_id` | Lending bank. |
| `customer_rows` | Customers (sales records) financed by that bank in that project. |
| `unit_price` | Value of the sold units for this project-bank pair, in EGP (again a row total, not a per-unit price). |
| `invoiced_amount` | EGP invoiced to those customers. |
| `collected_amount` | EGP collected from them. |
| `outstanding_balance` | EGP still open. |

### `data/collection_by_date.csv`: collections by date (59 rows)

| Column | Meaning |
|---|---|
| `project_id` | Project. |
| `date_key` | Month-day in 2026 as `MMDD`: `701` = 1 Jul 2026, `812` = 12 Aug 2026. `0` = rows with no date, which form the opening balance and are reported separately as "earlier". |
| `sold_rows` | Sales records dated that day. |
| `collected_amount` | EGP collected that day. |
| `outstanding_balance` | EGP still open from that day's sales. |

### `data/monthly.csv`: monthly series (40 rows)

| Column | Meaning |
|---|---|
| `month` | `YYYY-MM`. Jul 2021 – Aug 2026. Only reported months are present; gaps are not interpolated. |
| `collected_amount` | EGP collected in the month. |
| `outstanding_balance` | EGP still open at the month. |
| `rows` | Sales records in the month. |

### Reconciliation

The tables are consistent with each other: `installments` sums to the same collected and outstanding totals as `projects` (EGP 13,088,013,975 collected, EGP 791,013,325 open), `segments` sums to the same 3,088 sales records, and `bank_wise` sums to the bank share of the open balance. That consistency is a property of the modelled course dataset, not evidence of a live extract.

## Repository layout

```
index.html              intro film + portfolio gallery
report.html             the report (opens on page 1)
css/                    main styles and the bundled font faces
js/model.js             data model: page definitions, aggregations, KPI maths
js/view.js              rendering: SVG charts, tables, drawers
js/app.js               routing, filter state, keyboard, CSV export
data/*.csv              the seven tables above
data/data.js            the same tables as window.DATA for the static site
assets/                 project images, poster art, the intro film
screenshots/            the six screenshots in this README
demo-walkthrough.mp4    compressed walkthrough of the dashboard
```

## Run it locally

No build step and no dependencies.

```bash
git clone https://github.com/mahmoud-gamal-data/real-estate-collections-dashboard.git
cd real-estate-collections-dashboard
python3 -m http.server 8000
```

Then open <http://localhost:8000/>. Opening `index.html` directly from the filesystem works too, because the data is loaded from `data/data.js` rather than fetched.

## Stack

- HTML5, CSS (custom properties, no framework), vanilla JavaScript (ES6)
- Hand-rolled inline SVG charts, no chart library
- No build tooling, no package manager, no backend
- Fonts bundled locally in `css/fonts.css`

## Demo

`demo-walkthrough.mp4` is a 2:54 walkthrough at 720p, compressed from the original 104 MB screen recording so it fits comfortably in the repository. A longer, full-resolution walkthrough exists.

## What I would do next

1. **Customer-level ageing.** Everything here is aggregated by project, bank and installment. A collections team works at the customer and contract level, with ageing buckets (0–30, 31–60, 61–90, 90+ days). That needs a contract-level extract, which this project did not have.
2. **Due dates.** With no due date in the data, an open balance cannot be split into overdue versus not yet due, and days-sales-outstanding cannot be computed. Adding due dates turns the open balance into an overdue queue and a promise-to-pay pipeline.
3. **Provenance of the data.** Each figure should be traceable to a source system and a refresh date before anyone acts on it. The tables reconcile exactly, which is what a modelled sample looks like. The next step is tying every number back to the extract it came from.
4. **Then, in order:** collection forecasting by installment, a per-bank service-level view (which banks' customers pay late), and a scheduled refresh so the dashboard stops being a snapshot.
