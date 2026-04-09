# Slangsty — Product Requirements Document

**Product:** Slangsty — Gen-Z Vibe Dictionary  
**Version:** 5.0 | **Last Updated:** 06/04/2026  
**Product Owner:** Digesty Team  
**Status:** In Development

---

## 1. Product Vision

Slangsty is a community-powered Gen-Z slang dictionary embedded within Digesty. It helps users discover, understand, and creatively apply Vietnamese and English slang — integrated directly into the AI writing experience at Trạm Viết.

> **Goal:** Make slang accessible, searchable, and usable in real content creation — without leaving Digesty.

---

## 2. Personas

| Persona | Description | Primary Goal |
|:---|:---|:---|
| **The Curious Reader** | Came across a term they don't understand | Find its meaning quickly |
| **The Community Contributor** | Loves language, wants to enrich the dictionary | Add and define new terms |
| **The Content Creator** | Writing trendy posts, wants vibrant language | Use slang naturally in their content |

---

## 3. Hierarchy: Theme → Epic → User Story

```mermaid
graph TD
    T1["🎯 Theme 1\nDiscover & Understand Slang"]
    T2["🎯 Theme 2\nContribute to the Dictionary"]
    T3["🎯 Theme 3\nWrite with Slang — Trạm Viết"]

    T1 --> E1["Epic 1.1\nBrowse & Search"]
    T1 --> E2["Epic 1.2\nRead Word Details"]
    T2 --> E3["Epic 2.1\nAdd New Words"]
    T2 --> E4["Epic 2.2\nAdd Definitions"]
    T3 --> E5["Epic 3.1\nGenerate Content"]
    T3 --> E6["Epic 3.2\nDiscover Slang in Output"]
    T3 --> E7["Epic 3.3\nApply Slang to Content"]

    E1 --> US01["US-01: Browse trending"]
    E1 --> US02["US-02: Search"]
    E2 --> US03["US-03: AI Summary"]
    E2 --> US04["US-04: Read definitions"]
    E2 --> US05["US-05: Upvote"]
    E2 --> US06["US-06: Related words"]
    E3 --> US07["US-07: Submit new word"]
    E4 --> US08["US-08: Add definition"]
    E5 --> US09["US-09: Generate post"]
    E6 --> US10["US-10: See highlights"]
    E6 --> US11["US-11: Hover preview"]
    E6 --> US12["US-12: Click to dictionary"]
    E7 --> US13a["US-13a: Get suggestions"]
    E7 --> US13b["US-13b: Replace word"]
    E7 --> US14["US-14: Undo replacement"]
```

---

## 4. Use Case Diagrams

### Theme 1 & 2 — Dictionary

```mermaid
graph LR
    Guest(["👤 Guest"])
    User(["👤 User"])
    Admin(["⚙️ Admin"])

    Guest --> UC1["Browse trending\nUS-01"]
    Guest --> UC2["Search\nUS-02"]
    Guest --> UC3["View AI Summary\nUS-03"]
    Guest --> UC4["Read definitions\nUS-04"]
    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC5["Upvote\nUS-05"]
    User --> UC6["Submit word\nUS-07"]
    User --> UC7["Add definition\nUS-08"]
    Admin --> UC8["Approve / Reject"]
```

### Theme 3 — Trạm Viết

```mermaid
graph LR
    Creator(["✍️ Content Creator"])

    Creator --> UC1["Generate post\nUS-09"]
    Creator --> UC2["View highlights\nUS-10"]
    Creator --> UC3["Hover preview\nUS-11"]
    Creator --> UC4["Click to dict\nUS-12"]
    Creator --> UC5["Get suggestions\nUS-13a"]
    Creator --> UC6["Replace word\nUS-13b"]
    Creator --> UC7["Undo\nUS-14"]
    UC1 --> UC2
    UC5 --> UC6
    UC6 --> UC7
```

---

## 5. Theme 1 — Discover & Understand Slang

---

### Epic 1.1 — Browse & Search

---

#### US-01: Browse Trending Slang Words

**As a** curious reader,  
**I want to** see a list of popular slang words on the home page,  
**so that** I can discover trending Gen-Z terms without knowing what to search for.

**Priority:** Must Have | **Estimate:** S

**UI — Dictionary Home Page:**

```
┌─────────────────────────────────────────────────────┐
│  ⚡ SLANGSTY          [🔍 Tìm từ lóng...     ]  [+] │
│  [ 🔥 Trending ]  [ ✨ Mới cập nhật ]              │
├─────────────────────────────────────────────────────┤
│  🔥 Top Trending Hôm Nay                            │
├─────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────┐ │
│ │  Chằm kẽm          [Tâm lý] [Gen-Z]            │ │
│ │  ⚡ Từ lóng Gen-Z phổ biến, dùng để nói...      │ │
│ │  Là cách nói trại của "trầm cảm"...             │ │
│ │  | "Nhìn deadline mà chằm kẽm luôn"            │ │
│ │  👍 12,450                    Xem chi tiết →   │ │
│ └─────────────────────────────────────────────────┘ │
│ ┌─────────────────────────────────────────────────┐ │
│ │  Flex               [Thành công] [Show off]     │ │
│ │  ⚡ "Flex" là từ mô tả hành động khoe khoang... │ │
│ │  Khoe khoang, phô trương thành tích hoặc tài...  │ │
│ │  | "Thôi flex chút đi, mua xe mới rồi"         │ │
│ │  👍 8,320                     Xem chi tiết →   │ │
│ └─────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

**Acceptance Criteria:**

```gherkin
Scenario: View trending list on page load
  Given I open /app/vibe-dictionary
  Then I see slang words sorted by most upvotes descending
  And each card shows: word name, tags, AI snippet, definition, example, upvote count

Scenario: Switch to Newest tab
  When I click "Mới cập nhật"
  Then the list re-sorts by most recently added words first
```

---

#### US-02: Search for a Specific Slang Word

**As a** curious reader,  
**I want to** type a keyword and see matching results instantly,  
**so that** I can find a specific term without scrolling.

**Priority:** Must Have | **Estimate:** S

**UI — Search State:**

```
┌─────────────────────────────────────────────────────┐
│  ⚡ SLANGSTY          [🔍 mệt              ×]  [+] │
├─────────────────────────────────────────────────────┤
│  Kết quả tìm kiếm cho "mệt"                        │
├─────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────┐ │
│ │  Chằm kẽm          [Tâm lý]                    │ │
│ │  ⚡ Diễn đạt trạng thái mệt mỏi, chán nản...   │ │
│ │  Là cách nói trại của "trầm cảm"...             │ │
│ │  👍 12,450                    Xem chi tiết →   │ │
│ └─────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────┤
│  ← Not found state:                                 │
│  😕 Khum tìm thấy từ này gòi...                    │
│  [+ Đóng góp từ mới]                               │
└─────────────────────────────────────────────────────┘
```

**Acceptance Criteria:**

```gherkin
Scenario: Real-time search
  Given I am on the dictionary home
  When I type "mệt" into the search bar
  Then the list filters instantly without pressing Enter
  And results match words whose name OR definition contains "mệt"
  And the section heading shows: Kết quả tìm kiếm cho "mệt"

Scenario: No results found
  Given I search for a term with no matches
  Then I see an empty state message
  And a CTA to contribute the word
```

---

### Epic 1.2 — Read Word Details

---

#### US-03: View AI Summary of a Slang Word

**As a** curious reader,  
**I want to** see a short AI-generated summary at the top of a word's page,  
**so that** I understand the meaning in seconds without reading all definitions.

**Priority:** Must Have | **Estimate:** M

**UI — Word Detail Page (Top Section):**

```
┌─────────────────────────────────────────────────────┐
│  ⚡ SLANGSTY                    ← Quay về từ điển  │
├─────────────────────────────────────────────────────┤
│                                                     │
│  Chằm kẽm   [Tâm lý] [Gen-Z]                       │
│  ✍️ Đóng góp bởi user123 · 01/04/2026              │
│                                                     │
│  ┌─── ⚡ AI SUMMARY ─────────────────────────────┐ │
│  │                    Tổng hợp từ 3 định nghĩa ✦ │ │
│  │                                               │ │
│  │  [Spinner 800ms → rồi hiện text bên dưới]    │ │
│  │                                               │ │
│  │  "Chằm kẽm" là từ lóng Gen-Z phổ biến,       │ │
│  │  dùng để diễn tả trạng thái trầm cảm nhẹ...  │ │
│  └───────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

**Acceptance Criteria:**

```gherkin
Scenario: AI Summary loads on page entry
  Given I navigate to /app/vibe-dictionary/Chằm kẽm
  Then a yellow summary card appears at the top
  And a loading spinner is shown briefly (~800ms)
  And the final summary is 2–3 sentences in Vietnamese

Scenario: Summary reflects approved definition count
  Given a word has 3 approved community definitions
  Then the chip shows: "Tổng hợp từ 3 định nghĩa"

Scenario: No approved user definitions yet
  Given no user definitions have been approved
  Then the chip shows "Tổng hợp từ 2 định nghĩa" (canonical + alt)
```

---

#### US-04: Read Community Definitions and Examples

**As a** curious reader,  
**I want to** read multiple community definitions with examples,  
**so that** I understand how the word is used across different contexts.

**Priority:** Must Have | **Estimate:** S

**UI — Definitions Section:**

```
┌─────────────────────────────────────────────────────┐
│  📖 Định nghĩa từ cộng đồng (3)   [+ Thêm định nghĩa]│
├─────────────────────────────────────────────────────┤
│ ┌── 4px đỏ ────────────────────────────────────────┐│
│ │ #1  Là cách nói trại của "trầm cảm", dùng khi    ││
│ │     muốn nói bản thân đang ở trạng thái...       ││
│ │                                                   ││
│ │  | "Nhìn deadline mà chằm kẽm luôn các bạn ơi"  ││
│ │                                                   ││
│ │  — user123                        👍 1,200 ↑     ││
│ └───────────────────────────────────────────────────┘│
│ ┌── 4px xám ────────────────────────────────────────┐│
│ │ #2  Cách giải thích khác: cảm giác chán đời nhẹ...││
│ │  — Người dùng ẩn danh             👍 480 ↑       ││
│ └───────────────────────────────────────────────────┘│
│ ┌── 4px vàng (pending) ─────────────────────────────┐│
│ │ #3  Một góc nhìn khác từ Gen-Z miền Nam...       ││
│ │                              ⏳ Chờ duyệt         ││
│ │  — yourname                    [👍 disabled]      ││
│ └───────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────┘
```

**Acceptance Criteria:**

```gherkin
Scenario: View definition list
  Given I am on a word's detail page
  Then I see at least 2 definitions
  And each shows: rank badge (#1, #2...), definition text, example, author

Scenario: Primary definition is visually prominent
  Then definition #1 has a red left border

Scenario: Example sentence is visually different
  When a definition includes an example
  Then it displays in italics with a yellow left border
```

---

#### US-05: Upvote a Definition

**As a** curious reader,  
**I want to** upvote definitions I find accurate,  
**so that** the best definitions rise to the top.

**Priority:** Should Have | **Estimate:** S

**UI — Upvote States:**

```
  Default:  [ 👍  1,200 ]   ← grey border
  Active:   [ 👍  1,201 ]   ← red fill, white text
  Pending:  [ 👍  —     ]   ← disabled, greyed out
```

**Acceptance Criteria:**

```gherkin
Scenario: Upvote on
  Given definition #1 shows 1,200 upvotes
  When I click the upvote button
  Then the count shows 1,201 and the button turns red

Scenario: Upvote off (toggle)
  Given I have already upvoted
  When I click again
  Then the vote is removed and the count decreases by 1
```

---

#### US-06: Discover Related Slang Words

**As a** curious reader,  
**I want to** see related slang words at the bottom of a word's page,  
**so that** I can explore connected terms naturally.

**Priority:** Should Have | **Estimate:** S

**Acceptance Criteria:**

```gherkin
Scenario: Related words are shown
  Given "Chằm kẽm" has tags = ["Tâm lý"]
  Then I see up to 4 related word cards sharing the same tag

Scenario: Navigate to a related word
  When I click a related word card
  Then I navigate to that word's detail page
```

---

## 6. Theme 2 — Contribute to the Dictionary

---

### Epic 2.1 — Add New Words

---

#### US-07: Submit a New Slang Word

**As a** community contributor,  
**I want to** submit a slang word that doesn't exist yet,  
**so that** other users can learn from terms I use in real life.

**Priority:** Must Have | **Estimate:** M

**UI — Contribute Modal:**

```
┌──────────────────────────────────────────────────────┐
│  Đóng góp từ lóng                                 [×]│
├──────────────────────────────────────────────────────┤
│  [🇻🇳 Tiếng Việt ▼]   [Từ lóng...           ]       │
│  ⚠️ Chỉ hỗ trợ Tiếng Việt và Tiếng Anh              │
│                                                      │
│  Ý nghĩa ngắn gọn *                                 │
│  ┌──────────────────────────────────────────────┐    │
│  │ Giải thích từ này một cách ngắn gọn...       │    │
│  └──────────────────────────────────────────────┘    │
│                                                      │
│  Mô tả thêm / Nguồn gốc                             │
│  ┌──────────────────────────────────────────────┐    │
│  │ Kể thêm về bối cảnh, cách dùng...            │    │
│  └──────────────────────────────────────────────┘    │
│                                                      │
│  [Ví dụ câu...              ] [Tên của bạn...  ]     │
│                                                      │
│  ┌── Error (nếu có) ───────────────────────────┐     │
│  │ ❌ Vui lòng nhập từ và giải nghĩa!           │     │
│  └─────────────────────────────────────────────┘     │
│                                                      │
│  [            ✓ Gửi duyệt lên Slangsty          ]   │
└──────────────────────────────────────────────────────┘
```

**Acceptance Criteria:**

```gherkin
Scenario: Successful submission
  Given I click "Đóng góp từ mới"
  And I fill in the word name and definition in Vietnamese
  When I click "Gửi duyệt lên Slangsty"
  Then the modal closes
  And the list switches to "Mới cập nhật"
  And my new word appears with a [NEW] badge

Scenario: Missing required field
  When I submit without a word name or definition
  Then I see: "Vui lòng nhập từ và giải nghĩa!"
  And the modal stays open

Scenario: Unsupported language
  When I enter non-Vietnamese/English characters
  Then I see: "[Ngôn ngữ bị chặn] Chỉ được dùng Tiếng Việt và Tiếng Anh"
```

**Business Rules:** BR-01, BR-02, BR-03

---

### Epic 2.2 — Add Definitions to Existing Words

---

#### US-08: Add an Additional Definition to an Existing Word

**As a** community contributor,  
**I want to** add my own definition to a word that already exists,  
**so that** the dictionary captures diverse real-world usage.

**Priority:** Must Have | **Estimate:** M

**UI — Inline Contribute Form (expanded):**

```
┌──────────────────────────────────────────────────────┐
│  📖 Định nghĩa từ cộng đồng (2)   [ × Hủy ]         │
├──────────────────────────────────────────────────────┤
│  ┌── ✍️ Đóng góp định nghĩa của bạn ───────────────┐ │
│  │  [🇻🇳 Tiếng Việt ▼]  [Biệt danh (tùy chọn)  ]  │ │
│  │                                                  │ │
│  │  ┌────────────────────────────────────────────┐ │ │
│  │  │ Định nghĩa theo cách hiểu của bạn về...    │ │ │
│  │  │                                            │ │ │
│  │  └────────────────────────────────────────────┘ │ │
│  │  48/500  ← counter (turns red > 450)             │ │
│  │                                                  │ │
│  │  [Ví dụ câu dùng từ này trong thực tế...      ] │ │
│  │                                                  │ │
│  │  ⚠️ Chỉ hỗ trợ Tiếng Việt và Tiếng Anh         │ │
│  │                                                  │ │
│  │  ┌── Error ───────────────────────────────────┐ │ │
│  │  │ ❌ Định nghĩa quá ngắn (tối thiểu 10 ký tự)│ │ │
│  │  └────────────────────────────────────────────┘ │ │
│  │                                                  │ │
│  │  [ ✓ Gửi định nghĩa ]                           │ │
│  └──────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────┘

← After submit success:
┌──────────────────────────────────────────────────────┐
│  ✅ Cảm ơn bạn đã đóng góp! 🎉                       │
│  Định nghĩa đang được Admin xem xét...               │
└──────────────────────────────────────────────────────┘
```

#### Contribute Definition — User Flow

```mermaid
flowchart TD
    A[Word Detail Page] --> B["Click '+ Thêm định nghĩa'"]
    B --> C[Inline form opens — no page reload]
    C --> D[Fill: language · nickname · definition · example]
    D --> E["Click 'Gửi định nghĩa'"]
    E --> F{Validate}
    F -->|Empty| G["❌ Vui lòng nhập định nghĩa"]
    F -->|"< 10 chars"| H["❌ Quá ngắn"]
    F -->|"> 500 chars"| I["❌ Quá dài"]
    F -->|Invalid charset| J["❌ Ngôn ngữ bị chặn"]
    F -->|Pass| K["Add to list — status: pending"]
    K --> L[Form closes]
    L --> M[Green success banner — 4 seconds]
    M --> N["Card: '⏳ Chờ duyệt' badge · upvote disabled"]
```

**Acceptance Criteria:**

```gherkin
Scenario: Open contribute form
  Given I am on any word's detail page
  When I click "+ Thêm định nghĩa"
  Then an inline form appears without reloading the page
  And I see: language selector, nickname field, definition textarea (with counter), example field

Scenario: Successful submission
  Given I write a valid definition of at least 10 characters in Vietnamese
  When I click "Gửi định nghĩa"
  Then the form closes
  And a green success banner "Cảm ơn bạn đã đóng góp! 🎉" appears for 4 seconds
  And my definition appears at the end of the list with badge "⏳ Chờ duyệt"
  And the upvote button on my new definition is disabled

Scenario: Definition too short
  When I submit fewer than 10 characters
  Then I see: "Định nghĩa quá ngắn (tối thiểu 10 ký tự)."

Scenario: Definition too long
  When I type more than 500 characters
  Then the character counter turns red
  And submitting shows: "Định nghĩa quá dài (tối đa 500 ký tự)."

Scenario: Unsupported characters
  When I include emoji or non-VN/EN characters
  Then I see: "[Ngôn ngữ bị chặn] Chỉ hỗ trợ Tiếng Việt và Tiếng Anh."
```

**Business Rules:** BR-01, BR-04, BR-05, BR-06, BR-07

---

## 7. Theme 3 — Write with Slang (Trạm Viết)

---

### Epic 3.1 — Generate Content

---

#### US-09: Generate a Trending Post with Slang

**As a** content creator,  
**I want to** generate a Gen-Z style post using the "Bắt trend" AI tool,  
**so that** my content sounds fresh without me manually writing it.

**Priority:** Must Have | **Estimate:** M

**Acceptance Criteria:**

```gherkin
Scenario: Generate with slang tone
  Given I select the "Bắt trend Slangsty" tool in Trạm Viết
  Then the tone is automatically set to "Gen-Z / Hài hước"
  When I enter my content idea and click "AI Viết ngay"
  Then "Đang tạo nội dung..." loading appears
  And within ~1.5 seconds the AI result is shown in the Result Panel
```

---

### Epic 3.2 — Discover Slang in AI Output

---

#### US-10: See Slang Words Highlighted in the AI Result

**As a** content creator,  
**I want** slang words in the AI output to be automatically underlined,  
**so that** I can spot dictionary terms at a glance.

**Priority:** Must Have | **Estimate:** M

**UI — Highlighted Text in Result Panel:**

```
┌──────────────────────────────────────────────────────┐
│  Kết Quả                          [📖 Slangsty]  [...] │
├──────────────────────────────────────────────────────┤
│                                                      │
│  Thôi, cuối tuần mà ngồi ôm laptop  ___________     │
│  là sao, mấy ní? Nhìn deadline mà   mấy ní          │
│  ___________  quá trời. Hay chill   ───────          │
│  chằm kẽm    cái đã rồi flex sau    ↑ dashed yellow  │
│  ───────────  nha!                  underline        │
│                                                      │
│  Legend:  ─── = .tv-slang-highlighted               │
└──────────────────────────────────────────────────────┘
```

**Acceptance Criteria:**

```gherkin
Scenario: Slang terms are highlighted after generation
  Given AI has generated text containing "Mấy ní"
  And "Mấy ní" exists in the Slangsty dictionary
  Then "Mấy ní" appears with a dashed yellow underline

Scenario: Partial word is not highlighted
  Given the dictionary contains both "suy" and "suy nghĩ"
  When the output contains "suy nghĩ"
  Then only "suy nghĩ" is highlighted — not the standalone "suy"
```

---

#### US-11: Preview a Slang Definition on Hover

**As a** content creator,  
**I want to** hover over a highlighted slang to see a quick definition,  
**so that** I can verify it fits my context without leaving the editor.

**Priority:** Should Have | **Estimate:** S

**UI — Tooltip:**

```
                 ┌──────────────────────────────┐
                 │  💡 Không đồng ý, phản đối   │
                 │  Click để mở Slangsty ↗      │
                 └──────────────────────────────┘
                          ▼
  ...câu văn có  [ khum ]  đang được highlight...
```

**Acceptance Criteria:**

```gherkin
Scenario: Tooltip appears on hover
  Given a slang word is highlighted
  When I hover over it
  Then a floating tooltip shows the word's definition
  And a hint "Click để mở Slangsty" is shown below

Scenario: Tooltip disappears on mouse-out
  When I move the cursor away
  Then the tooltip disappears
```

---

#### US-12: Open the Full Dictionary Page for a Highlighted Word

**As a** content creator,  
**I want to** click a highlighted slang word to open its dictionary page,  
**so that** I can explore its full detail without a separate search.

**Priority:** Should Have | **Estimate:** S

**Acceptance Criteria:**

```gherkin
Scenario: Click opens dictionary in new tab
  Given "Khum" is highlighted in the AI result
  When I click on "Khum"
  Then a new browser tab opens to /app/vibe-dictionary
```

---

### Epic 3.3 — Apply Slang to Content

---

#### US-13a: Get Contextual Slang Suggestions for a Selected Word

**As a** content creator,  
**I want to** select a word and see relevant slang alternatives,  
**so that** suggestions make sense for my current sentence context.

**Priority:** Should Have | **Estimate:** M

**UI — Selection Popup + Slangsty Board:**

```
  Result Panel:
  ┌──────────────────────────────────────────────────┐
  │  ...câu văn và tôi đang rất [mệt mỏi] với...    │
  │                       ───────────                │
  │                      ┌──────────────┐            │
  │                      │ ✨ Vibe Slangsty │         │
  │                      └──────────────┘            │
  └──────────────────────────────────────────────────┘
               ↓ click popup
  ┌─── Slangsty Board (mode: replace) ──────────────┐
  │  🤖 AI Nghĩ Bạn Nên Dùng                        │
  │  ┌─────────────────────┐ ┌────────────────────┐  │
  │  │  Chằm kẽm      ✨   │ │  Xỉu ngang    ✨   │  │
  │  │  Trạng thái mệt...  │ │  Kiệt sức, xỉu...  │  │
  │  │  [Dùng từ này]      │ │  [Dùng từ này]     │  │
  │  └─────────────────────┘ └────────────────────┘  │
  └─────────────────────────────────────────────────┘
```

**Acceptance Criteria:**

```gherkin
Scenario: Popup appears on text selection
  Given the AI result panel is showing content
  When I select any word or phrase longer than 2 characters
  Then a small popup "✨ Vibe Slangsty" appears above my selection

Scenario: Relevant suggestions shown
  When I click the popup
  Then a Slangsty Board opens showing 2 slang suggestions
  And suggestions are semantically related to the selected word

Scenario: Fallback when no contextual match
  Given no slang closely matches the selected word's meaning
  Then the board still shows 2 slang cards labelled "Bạn có thể thử"
```

---

#### US-13b: Replace a Selected Word with a Slang Suggestion

**As a** content creator,  
**I want to** click a suggestion to replace my selected word,  
**so that** the slang fits naturally into the sentence.

**Priority:** Should Have | **Estimate:** M

**UI — After Replacement:**

```
  Before:  ...tôi đang rất  mệt mỏi  với deadline này...
  After:   ...tôi đang rất [Chằm kẽm] với deadline này...
                            ▔▔▔▔▔▔▔▔▔
                         golden glow animation
                         (click to undo)
```

#### Replace Flow

```mermaid
flowchart TD
    A[User selects text in Result Panel] --> B{"> 2 chars\nin Result Panel?"}
    B -->|No| C[Ignore]
    B -->|Yes| D["Popup '✨ Vibe Slangsty'"]
    D --> E[User clicks popup]
    E --> F[Semantic matching vs SlangStore]
    F --> G{"≥ 2 matches?"}
    G -->|Yes| H[Show 2 relevant suggestions]
    G -->|No| I["Fallback top 2 — 'Bạn có thể thử'"]
    H & I --> J[Board opens — mode: replace]
    J --> K[User selects suggestion]
    K --> L["Loading 800ms 'Đang paraphrase...'"]
    L --> M[Selected text replaced in resultText]
    M --> N["Wrapped in span.slang-magical-replace\ndata-original preserved"]
    N --> O[Golden popIn animation]
    O --> P[Board closes]
```

**Acceptance Criteria:**

```gherkin
Scenario: Confirm replacement
  Given the Slangsty Board shows suggestions
  When I click "Chằm kẽm"
  Then a brief loading "Đang paraphrase..." appears (~800ms)
  And my selected word is replaced by "Chằm kẽm" in the result
  And the replaced word shows a golden highlight animation

Scenario: Board closes after replacement
  Then the Slangsty Board closes automatically
```

---

#### US-14: Undo a Slang Replacement

**As a** content creator,  
**I want to** click on a replaced word to immediately revert it,  
**so that** I can undo changes without losing the rest of my content.

**Priority:** Should Have | **Estimate:** S

**UI — Undo Interaction:**

```
  ← Hover state on replaced word:
  cursor: pointer  +  tooltip "Click để hoàn tác"

  ← After click:
  [Chằm kẽm]  →  mệt mỏi   (no animation, instant restore)
```

**Acceptance Criteria:**

```gherkin
Scenario: Single-click undo
  Given I replaced "mệt mỏi" with "Chằm kẽm"
  When I click on "Chằm kẽm"
  Then it immediately reverts to "mệt mỏi"
  And no confirmation dialog appears

Scenario: Independent undo per word
  Given I have replaced 3 different words
  When I click to undo one
  Then only that word reverts; the other two remain
```

---

## 8. Business Rules

| ID | Rule | Stories |
|:---|:---|:---|
| BR-01 | Only Vietnamese and English characters accepted | US-07, US-08 |
| BR-02 | New words default to `pending` until admin approval | US-07 |
| BR-03 | Rate limit: max 5 submissions per minute per user | US-07, US-08 |
| BR-04 | Definition body must be 10–500 characters | US-08 |
| BR-05 | Pending definitions visible only to the submitter's session | US-08 |
| BR-06 | Pending definitions excluded from AI Summary count | US-03, US-08 |
| BR-07 | Upvoting disabled on pending definitions | US-05, US-08 |
| BR-08 | Highlight parser sorts slang by length (longest first) | US-10 |
| BR-09 | Undo requires one click — no confirmation step | US-14 |

---

## 9. Non-Functional Requirements

| ID | Category | Requirement |
|:---|:---|:---|
| NFR-01 | Performance | Highlight parsing < 200ms on a 1,000-word result |
| NFR-02 | Performance | AI Summary visible within 2 seconds of page load |
| NFR-03 | Performance | Suggest board opens within 500ms of popup click |
| NFR-04 | Usability | Contribute definition form opens inline — no page reload |
| NFR-05 | Usability | Success banner auto-dismisses after 4 seconds |
| NFR-06 | Usability | Undo replacement completes in a single click |
| NFR-07 | Security | All user input sanitized before rendering |

---

## 10. Open Questions

| # | Question | Owner | Status |
|:---|:---|:---|:---|
| Q-01 | AI summaries: generated on-demand or pre-cached? | Engineering | Open |
| Q-02 | Who has admin access to approve/reject submissions? | Product | Open |
| Q-03 | Do pending definitions persist across page refreshes? | Engineering | Open |
| Q-04 | Are users notified when their definition is rejected? | Product | Open |

---

## 11. Story Map

| Theme | Epic | User Stories | Priority |
|:---|:---|:---|:---|
| Discover & Understand | Browse & Search | US-01, US-02 | Must Have |
| Discover & Understand | Read Word Details | US-03, US-04, US-05, US-06 | Must / Should |
| Contribute | Add New Words | US-07 | Must Have |
| Contribute | Add Definitions | US-08 | Must Have |
| Write with Slang | Generate Content | US-09 | Must Have |
| Write with Slang | Discover in Output | US-10, US-11, US-12 | Must / Should |
| Write with Slang | Apply to Content | US-13a, US-13b, US-14 | Should Have |
