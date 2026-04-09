# PRD: Digesty — Technical Specification & Functional Requirements

**Version:** 3.0 | **Date:** 06/04/2026 | **Audience:** Dev, QA, AI Engineer

---

## System Architecture

```mermaid
sequenceDiagram
    participant U as "User"
    participant FE as "Frontend (React)"
    participant BE as "Backend API"
    participant VDB as "Vector DB"
    participant LLM as "LLM (GPT-4o)"

    U->>FE: Input URL / File / Text
    FE->>BE: POST /sources (payload)
    BE->>BE: Parse & Chunk Text
    BE->>VDB: Store Embeddings
    VDB-->>BE: OK
    BE-->>FE: Source Card (title, summary)

    U->>FE: Send Question + Source IDs
    FE->>BE: POST /chat
    BE->>VDB: Semantic Search (Top-K chunks)
    VDB-->>BE: Context Chunks
    BE->>LLM: Prompt = System + Context + Query
    LLM-->>BE: Streaming Tokens
    BE-->>FE: SSE Stream
    FE-->>U: Render Markdown + Citations
```

---

## AI Output Standards & Limitations

To ensure a reliable and professional experience, all AI generations in Digest must adhere to the following standards:

### 1. Acceptable Output Standards
- **Tone & Style**: Professional, objective, and analytical. Use "chúng tôi" or neutral phrasing.
- **Formatting**: Strict Markdown usage (tables, lists, headings). Studio tools (Mindmap/Quiz) must return valid JSON for the UI to render.
- **Citations**: Mandatory `[Source Name]` citations for all factual claims in Digest and Deep Reports.

### 2. System Limitations
- **Document Volume**: Max 50 files or 100,000 words per session. Large PDFs (>50MB) are rejected to prevent latency.
- **Reasoning Depth**: AI may struggle with complex cross-document math or hyper-specific temporal reasoning.

---

## Epic 1 — Digest & Source Management

### US-01: Add URL Source
**Story:** As a **student**, I want to **paste a URL**, so that **the system extracts its content** and I can begin chatting with it without manual copy-pasting.

#### Acceptance Criteria
```gherkin
Scenario: Add a valid web link
  Given I am on the main dashboard
  When I paste a link like "https://example.com/article"
  Then the system correctly extracts the text
    And a source card appears in the sidebar within 3 seconds.
```

#### Technical Specifications
- **Processing**: Frontend sends URL to BE. BE uses a headless crawler (Puppeteer/Playwright) to extract main article text, bypassing ads/headers.
- **Summary**: BE generates a 2-sentence summary and title from the extracted HTML content.

### US-02: Upload File
**Story:** As a **researcher**, I want to **upload a PDF or Word file**, so that **I can analyse long documents** without being limited by copy-paste character counts.

#### Acceptance Criteria
```gherkin
Scenario: Upload a local PDF document
  Given I have a research paper in "PDF" format
  When I drag-and-drop the file into the upload area
  Then a progress bar displays the upload status
    And a source card appears once the analysis is complete.
```

#### Technical Specifications
- **Parsers**: Use `pdf-parse` for PDF and `mammoth` for .docx files.
- **Constraints**: 20MB file limit. Auto-reject larger files with a clear error message.

### US-03: Remove a Source
**Story:** As a **user**, I want to **remove a source**, so that **I can keep my workspace clean** and ensure the AI only focuses on the data I care about right now.

#### Acceptance Criteria
```gherkin
Scenario: Remove an existing source
  Given I have previously added "Document_A"
  When I click the "Delete" icon on its source card
  Then "Document_A" is removed from the sidebar and from the AI's current memory.
```

#### Technical Specifications
- **Cascade Delete**: Removing a source must purge its associated embeddings from the active session context.

---

## Epic 2 — Core Chat

### US-04: Multi-Source Q&A
**Story:** As a **researcher**, I want to **ask questions across multiple documents at once**, so that **I can find connections** and synthesize answers from multiple authorities.

#### Acceptance Criteria
```gherkin
Scenario: Ask a question spanning multiple sources
  Given I have selected (ticked) two different sources: "Doc A" and "Doc B"
  When I ask "What is the common theme between these two?"
  Then the AI generates an answer that uses facts from both sources.
```

#### Technical Specifications
- **Context Aggregation**: Performs Top-K retrieval across all active Vector indices.
- **Token Budget**: Max 8,000 tokens for the combined context.
- **Prompting**: Instruct LLM to explicitly compare and contrast data between sources.

### US-05: AI Citations & Source Traceability
**Story:** As a **user**, I want **AI answers to cite source documents**, so that **I can verify the information** and read the original text for more detail.

#### Acceptance Criteria
```gherkin
Scenario: Click a citation to view source
  Given the AI has provided an answer with a citation marker like "[Source A]"
  When I click on the citation marker
  Then the source viewer opens and scrolls automatically to the exact passage cited.
```

#### Technical Specifications
- **Metadata**: Each vector embedding chunk stores `source_id` and `page_number`.
- **UI Logic**: Clicking a marker triggers a scroll event in the Left Panel (Source Text).

---

## Epic 3 — Studio

### US-06: Generate MindMap
**Story:** As a **student**, I want to **convert a document into a mind map**, so that **I can understand its structural hierarchy** visually at a glance.

#### Acceptance Criteria
```gherkin
Scenario: Create a visual mind map
  Given I am viewing a source document
  When I select the "MindMap" studio tool
  Then a visual tree structure is displayed
    And it accurately reflects the main themes and sub-themes of the text.
```

#### Technical Specifications
- **Format**: Structured JSON: `{ nodes: [], edges: [] }`. 
- **Validation**: Schema check for `nodes` and `edges`. Max 20 total nodes.
- **Latency**: Target < 10s.

### US-07: Generate Quiz (MCQ)
**Story:** As a **teacher**, I want to **generate multiple-choice questions**, so that **I can test my students' comprehension** without manual question drafting.

#### Acceptance Criteria
```gherkin
Scenario: Create a multiple-choice quiz
  Given a document with informative content
  When I select the "Quiz" tool
  Then 5-10 questions are generated with multiple options
    And each question includes an explanation for the correct answer.
```

#### Technical Specifications
- **Format**: JSON Array of Objects.
- **Rules**: Distractors must be plausible. No "All of the above".
- **Validation**: Ensure `answer_index` is in range [0-3].

### US-08: Flashcards
**Story:** As a **student**, I want to **create flashcards automatically**, so that **I can practice active recall** on key terms and definitions.

#### Acceptance Criteria
```gherkin
Scenario: Study with flashcards
  Given a document containing technical definitions
  When I generate "Flashcards"
  Then a set of digital cards is created
    And I can flip each card to see the answer on the back.
```

#### Technical Specifications
- **Format**: JSON Array of `{ front, back }`.
- **UI Logic**: Use CSS 3D Transforms for the flip effect. Max 15 cards.

### US-09: Deep Report (Markdown Synthesis)
**Story:** As a **content creator**, I want to **generate a comprehensive report**, so that **I can summarize multiple sources** into a single cohesive article.

#### Acceptance Criteria
```gherkin
Scenario: Generate a long-form summary report
  Given I have selected several related documents
  When I generate a "Deep Report"
  Then a structured document is produced with headings and a table of contents
    And the report includes references to all selected sources.
```

#### Technical Specifications
- **Format**: Markdown (.md) with hierarchical headers (H1-H3).
- **Length**: 500 – 1,500 words. Mandatory Table of Contents.

---

## Epic 4 — Auth & Tier Enforcement

### US-10: Guest Paywall Enforcement
**Story:** As a **product manager**, I want to **block guests from accessing Studio tools**, so that **we can incentivize account registration** and premium subscriptions.

#### Acceptance Criteria
```gherkin
Scenario: Block guest from Studio
  Given I am using the platform as a "Guest"
  When I try to click on any Studio tool (e.g., MindMap)
  Then I am presented with a "Sign Up" modal 
    And I cannot view the generated content until I create an account.
```

#### Technical Specifications
- **Auth Trigger**: Intercept Studio requests and check for the `isGuest` flag. 
- **State Preservation**: The "Sign Up" modal must allow the user to continue their work exactly where they left off after registration.

---

## Epic 5 — Marketing & Conversion (Sneak Peek)

The Home page features a "Lite" preview of Digesty to drive adoption.

### Home Teaser Architecture
```mermaid
graph LR
    A["Home Page Teaser"] -->|Click Explore| B["Redirect to /digest"]
    B -->|Guest| C["1 Source Limit + Studio Paywall"]
```

### Sneak Peek (Teaser) AI Output Definition
- **Max Word Count**: 100 words.
- **Structure**: 1 Para + 3 Bullets.

### Home Teaser Interaction Flow (US-11 & US-12)

#### US-11: Multi-step Loading Visualization
**Story:** As a **new visitor**, I want to **see a clear progress breakdown**, so that **I understand the extraction and AI analysis steps** while I wait.

#### Acceptance Criteria
```gherkin
Scenario: Watch the loading steps
  Given I am processing a URL or a file
  When the loading state begins
  Then it displays four distinct steps: "Reading Source", "Vectorizing", "AI Analysis", and "Done".
```

#### Technical Specifications
- **Duration**: Total visual cycle < 4.5s for the Home teaser.
- **UI Component**: CSS-driven step indicators.

### US-12: Teaser quality and handover
**Story:** As a **new visitor**, I want to **see a "Lite" preview result**, so that **I can experience the value of Digesty** without signing up first.

#### Acceptance Criteria
```gherkin
Scenario: Preview from Home page
  Given I have provided a sample URL on the Home page
  When the loading finishes
  Then I see a high-quality summary and 3 key insights
    And I can click "Bắt đầu phân tích sâu" to enter the full workspace with my data.
```

#### Technical Specifications
- **Teaser Result**: Max 100 words. 1 Paragraph + 3 Bullets.
- **Handover**: Use `localStorage` to transport the source file data to the authenticated `/digest` route.

---

## Epic 6 — Vibe Slangsty Autoparsing

### US-13: Auto-Highlight & Semantic Lookup
**Story:** As a **content creator**, I want the system to **detect and highlight Slang words generated by AI**, so that **I can understand their context and explore their meanings**.

#### Acceptance Criteria
```gherkin
Scenario: View AI generated text containing Slangs
  Given the AI generates text in the Studio
  When the text contains words present in the active SlangStore
  Then those exact words are highlighted visually (dashed underline or custom color)
    And hovering over the word shows a custom tooltip with its definition
    And clicking the word opens the Vibe Dictionary Mini-App in a new tab.
```

#### Technical Specifications
- **Text Parsing**: After AI generation completes (`isGenerating` becomes false), text is run through a parser that checks `SlangStore`.
- **Parsing Logic**: Use precise bounding constraints based on whitespace/punctuation to avoid partial word highlighting (e.g., "suy" vs "suy nghĩ").
- **UI Elements**: Elements are wrapped in `<span class="tv-slang-highlighted" />` and tracked via global event listeners on the `div` wrapper for React mouse events.

### US-14: Contribute Additional Definition for a Word

**Story:** As a **community member**, I want to **add my own definition for an existing slang word**, so that **the dictionary evolves with diverse real-world usage**.

#### User Flow (Step-by-Step)

```
1. User lands on /app/vibe-dictionary/:slug (Word Detail page)
2. User reads existing definitions + AI Summary
3. User clicks "+ Thêm định nghĩa" button (top-right of section header)
4. An inline form slides open (NO page reload):
   ├── Language select: Tiếng Việt | Tiếng Anh
   ├── Author nickname (optional, defaults to "Người dùng ẩn danh")
   ├── Definition textarea (required)
   └── Example sentence input (optional)
5. User writes their definition and clicks "Gửi định nghĩa"
6. Client-side validation runs (see rules below)
   ├── FAIL → inline red error message shown, form stays open
   └── PASS → definition added to local list with status "pending"
7. Green success banner shown for 4 seconds
8. New definition card appears at bottom of list with "⏳ Chờ duyệt" badge
9. AI Summary chip updates: "Tổng hợp từ N định nghĩa"
   └── N only counts approved definitions (not pending)
```

#### Acceptance Criteria (Gherkin)

```gherkin
Scenario: Submit a valid new definition
  Given I am on /app/vibe-dictionary/Chằm kẽm
  When I click "+ Thêm định nghĩa"
  And I select "Tiếng Việt"
  And I enter a definition of 15 characters
  And I click "Gửi định nghĩa"
  Then a green success banner appears for 4 seconds
  And my definition appears with a "⏳ Chờ duyệt" badge
  And the upvote button on my definition is disabled

Scenario: Submit with empty definition
  Given the contribute form is open
  When I submit without filling the definition field
  Then I see error: "Vui lòng nhập định nghĩa."

Scenario: Submit a definition that is too short
  Given the contribute form is open
  When I enter a definition with fewer than 10 characters
  Then I see error: "Định nghĩa quá ngắn (tối thiểu 10 ký tự)."

Scenario: Submit a definition that is too long
  Given the contribute form is open
  When I enter a definition with more than 500 characters
  Then the character counter turns red
  And clicking submit shows error: "Định nghĩa quá dài (tối đa 500 ký tự)."

Scenario: Submit using disallowed characters
  Given the contribute form is open
  When I enter a definition containing Japanese/Chinese/emoji characters
  Then I see error: "[Ngôn ngữ bị chặn] Chỉ hỗ trợ Tiếng Việt và Tiếng Anh."
```

#### Validation Rules

| Rule ID | Field | Constraint | Error Message |
|:---|:---|:---|:---|
| V-01 | Definition | Required (non-empty) | "Vui lòng nhập định nghĩa." |
| V-02 | Definition | Min 10 characters | "Định nghĩa quá ngắn (tối thiểu 10 ký tự)." |
| V-03 | Definition | Max 500 characters | "Định nghĩa quá dài (tối đa 500 ký tự)." |
| V-04 | Definition | VN/EN charset only (Regex) | "[Ngôn ngữ bị chặn] Chỉ hỗ trợ Tiếng Việt và Tiếng Anh." |
| V-05 | Example | VN/EN charset only if filled | Same as V-04 |
| V-06 | All fields | Server: AI hate-speech filter | Definition flagged → status = `rejected`, user notified |

**Regex pattern (client-side):**
```
/^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơưăạảấ...ỹ\s0-9.,!?'"()-]+$/
```

#### Data Model

```typescript
interface UserDefinition {
  id: string;              // "def-{timestamp}"
  wordId: string;          // FK → SlangWord.id
  text: string;            // The definition body (10–500 chars)
  example: string;         // Optional usage example
  author: string;          // Display name, defaults to "Người dùng ẩn danh"
  lang: 'vi' | 'en';       // Language of the definition
  upvotes: number;         // Starts at 0, incremented by community
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;       // ISO date string
  reviewedAt?: string;     // Set by admin on approve/reject
  reviewNote?: string;     // Optional admin rejection reason
}
```

#### AI Output Behaviour

| Trigger | AI Action | Input |
|:---|:---|:---|
| Page load | Generate summary from canonical definition only | `word.definition + word.longExplanation` |
| New **approved** definition added | Re-generate summary incorporating all approved defs | `[def1.text, def2.text, ...]` joined |
| Definition count changes | Update chip: "Tổng hợp từ N định nghĩa" | N = approved count |

**AI Summary Prompt Template (backend):**
```
System: You are a Vietnamese Gen-Z slang dictionary assistant. 
Summarize the following community definitions for the word "{word}" 
into a single paragraph of 2-3 sentences in Vietnamese. 
Be concise, accurate, and engaging. Do not add opinions.

Definitions:
{definitions.map((d, i) => `${i+1}. ${d.text}`).join('\n')}

Example usage: {topDefinition.example}
```

#### API Endpoints (Future Backend)

| Method | Endpoint | Auth | Body | Response |
|:---|:---|:---|:---|:---|
| `GET` | `/api/words/:id/definitions` | None | — | `Definition[]` sorted by upvotes DESC |
| `POST` | `/api/words/:id/definitions` | User token | `{ text, example, author, lang }` | `Definition` (status: pending) |
| `PATCH` | `/api/definitions/:id/upvote` | User token | — | `{ upvotes: number }` |
| `PATCH` | `/api/admin/definitions/:id` | Admin token | `{ status, reviewNote }` | Updated `Definition` |

#### Edge Cases

| ID | Scenario | Expected Behaviour |
|:---|:---|:---|
| ED-01 | User submits duplicate definition identical to existing | Show warning: "Định nghĩa tương tự đã tồn tại." (future: semantic similarity check) |
| ED-02 | User submits 5+ definitions in < 1 minute | Rate limit: block + "Bạn đang gửi quá nhanh, thử lại sau." |
| ED-03 | Network fails during submission | Show retry banner; form data preserved |
| ED-04 | Admin rejects → user revisits page | Their definition no longer shown; no notification in prototype |
| ED-05 | Word has 0 approved user definitions | AI Summary uses canonical definition only |

---

## System-Wide Edge Cases
To ensure system robustness, the following failure scenarios and expected behaviors are defined:

| ID | Category | Scenario | Expected Behavior |
|:---|:---|:---|:---|
| **EC-01** | Ingestion | URL is behind a login/paywall (e.g., Medium, NYT). | Display error: "Access Denied. This source requires authentication." |
| **EC-02** | Ingestion | Uploaded PDF is a raw scan (no selectable text). | Display error: "No extractable text found. Please use an OCR-processed file." |
| **EC-03** | Ingestion | Uploaded file format is unsupported (.zip, .exe). | Prevent upload and show "Unsupported file format" tooltip. |
| **EC-04** | Core Chat | Question asks for info NOT present in active sources. | AI Refusal: "I'm sorry, I cannot find information about [X] in your current sources." |
| **EC-05** | Core Chat | No source is selected (ticked) in the sidebar. | Disable "Send" button; show tooltip: "Select at least one source to chat." |
| **EC-06** | Studio | Source is too short (< 100 words) for Studio Tools. | Disable Tool button; show tooltip: "Document too short for analysis." |
| **EC-07** | Studio | AI generation takes longer than 30 seconds. | Show "Still processing..." message with a "Retry" button. |
| **EC-08** | Auth | User session expires while using the workspace. | Intercept 401 error and trigger "Session Expired" Login Modal. |
| **EC-09** | Home | Guest exceeds 3 "Sneak Peek" uploads per day. | Block upload and show "Daily limit reached. Sign up for unlimited access." |
| **EC-10** | UI | Multiple large files uploaded simultaneously. | Queue uploads sequentially to prevent browser memory crashes. |

---

## System Routes
1.  **`/digest`**: Focuses on Epic 1, 2.
2.  **`/letter`**: Focuses on Epic 3 (Studio Tools).
3.  **`/app/vibe-dictionary`**: Slangsty Mini-App.

---

## Data Mapping

Tài liệu này mô tả đường đi của dữ liệu từ đầu vào của user đến kết quả cuối cùng, bao gồm các điểm chuyển đổi (transformation) và đích đến lưu trữ (target destination).

### DM-01: Luồng Nạp Tài Liệu (Ingestion Pipeline)

| Trường Nguồn (Source) | Dạng thô | Transformation | Đích đến (Target) |
|:---|:---|:---|:---|
| URL từ User | `string` | Puppeteer crawl → Extract plain text | Chunk array → Vector DB |
| File PDF Upload | `Binary blob` | `pdf-parse` → raw text string | Chunk array → Vector DB |
| File DOCX Upload | `Binary blob` | `mammoth` → HTML → stripped text | Chunk array → Vector DB |
| Văn bản dán tay | `string` | Tokenize trực tiếp | Chunk array → Vector DB |
| Mỗi chunk text | `string (≤512 tokens)` | OpenAI Embedding API → `float[]` | Vector DB (index per session) |

### DM-02: Luồng Hỏi Đáp RAG (Chat Pipeline)

| Bước | Input | Transformation | Output |
|:---|:---|:---|:---|
| 1. Nhận câu hỏi | User query `string` | Embed query → `float[]` | Query vector |
| 2. Semantic Search | Query vector | Cosine similarity top-K | 3-5 chunk strings |
| 3. Build Prompt | System prompt + chunks + query | Ghép chuỗi theo template | Full LLM prompt string |
| 4. LLM Call | Full prompt | Streaming GPT-4o tokens | SSE stream |
| 5. Render output | SSE stream | Markdown parse + citation inject | HTML (React render) |

### DM-03: Luồng Slangsty Dictionary

| Trường | Nguồn | Transformation | Đích |
|:---|:---|:---|:---|
| `word` | User input (form) | Regex validate VN/EN charset | `SlangStore` (in-memory → DB) |
| `definition` | User input | Trim, sanitize HTML | `SlangStore` |
| `status` | System | Auto-set `pending` khi tạo | DB field `status` |
| `auto-highlight` | AI result text | Regex match vs `SlangStore[]` | `<span.tv-slang-highlighted>` |

---

## Non-Functional Requirements (NFRs)

Các chỉ tiêu bắt buộc về chất lượng hệ thống.

### NFR-01: Hiệu năng (Performance)

| ID | Chỉ tiêu | Ngưỡng chấp nhận | Ghi chú |
|:---|:---|:---|:---|
| P-01 | Time to First Byte (TTFB) | < 500ms | CDN + caching tĩnh |
| P-02 | Thời gian tóm tắt tài liệu (< 5 trang) | < 8 giây | Đo từ xác nhận upload |
| P-03 | Chat response first token (streaming) | < 2 giây | Streaming SSE |
| P-04 | Studio Tool generation (MindMap/Quiz) | < 15 giây | LLM call + render |
| P-05 | Slangsty auto-highlight parse time | < 200ms | Client-side Regex |

### NFR-02: Bảo mật (Security)

| ID | Yêu cầu | Chi tiết |
|:---|:---|:---|
| S-01 | File Upload Security | Validate MIME type phía server, không chỉ extension |
| S-02 | Session Isolation | Mỗi session Vector DB được namespace riêng, không leak chéo |
| S-03 | LLM Prompt Injection Prevention | Sanitize user input trước khi đưa vào system prompt |
| S-04 | File Purge | File tạm được xóa khỏi server sau khi vectorize xong |
| S-05 | Rate Limiting | Max 10 requests/phút/IP cho endpoint `/chat` và `/sources` |
| S-06 | Slangsty Content Moderation | AI hate-speech filter trước khi public index |

### NFR-03: Độ sẵn sàng & Khả năng mở rộng (Availability & Scalability)

| ID | Yêu cầu | Chỉ tiêu |
|:---|:---|:---|
| A-01 | Uptime | ≥ 99.5% (trừ bảo trì có thông báo) |
| A-02 | Concurrent Users | Hệ thống ổn định với 500 users đồng thời |
| A-03 | Graceful Degradation | Khi LLM timeout > 30s, hiện retry thay vì crash |

### NFR-04: Khả năng sử dụng (Usability)

| ID | Yêu cầu |
|:---|:---|
| U-01 | Responsive trên mobile (≥ 375px viewport width) |
| U-02 | WCAG 2.1 AA — Đảm bảo tỷ lệ contrast màu sắc |
| U-03 | Loading state rõ ràng cho mọi thao tác AI > 1 giây |
| U-04 | Error message thân thiện (không lộ stack trace) |
| U-05 | Tooltip hướng dẫn cho tính năng mới (Slangsty, Studio Tools) |

---

## Prioritised Backlog

Danh sách công việc được ưu tiên theo giá trị và dependency.

| Rank | ID | Epic | User Story Tóm tắt | MoSCoW | Score | Sprint | Status |
|:---:|:---|:---|:---|:---:|:---:|:---:|:---:|
| 1 | US-10 | Auth | Block guest khỏi Studio → tăng đăng ký | Must | 8 | S1 | 🟡 Planned |
| 2 | US-02 | Digest | Upload PDF/DOCX | Must | 8 | S1 | 🟡 Planned |
| 3 | US-11 | Marketing | Sneak Peek loading animation | Must | 8 | S1 | 🟢 Done |
| 4 | US-01 | Digest | Nạp URL | Must | 7 | S1 | 🟡 Planned |
| 5 | US-03 | Digest | Xóa source | Must | 7 | S1 | 🟡 Planned |
| 6 | US-06 | Studio | MindMap từ tài liệu | Must | 7 | S2 | 🟡 Planned |
| 7 | US-07 | Studio | Quiz từ tài liệu | Must | 7 | S2 | 🟡 Planned |
| 8 | US-08 | Studio | Flashcards | Should | 7 | S2 | 🟡 Planned |
| 9 | US-12 | Marketing | Teaser handover sang Workspace | Must | 7 | S1 | 🟢 Done |
| 10 | US-04 | Chat | Chat đa nguồn | Must | 6 | S2 | 🟡 Planned |
| 11 | US-05 | Chat | Citations trong câu trả lời | Should | 6 | S2 | 🟡 Planned |
| 12 | US-13 | Slangsty | Auto-highlight Slang trong AI text | Must | 6 | S3 | 🟢 Done |
| 13 | US-09 | Studio | Deep Report | Should | 4 | S3 | 🟡 Planned |
