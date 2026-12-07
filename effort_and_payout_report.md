# 📊 Effort & Payout Audit Report — Gorod Marine

> [!NOTE]
> **Audit Scope:** All local & remote branches (`git log --all`) · **Timeline:** `2026-09-17` → `2026-12-07` · **Total:** `97` commits across `8` handles (`5` contributors) · **Meetings:** `0` (`0%` weight)

> [!IMPORTANT]
> **AI-Assisted Effort Normalization:** Raw line counts are adjusted to exclude binary/PDF/JSON bloat (e.g., `Gorod-Marine-Company-Profile.pdf` adding `+36,347` lines in a single commit) and weighted by real human ownership, UI/UX direction, complex bug fixes, and production QA.

---

## 🎯 At a Glance

| Metric | Value | Notes |
| :--- | :---: | :--- |
| **Total Commits** | **97** | Audited across all local & remote branches |
| **Code Churn (Normalized)** | **43,002 lines** | Excludes `.pdf`, `.json`, `.svg` asset commits (`81,449` raw) |
| **Active Contributors** | **5** | Combined `8` git identities |
| **Client Meetings** | **0 / 0** | Excluded per project scope (`0%` pillar weight) |
| **Assumed Budget** | **₹24,000** | `₹12,000` paid equally (`₹2,400 × 5`) · `₹12,000` remaining |

---

## 1. 🏆 Executive Summary & Final Payout Matrix

| Rank | Contributor | Git Identities | Key Ownership | Commits | Code Churn | Share Bar | Payout % |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- | :---: |
| 🥇 | **Anshaj Shaji** | `anshaj4` + `brolol` + `Anshaj Shaji` | End-to-end UI, Hero, Brochure, Footer/Map, Ocean Parallax, SEO/LCP, `main` merge | **43** | `20,584` | `█████████░` | **45%** |
| 🥈 | **Aditya R** | `Aditya R` (`trixvenom12`) | Scroll-driven 3D brochure unfold, Footer redesigns, Hero 1080p/resize fixes | **25** | `8,325` | `████▌░░░░░` | **22%** |
| 🥉 | **Alan** | `Alan` (`alanbijialex`) | Initial repo setup, Coming Soon, Frosted/Liquid glass, WebP migration (`86→12 MB`), Favicon & Phone | **15** | `10,271` | `███▌░░░░░░` | **18%** |
| 🛠️ | **Ambadi** | `Ambadi` + `iaminsane004-max` | Ping-pong/xfade video loop, WebP anim fallback, PDF alignment, Safari 3D/MacBook QA, `DESIGN.md` | **12** | `3,820` | `███░░░░░░░` | **14%** |
| 📦 | **George / Zen** | `Zen` (`Zennnn123`) | Tracked `public/water-flow.mp4` media asset | **2** | `2` | `░░░░░░░░░░` | **1%** |

### Visual Effort Distribution

```mermaid
xychart-beta
    title "Final Payout Share (%) by Contributor"
    x-axis ["Anshaj Shaji", "Aditya R", "Alan", "Ambadi", "George / Zen"]
    y-axis "Payout Share (%)" 0 --> 50
    bar [45, 22, 18, 14, 1]
```

---

## 2. ⚖️ Weighting & Valuation Framework (`100%`)

```mermaid
flowchart LR
    P1["🤝 Client Meetings<br/>0% (None held)"] --> TOTAL["💰 100% Effort Score"]
    P2["🎨 UI/UX & Visual Polish<br/>25%"] --> TOTAL
    P3["⚙️ Architecture & DevOps<br/>20%"] --> TOTAL
    P4["🐛 Revisions, Fixes & QA<br/>40%"] --> TOTAL
    P5["📸 Content & Assets<br/>15%"] --> TOTAL
```

| Pillar | Weight | What It Measures |
| :--- | :---: | :--- |
| **1. Client Meetings & Feedback** | **0%** | No client meetings attended for this project. |
| **2. Manual UI/UX & Visual Polish** | **25%** | Frosted/liquid glass styling, layout hierarchy, typography, responsive polish, `DESIGN.md`. |
| **3. Base Architecture & DevOps** | **20%** | Initial Vite/React scaffold, WebP conversion pipeline, LCP/SEO/code-splitting, branch integration. |
| **4. Revisions, Bug Fixes & QA** | **40%** | Scroll-scrubbed 3D brochure physics, vessel loop fixes, Safari 3D backface mirroring, map/footer QA. |
| **5. Content & Asset Sourcing** | **15%** | Company profile PDF alignment, ocean/vessel imagery, water-flow video encoding, email signatures. |

---

## 3. 🧑‍💻 Contributor Breakdown & Milestones

### 🥇 Anshaj Shaji — `45%`
- **Handles:** `anshaj4`, `brolol`, `Anshaj Shaji` · **Commits:** `43` (`44.3%`) · **Active:** `Sep 22 – Dec 07`
- **Why 45%:** Primary architect and integrator across the entire lifecycle. Built most sections, led continuous visual/UX revisions, wired Google Maps & Footer, implemented multi-section ocean parallax, and shipped final LCP/SEO/smooth-scroll polish into `main`.

<details>
<summary>📌 View Anshaj's Key Milestones (10 commits)</summary>

| Date | Hash | Milestone |
| :--- | :---: | :--- |
| `2026-09-22` | `2e48f21` | Email signature banner & HTML templates |
| `2026-09-22` | `11ceace` | Major Gorod maritime agency site update |
| `2026-09-27` | `19df3d9` | Interactive tri-panel brochure UI & navbar transparency |
| `2026-09-28` | `dda73df` | Redesign About Us section, Articulat CF font, smooth anchor nav |
| `2026-09-30` | `3e31275` | Scroll-triggered auto open/close & service category selector |
| `2026-10-03` | `df882dc` | Service page overhaul |
| `2026-10-16` | `a83cb93` | Frosted glass footer, real port map, equal-height panels |
| `2026-10-19` | `dc9c5cf` | High-res 1080p multi-section ocean background with parallax |
| `2026-12-05` | `d551948` | Header frosted glass, custom datepicker, mobile hero, SEO files |
| `2026-12-07` | `4cc8d04` | Final LCP/WebP/lazy-map optimization, Vizhinjam highlight & smooth scroll |

</details>

---

### 🥈 Aditya R — `22%`
- **Handles:** `Aditya R` (`trixvenom12`) · **Commits:** `25` (`25.8%`) · **Active:** `Sep 29 – Oct 31`
- **Why 22%:** Owned the hardest interactive component (scroll-driven 3D scrubbed brochure unfold with pinning, shadow, sheen, and mobile tabbed fallback) plus major footer redesigns and hero 1080p/resize vessel fixes.

<details>
<summary>📌 View Aditya's Key Milestones (7 commits)</summary>

| Date | Hash | Milestone |
| :--- | :---: | :--- |
| `2026-09-29` | `3052e44` | Initial 3D brochure implementation |
| `2026-10-01` | `de63239` | Scroll-driven scrubbed brochure unfold, ground shadow, sheen & mobile tabs |
| `2026-10-01` | `5078965` | Single clock ticker sync, hold extension & jank elimination |
| `2026-10-16` | `de105a9` | Footer redesign iteration |
| `2026-10-20` | `0ba6aa9` | Footer layout alignment & polish |
| `2026-10-31` | `d89b6a2` | Elevate hero layout for 1080p & restore full vessel scale |
| `2026-10-31` | `20203d8` | Remove tugboat & fix vessel transition loop |

</details>

---

### 🥉 Alan — `18%`
- **Handles:** `Alan` (`alanbijialex@gmail.com`) · **Commits:** `15` (`15.5%`) · **Active:** `Sep 17 – Nov 26`
- **Why 18%:** Bootstrapped the repository (`baac286`), built the Coming Soon/maintenance flow, prototyped frosted/liquid glass effects, and executed the repo-wide WebP migration (`86.4 MB → 12.8 MB`) plus favicon and phone updates.

<details>
<summary>📌 View Alan's Key Milestones (5 commits)</summary>

| Date | Hash | Milestone |
| :--- | :---: | :--- |
| `2026-09-17` | `baac286` | Initial commit — base project setup (82 files) |
| `2026-09-22` | `5e4db6c` | Coming Soon / maintenance page (`alan/soon`) |
| `2026-10-10` | `1108902` | Liquid glass styling experiments |
| `2026-10-10` | `f74fe5f` | Transparency & service page fixes |
| `2026-11-26` | `e24ce0c` | Full WebP conversion (`86.40 MB → 12.84 MB`), WebP favicon & contact number |

</details>

---

### 🛠️ Ambadi — `14%`
- **Handles:** `Ambadi`, `iaminsane004-max` · **Commits:** `12` (`12.4%`) · **Active:** `Oct 03 – Dec 07`
- **Why 14%:** Engineered seamless ping-pong & dual-buffered `xfade` video loops + animated WebP fallback for mobile/low-end devices, aligned copy/services/map with the Company Profile PDF, fixed Safari 3D backface mirroring and MacBook/mobile layouts, and authored `DESIGN.md`.

<details>
<summary>📌 View Ambadi's Key Milestones (6 commits)</summary>

| Date | Hash | Milestone |
| :--- | :---: | :--- |
| `2026-10-03` | `adb7b6a` | Seamless infinite video loop with dual-buffered crossfade (`xfade`) |
| `2026-10-03` | `6c731cc` | Animated WebP fallback for low-end devices & mobile |
| `2026-12-04` | `6ff4d78` | Added `Gorod-Marine-Company-Profile.pdf` & updates |
| `2026-12-06` | `f9e48e3` | Aligned About, Services & Contact copy/order/map with Company Profile |
| `2026-12-07` | `1bc12b1` | Fixed Safari 3D backface mirroring, MacBook unfold sizing & Hero vessel refresh |
| `2026-12-07` | `22fb863` | Polished Vizhinjam & About Us layout, dynamic-contrast header & `DESIGN.md` |

</details>

---

### 📦 George / Zen — `1%`
- **Handles:** `Zen` (`223540065+Zennnn123`) · **Commits:** `2` (`2.1%`) · **Active:** `Oct 02`
- **Why 1%:** Tracked `public/water-flow.mp4` media asset on `george/brochure` (`88c8206`, `887b7cd`).

---

## 4. 💰 Final Payout Calculation Table

> [!TIP]
> **Formula:** `Left to Get = (Total Budget × Payout %) − (Already Paid ÷ 5)`  
> Using example values: **Total = ₹24,000** · **Already Paid = ₹12,000** (`₹2,400` per person).

| Contributor | Payout % | Total Share | Already Paid | Left to Get | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Anshaj Shaji** | **45%** | ₹10,800 | ₹2,400 | **+₹8,400** | 🟢 Owed |
| **Aditya R** | **22%** | ₹5,280 | ₹2,400 | **+₹2,880** | 🟢 Owed |
| **Alan** | **18%** | ₹4,320 | ₹2,400 | **+₹1,920** | 🟢 Owed |
| **Ambadi** | **14%** | ₹3,360 | ₹2,400 | **+₹960** | 🟢 Owed |
| **George / Zen** | **1%** | ₹240 | ₹2,400 | **-₹2,160** | ⚠️ Overpaid (5-way split) |
| **Total** | **100%** | **₹24,000** | **₹12,000** | **₹12,000** | ✅ Balanced |
