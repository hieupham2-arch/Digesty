# Digesty Digest — Product Backlog & Prioritization

**Project:** Digesty  
**Last Updated:** 30/03/2026  
**Scoring Formula:** Priority Score = Value + (5 − Effort)  *(higher = deliver sooner)*

---

## Full Backlog Table (Numeric Order)

| ID | Epic | User Story | MoSCoW | Value | Effort | Score | Sprint | Status |
|:---|:---|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| **US-01** | Epic 1: Digest | As a **student**, I want to paste a URL so that the system extracts its content and I can chat about it. | **Must** | 5 | 3 | **7** | S1 | 🟡 Planned |
| **US-02** | Epic 1: Digest | As a **researcher**, I want to upload a PDF or Word file so that I can analyse long documents without copying text. | **Must** | 5 | 2 | **8** | S1 | 🟡 Planned |
| **US-03** | Epic 1: Digest | As a **user**, I want to remove a source from my session so that I can keep the context clean. | **Must** | 3 | 1 | **7** | S1 | 🟡 Planned |
| **US-04** | Epic 2: Core Chat | As a **researcher**, I want to ask questions across multiple documents at once so that AI synthesises answers from all sources. | **Must** | 5 | 4 | **6** | S2 | 🟡 Planned |
| **US-05** | Epic 2: Core Chat | As a **user**, I want AI answers to cite source documents so that I can verify the information independently. | **Should** | 4 | 3 | **6** | S2 | 🟡 Planned |
| **US-06** | Epic 3: TV Studio | As a **student**, I want to convert a document into a mind map so that I can understand its structure visually (MindMap). | **Must** | 5 | 3 | **7** | S2 | 🟡 Planned |
| **US-07** | Epic 3: TV Studio | As a **teacher**, I want to generate multiple-choice questions from a document (Quiz). | **Must** | 5 | 3 | **7** | S2 | 🟡 Planned |
| **US-08** | Epic 3: TV Studio | As a **student**, I want to create flashcards automatically from a document (Flashcards). | **Should** | 4 | 2 | **7** | S2 | 🟡 Planned |
| **US-09** | Epic 3: TV Studio | As a **content creator**, I want to generate a comprehensive report from multiple docs (Deep Report). | **Should** | 4 | 5 | **4** | S3 | 🟡 Planned |
| **US-10** | Epic 4: Auth | As a **Product Manager**, I want guests to be blocked from Studio Tools so that we maximise registration conversion. | **Must** | 5 | 2 | **8** | S1 | 🟡 Planned |
| **US-11** | Epic 5: Marketing | As a **Growth Lead**, I want a "Sneak Peek" of Digesty on the Home page so that we drive more traffic to the workspace. | **Must** | 5 | 2 | **8** | S1 | 🟢 Implemented |
| **US-12** | Epic 5: Marketing | As a **guest**, I want to paste a URL or **upload a file** on the home page and see an AI analysis simulation. | **Must** | 5 | 3 | **7** | S1 | 🟢 Implemented |
| **US-13** | Epic 6: Vibe Slangsty | As a **content creator**, I want AI-generated content to auto-highlight Slang terms so that I can click to view definitions or visit the dictionary. | **Must** | 5 | 3 | **8** | S3 | 🟡 Planned |

---

## Epic 1 — Digest & Source Management

### US-01: Add URL Source
**Story:** As a **student**, I want to paste a URL so that **the system extracts its content**.

#### Acceptance Criteria
- [ ] Valid URL: Fetches text, shows Source Card with 2-sentence summary in < 3s.
- [ ] Protected/403 URL: Shows "Cannot access this URL. Try pasting text directly."
- [ ] PDF URL: Auto-detects content-type and processes as a file.

### US-02: Upload File
**Story:** As a **researcher**, I want to upload a PDF or Word file so that **I can analyse long documents**.

#### Acceptance Criteria
- [ ] Valid file (< 20MB): Shows progress bar, auto-generates summary and ticks source.
- [ ] Large file (> 20MB): Blocks client-side with error message.
- [ ] Unsupported type: Rejects with "Format not supported. Accepted: .pdf, .docx, .txt, .md".

### US-03: Remove a Source
**Story:** As a **user**, I want to remove a source from my session.

#### Acceptance Criteria
- [ ] Clicking Trash icon removes source from panel and context immediately.
- [ ] If generation is in progress (e.g., MindMap), it is cancelled and modal closes.

---

## Epic 2 — Core Chat

### US-04: Multi-Source Q&A
**Story:** As a **researcher**, I want to ask questions across multiple documents.

#### Acceptance Criteria
- [ ] AI synthesises answers from all ticked sources.
- [ ] Streaming tokens appear within 1.5s.
- [ ] Follow-up questions use conversation history (sliding window last 20 turns).

### US-05: AI Citations & Source Traceability
**Story:** As a **user**, I want AI answers to cite source documents.

#### Acceptance Criteria
- [ ] Response includes citation blocks (e.g., [Source A, para. 3]).
- [ ] If info not found, AI says: "This information is not found in the source documents" (no hallucination).

---

## Epic 3 — Studio

### US-06: Generate MindMap
**Story:** As a **student**, I want to convert a document into a mind map.

#### Acceptance Criteria
- [ ] Generates interactive mind map from > 100 words of content in < 10s.
- [ ] Map depth capped at 4 levels.
- [ ] Error handling for malformed JSON or short content.

### US-07: Generate Quiz
**Story:** As a **teacher**, I want to generate multiple-choice questions from a document.

#### Acceptance Criteria
- [ ] Generates 5-10 questions with 4 options and 1 correct answer each.
- [ ] Includes explanation sourced from document.
- [ ] Balances answer distribution (A/B/C/D).

### US-08: Generate Flashcards
**Story:** As a **student**, I want to create flashcards automatically.

#### Acceptance Criteria
- [ ] Generates 3-20 "front" and "back" cards from definitions.
- [ ] Includes flip animation and navigation in UI.

### US-09: Deep Report
**Story:** As a **content creator**, I want to generate a comprehensive report from multiple documents.

#### Acceptance Criteria
- [ ] Generates Markdown report with Title, TOC, Quotations, and Comparison sections.
- [ ] Word count range: 500 - 3,000 words.

---

## Epic 4 — Auth & Tier Enforcement (Paywall)

### US-10: Guest Paywall Enforcement
**Story:** As a **product manager**, I want guests to be blocked from Studio Tools so that we maximise registration conversion.

#### Acceptance Criteria
- [ ] Scenario: Guest tries to use Studio Tool -> Shows paywall modal.
- [ ] Scenario: Guest tries to add 2nd source -> Shows paywall modal.
- [ ] Modal includes "Sign Up Free" CTA and sets `isGuest = false` on success.

---

## Epic 5 — Marketing & Conversion (Sneak Peek)

### US-11: Multi-step Loading Visualization
**Story:** As a **new visitor**, I want to see a clear progress breakdown when I upload a file on the home page, so that I understand the sophisticated steps (Extraction, Vectorization, AI).

#### Acceptance Criteria
- [x] Shows "🔍 Extraction" (1s).
- [x] Shows "🧱 Vector Embedding" (1s).
- [x] Shows "🧠 AI Synthesis" (1s).
- [x] Total visual process < 4.5s.

### US-12: Teaser Quality & Handover
**Story:** As a **guest**, I expect the teaser result to be high-impact but "lite" and to lead me directly into the full workspace where my document is already waiting.

#### Acceptance Criteria
- [x] Output must contain: Short Summary + 3 Insight Bullets.
- [x] "Bắt đầu phân tích sâu" button correctly stores filename in `localStorage`.
- [x] Redirection to `/digest` correctly consumes the filename and auto-adds the source.
- [x] AI greeting in workspace must refer to the teaser document name.

---

## Epic 6 — Vibe Slangsty

### US-13: Auto-Highlight & Semantic Lookup
**Story:** As a **content creator**, I want the system to detect and highlight Slang words generated by AI so that I can understand their context and explore their meanings.

#### Acceptance Criteria
- [ ] AI Results automatically highlight any matching word from `SlangStore`.
- [ ] Highlighted words show an underline/glow styling (`.tv-slang-highlighted`).
- [ ] Hovering over the word triggers a tooltip showing its definition.
- [ ] Clicking the word opens the Slangsty dictionary Mini-App in a new tab.

---

### US-14: Contribute Additional Definition for a Word
**Story:** As a **community member**, I want to add my own definition for an existing slang word so that the dictionary evolves with diverse perspectives and reflects how words are actually used.

#### Acceptance Criteria
- [ ] A "+ Thêm định nghĩa" button appears on every word detail page.
- [ ] Clicking the button opens an inline form without page navigation.
- [ ] Form fields: Language select (Tiếng Việt / Tiếng Anh), Definition textarea (required, 10–500 chars), Example sentence (optional), Author nickname (optional).
- [ ] Client-side validation prevents submission if: definition is empty, < 10 chars, > 500 chars, or contains non-VN/EN characters.
- [ ] On successful submission: definition appears in the list with a "⏳ Chờ duyệt" badge; a green success banner is shown.
- [ ] Pending definitions are visible to the submitting user but excluded from public AI Summary until approved.
- [ ] AI Summary chip updates to reflect new approved definition count.
- [ ] Upvote button is disabled for pending definitions.

---

## Prioritization Summary

| Priority Band | Score | Stories |
|:---|:---:|:---|
| 🔴 **P0 — Sprint 1 (Foundation)** | 7–8 | US-01, US-02, US-03, US-10, US-11, US-12 |
| 🟠 **P1 — Sprint 2 (Core Experience)** | 6–7 | US-04, US-05, US-06, US-07, US-08 |
| 🟡 **P2 — Sprint 3 (Advanced)** | ≤ 5 | US-09, US-13, US-14 |

---

> **Reference docs:**
> - [Business PRD (User Journey Map)](file:///C:/Users/hieu.pham2/.gemini/antigravity/brain/f8f3e904-f759-45f2-b2e6-51c2dd5684d8/digest_prd_business.md)
> - [Technical PRD (AC + Flow Scenarios)](file:///C:/Users/hieu.pham2/.gemini/antigravity/brain/f8f3e904-f759-45f2-b2e6-51c2dd5684d8/digest_prd_technical.md)
