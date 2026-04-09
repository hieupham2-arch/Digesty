# Slangsty — Tài Liệu Yêu Cầu Sản Phẩm (PRD)

**Sản phẩm:** Slangsty — Từ Điển Vibe Gen-Z  
**Phiên bản:** 5.0 | **Cập nhật:** 06/04/2026  
**Product Owner:** Digesty Team  
**Trạng thái:** Đang phát triển

---

## 1. Tầm Nhìn Sản Phẩm

Slangsty là từ điển từ lóng Gen-Z do cộng đồng xây dựng, được tích hợp sâu vào Digesty. Slangsty giúp người dùng khám phá, hiểu và sử dụng sáng tạo các từ lóng tiếng Việt và tiếng Anh — kết nối trực tiếp với trải nghiệm viết nội dung AI tại Trạm Viết.

> **Mục tiêu:** Đưa từ lóng vào tầm tay — có thể tra cứu, tìm kiếm và dùng ngay trong sáng tạo nội dung mà không cần rời khỏi Digesty.

---

## 2. Đối Tượng Sử Dụng (Personas)

| Persona | Mô tả | Mục tiêu chính |
|:---|:---|:---|
| **Người tò mò** | Bắt gặp từ lóng không hiểu nghĩa | Tìm hiểu nghĩa nhanh chóng |
| **Người đóng góp** | Yêu ngôn ngữ, muốn làm giàu từ điển | Thêm và định nghĩa từ mới |
| **Người sáng tạo nội dung** | Muốn viết bài trending, cần ngôn ngữ bắt trend | Vận dụng từ lóng tự nhiên vào nội dung |

---

## 3. Phân Cấp: Theme → Epic → User Story

```mermaid
graph TD
    T1["🎯 Theme 1\nKhám Phá & Hiểu Từ Lóng"]
    T2["🎯 Theme 2\nĐóng Góp Vào Từ Điển"]
    T3["🎯 Theme 3\nViết Với Slang — Trạm Viết"]

    T1 --> E1["Epic 1.1\nDuyệt & Tìm Kiếm"]
    T1 --> E2["Epic 1.2\nĐọc Chi Tiết Từ"]
    T2 --> E3["Epic 2.1\nThêm Từ Mới"]
    T2 --> E4["Epic 2.2\nThêm Định Nghĩa"]
    T3 --> E5["Epic 3.1\nTạo Nội Dung"]
    T3 --> E6["Epic 3.2\nKhám Phá Slang Trong Kết Quả"]
    T3 --> E7["Epic 3.3\nÁp Dụng Slang Vào Bài Viết"]

    E1 --> US01["US-01: Xem từ trending"]
    E1 --> US02["US-02: Tìm kiếm từ"]
    E2 --> US03["US-03: Xem AI Summary"]
    E2 --> US04["US-04: Đọc định nghĩa cộng đồng"]
    E2 --> US05["US-05: Upvote định nghĩa"]
    E2 --> US06["US-06: Từ liên quan"]
    E3 --> US07["US-07: Đóng góp từ mới"]
    E4 --> US08["US-08: Thêm định nghĩa"]
    E5 --> US09["US-09: Tạo bài bắt trend"]
    E6 --> US10["US-10: Xem highlight slang"]
    E6 --> US11["US-11: Hover xem định nghĩa nhanh"]
    E6 --> US12["US-12: Click mở từ điển"]
    E7 --> US13a["US-13a: Gợi ý từ slang thay thế"]
    E7 --> US13b["US-13b: Thay thế từ bằng slang"]
    E7 --> US14["US-14: Hoàn tác thay thế"]
```

---

## 4. Phạm Vi

| Trong phạm vi | Ngoài phạm vi |
|:---|:---|
| Từ lóng Tiếng Việt và Tiếng Anh | Các ngôn ngữ khác |
| Cộng đồng đóng góp (từ mới + định nghĩa) | Luồng đăng nhập / xác thực |
| Tự động highlight slang trong Trạm Viết | Chỉnh sửa cộng tác thời gian thực |
| AI Summary tổng hợp định nghĩa | Bảng quản trị duyệt nội dung (tương lai) |
| Upvote định nghĩa | Bình luận / comment trên định nghĩa |

---

## 5. Sơ Đồ Use Case

### Theme 1 & 2 — Từ Điển

```mermaid
graph LR
    Guest(["👤 Khách"])
    User(["👤 Người dùng"])
    Admin(["⚙️ Admin"])

    Guest --> UC1["Xem từ trending\nUS-01"]
    Guest --> UC2["Tìm kiếm từ\nUS-02"]
    Guest --> UC3["Xem AI Summary\nUS-03"]
    Guest --> UC4["Đọc định nghĩa\nUS-04"]
    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC5["Upvote\nUS-05"]
    User --> UC6["Đóng góp từ mới\nUS-07"]
    User --> UC7["Thêm định nghĩa\nUS-08"]
    Admin --> UC8["Duyệt / Từ chối đóng góp"]
```

### Theme 3 — Trạm Viết

```mermaid
graph LR
    Creator(["✍️ Người sáng tạo"])

    Creator --> UC1["Tạo bài bắt trend\nUS-09"]
    Creator --> UC2["Xem slang highlight\nUS-10"]
    Creator --> UC3["Hover xem định nghĩa\nUS-11"]
    Creator --> UC4["Click mở từ điển\nUS-12"]
    Creator --> UC5["Bôi từ - lấy gợi ý\nUS-13a"]
    Creator --> UC6["Thay từ bằng slang\nUS-13b"]
    Creator --> UC7["Hoàn tác thay thế\nUS-14"]
    UC1 --> UC2
    UC5 --> UC6
    UC6 --> UC7
```

---

## 6. Theme 1 — Khám Phá & Hiểu Từ Lóng

---

### Epic 1.1 — Duyệt & Tìm Kiếm

---

#### US-01: Xem Danh Sách Từ Lóng Trending

**Với tư cách là** người tò mò,  
**tôi muốn** thấy danh sách các từ lóng phổ biến nhất khi mở trang,  
**để** tôi có thể khám phá các từ Gen-Z đang hot mà không cần biết phải tìm gì.

**Độ ưu tiên:** Must Have | **Ước lượng:** S

**Giao diện — Trang Chủ Từ Điển:**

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
│ │  ⚡ "Flex" mô tả hành động khoe khoang thành tích│ │
│ │  Khoe khoang tài sản hoặc thành tích hoặc...    │ │
│ │  | "Thôi flex chút đi, mua xe mới rồi"         │ │
│ │  👍 8,320                     Xem chi tiết →   │ │
│ └─────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

**Tiêu Chí Chấp Nhận:**

```gherkin
Kịch bản: Xem danh sách trending khi mở trang
  Khi tôi mở /app/vibe-dictionary
  Thì tôi thấy danh sách từ được sắp xếp theo lượt upvote giảm dần
  Và mỗi card hiển thị: tên từ, tags, AI snippet, định nghĩa, ví dụ, upvote

Kịch bản: Chuyển sang tab Mới cập nhật
  Khi tôi click "Mới cập nhật"
  Thì danh sách được sắp xếp lại theo thứ tự mới nhất
```

---

#### US-02: Tìm Kiếm Từ Lóng Cụ Thể

**Với tư cách là** người tò mò,  
**tôi muốn** nhập keyword và thấy kết quả khớp ngay lập tức,  
**để** tôi có thể tìm từ nhanh mà không cần scroll toàn bộ danh sách.

**Độ ưu tiên:** Must Have | **Ước lượng:** S

**Giao diện — Trạng Thái Tìm Kiếm:**

```
┌─────────────────────────────────────────────────────┐
│  ⚡ SLANGSTY          [🔍 mệt              ×]  [+] │
├─────────────────────────────────────────────────────┤
│  Kết quả tìm kiếm cho "mệt"                        │
├─────────────────────────────────────────────────────┤
│ ┌── Card kết quả ─────────────────────────────────┐ │
│ │  Chằm kẽm     ...                               │ │
│ └─────────────────────────────────────────────────┘ │
├── Khi không có kết quả ─────────────────────────────┤
│  😕 Khum tìm thấy từ này gòi...                    │
│  [+ Đóng góp từ mới]                               │
└─────────────────────────────────────────────────────┘
```

**Tiêu Chí Chấp Nhận:**

```gherkin
Kịch bản: Tìm kiếm realtime
  Khi tôi gõ "mệt" vào ô tìm kiếm
  Thì danh sách lọc ngay lập tức (không cần nhấn Enter)
  Và kết quả khớp với word hoặc definition chứa "mệt"
  Và tiêu đề hiển thị: Kết quả tìm kiếm cho "mệt"

Kịch bản: Không tìm thấy kết quả
  Khi keyword không khớp từ nào
  Thì hiện thông báo trống với nút "Đóng góp từ mới"
```

---

### Epic 1.2 — Đọc Chi Tiết Từ

---

#### US-03: Xem AI Summary Của Từ Lóng

**Với tư cách là** người tò mò,  
**tôi muốn** thấy một đoạn tóm tắt ngắn do AI tạo ra ở đầu trang chi tiết,  
**để** tôi hiểu ngay nghĩa của từ mà không cần đọc hết tất cả định nghĩa.

**Độ ưu tiên:** Must Have | **Ước lượng:** M

**Giao diện — Phần AI Summary Trên Trang Chi Tiết:**

```
┌─────────────────────────────────────────────────────┐
│  ⚡ SLANGSTY                    ← Quay về từ điển  │
├─────────────────────────────────────────────────────┤
│                                                     │
│  Chằm kẽm   [Tâm lý] [Gen-Z]                       │
│  ✍️ Đóng góp bởi user123 · 01/04/2026              │
│                                                     │
│  ┌─── ⚡ AI SUMMARY ──────────────────────────────┐ │
│  │                   Tổng hợp từ 3 định nghĩa ✦  │ │
│  │                                               │ │
│  │  [⏳ Spinner 800ms...]                        │ │
│  │                                               │ │
│  │  "Chằm kẽm" là từ lóng Gen-Z phổ biến,       │ │
│  │  diễn tả trạng thái trầm cảm nhẹ, mệt mỏi... │ │
│  └───────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

**Tiêu Chí Chấp Nhận:**

```gherkin
Kịch bản: AI Summary tải khi vào trang
  Khi tôi vào /app/vibe-dictionary/Chằm kẽm
  Thì tôi thấy card màu vàng ở đầu trang
  Và spinner loading xuất hiện khoảng 800ms
  Và kết quả là đoạn tóm tắt 2-3 câu tiếng Việt

Kịch bản: Chip phản ánh số định nghĩa đã duyệt
  Khi từ có 3 định nghĩa được duyệt
  Thì chip hiển thị: "Tổng hợp từ 3 định nghĩa"

Kịch bản: Chưa có định nghĩa user nào được duyệt
  Thì chip hiển thị "Tổng hợp từ 2 định nghĩa" (canonical + alt)
```

---

#### US-04: Đọc Định Nghĩa Cộng Đồng Và Ví Dụ

**Với tư cách là** người tò mò,  
**tôi muốn** đọc nhiều định nghĩa từ cộng đồng kèm ví dụ thực tế,  
**để** tôi hiểu từ được dùng như thế nào trong các ngữ cảnh khác nhau.

**Độ ưu tiên:** Must Have | **Ước lượng:** S

**Giao diện — Danh Sách Định Nghĩa:**

```
┌─────────────────────────────────────────────────────┐
│  📖 Định nghĩa từ cộng đồng (3)  [+ Thêm định nghĩa]│
├─────────────────────────────────────────────────────┤
│ ┌── viền đỏ 4px ──────────────────────────────────┐ │
│ │ #1  Là cách nói trại của "trầm cảm"...          │ │
│ │  | "Nhìn deadline mà chằm kẽm luôn các bạn ơi" │ │
│ │  — user123                      👍 1,200 ↑      │ │
│ └─────────────────────────────────────────────────┘ │
│ ┌── viền xám 4px ─────────────────────────────────┐ │
│ │ #2  Cảm giác chán đời nhẹ, không muốn làm gì... │ │
│ │  — Người dùng ẩn danh           👍 480 ↑        │ │
│ └─────────────────────────────────────────────────┘ │
│ ┌── viền vàng 4px (pending) ──────────────────────┐ │
│ │ #3  Góc nhìn Gen-Z miền Nam...      ⏳ Chờ duyệt│ │
│ │  — yourname                    [👍 bị vô hiệu]  │ │
│ └─────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────┘
```

**Tiêu Chí Chấp Nhận:**

```gherkin
Kịch bản: Xem danh sách định nghĩa
  Khi tôi vào trang chi tiết của từ
  Thì tôi thấy ít nhất 2 định nghĩa
  Và mỗi card hiển thị: badge thứ tự (#1, #2...), nội dung, ví dụ, tác giả

Kịch bản: Định nghĩa #1 nổi bật hơn
  Thì định nghĩa #1 có viền đỏ bên trái 4px

Kịch bản: Ví dụ câu hiển thị khác biệt
  Khi định nghĩa có ví dụ
  Thì ví dụ được hiển thị in nghiêng với viền vàng bên trái
```

---

#### US-05: Upvote Định Nghĩa

**Với tư cách là** người tò mò,  
**tôi muốn** upvote định nghĩa tôi cho là chuẩn nhất,  
**để** định nghĩa tốt nhất nổi lên đầu danh sách cho người đọc sau.

**Độ ưu tiên:** Should Have | **Ước lượng:** S

**Giao diện — Các Trạng Thái Nút Upvote:**

```
  Mặc định:   [ 👍  1,200 ]   ← viền xám
  Đã vote:    [ 👍  1,201 ]   ← nền đỏ, chữ trắng
  Pending:    [ 👍  —     ]   ← vô hiệu hóa, xám nhạt
```

**Tiêu Chí Chấp Nhận:**

```gherkin
Kịch bản: Bật upvote
  Khi tôi click nút upvote trên định nghĩa có 1,200 votes
  Thì số hiện 1,201 và nút chuyển màu đỏ

Kịch bản: Tắt upvote (toggle)
  Khi tôi đã vote và click lại
  Thì vote bị hủy và số giảm về cũ
```

---

#### US-06: Khám Phá Từ Liên Quan

**Với tư cách là** người tò mò,  
**tôi muốn** thấy các từ liên quan ở cuối trang chi tiết,  
**để** tôi có thể khám phá thêm từ lóng cùng chủ đề một cách tự nhiên.

**Độ ưu tiên:** Should Have | **Ước lượng:** S

**Tiêu Chí Chấp Nhận:**

```gherkin
Kịch bản: Hiển thị từ liên quan
  Khi "Chằm kẽm" có tags = ["Tâm lý"]
  Thì tôi thấy tối đa 4 card từ cùng tag
  Và mỗi card hiển thị: tên từ, định nghĩa ngắn, upvote

Kịch bản: Điều hướng đến từ liên quan
  Khi tôi click card từ liên quan
  Thì trang chuyển đến trang chi tiết của từ đó
```

---

## 7. Theme 2 — Đóng Góp Vào Từ Điển

---

### Epic 2.1 — Thêm Từ Mới

---

#### US-07: Đóng Góp Từ Lóng Mới

**Với tư cách là** người đóng góp cộng đồng,  
**tôi muốn** gửi một từ lóng chưa có trong từ điển,  
**để** người dùng khác có thể học từ những gì tôi dùng trong thực tế.

**Độ ưu tiên:** Must Have | **Ước lượng:** M

**Giao diện — Modal Đóng Góp Từ:**

```
┌──────────────────────────────────────────────────────┐
│  Đóng góp từ lóng                                 [×]│
├──────────────────────────────────────────────────────┤
│  [🇻🇳 Tiếng Việt ▼]   [Từ lóng của bạn...   ]       │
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
│  ┌── Lỗi (nếu có) ─────────────────────────────┐     │
│  │ ❌ Vui lòng nhập từ và giải nghĩa!           │     │
│  └─────────────────────────────────────────────┘     │
│                                                      │
│  [          ✓ Gửi duyệt lên Slangsty            ]   │
└──────────────────────────────────────────────────────┘
```

**Tiêu Chí Chấp Nhận:**

```gherkin
Kịch bản: Gửi thành công
  Khi tôi điền đầy đủ tên từ và định nghĩa bằng tiếng Việt
  Và click "Gửi duyệt lên Slangsty"
  Thì modal đóng lại
  Và danh sách chuyển sang tab "Mới cập nhật"
  Và từ mới hiện đầu tiên với badge [NEW]

Kịch bản: Thiếu trường bắt buộc
  Khi gửi mà chưa điền tên từ hoặc định nghĩa
  Thì hiện: "Vui lòng nhập từ và giải nghĩa!"
  Và modal vẫn mở

Kịch bản: Ngôn ngữ không hỗ trợ
  Khi nhập ký tự không phải Việt/Anh
  Thì hiện: "[Ngôn ngữ bị chặn] Chỉ được dùng Tiếng Việt và Tiếng Anh"
```

**Quy tắc nghiệp vụ:** BR-01, BR-02, BR-03

---

### Epic 2.2 — Thêm Định Nghĩa Cho Từ Có Sẵn

---

#### US-08: Thêm Định Nghĩa Bổ Sung Cho Từ Đã Có

**Với tư cách là** người đóng góp cộng đồng,  
**tôi muốn** thêm định nghĩa của riêng mình cho một từ đã tồn tại,  
**để** từ điển phản ánh được nhiều cách dùng đa dạng trong thực tế.

**Độ ưu tiên:** Must Have | **Ước lượng:** M

**Giao diện — Form Đóng Góp Định Nghĩa (Inline):**

```
┌──────────────────────────────────────────────────────┐
│  📖 Định nghĩa cộng đồng (2)         [ × Hủy ]       │
├──────────────────────────────────────────────────────┤
│  ┌── ✍️ Đóng góp định nghĩa của bạn ───────────────┐ │
│  │  [🇻🇳 Tiếng Việt ▼]  [Biệt danh (tùy chọn)  ]  │ │
│  │                                                  │ │
│  │  ┌────────────────────────────────────────────┐ │ │
│  │  │ Định nghĩa theo cách hiểu của bạn về...    │ │ │
│  │  └────────────────────────────────────────────┘ │ │
│  │  48/500  ← counter (đỏ khi > 450)               │ │
│  │                                                  │ │
│  │  [Ví dụ câu dùng thực tế...                   ] │ │
│  │                                                  │ │
│  │  ⚠️ Chỉ Tiếng Việt và Tiếng Anh                 │ │
│  │                                                  │ │
│  │  ┌── Lỗi ─────────────────────────────────────┐ │ │
│  │  │ ❌ Định nghĩa quá ngắn (tối thiểu 10 ký tự)│ │ │
│  │  └────────────────────────────────────────────┘ │ │
│  │                                                  │ │
│  │  [ ✓ Gửi định nghĩa ]                           │ │
│  └──────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────┘

← Sau khi gửi thành công:
┌──────────────────────────────────────────────────────┐
│  ✅ Cảm ơn bạn đã đóng góp! 🎉                       │
│  Định nghĩa đang được Admin xem xét...               │
└──────────────────────────────────────────────────────┘
```

#### Luồng Đóng Góp Định Nghĩa

```mermaid
flowchart TD
    A[Trang Chi Tiết Từ] --> B["Click '+ Thêm định nghĩa'"]
    B --> C[Form mở inline — không reload trang]
    C --> D[Điền: ngôn ngữ · biệt danh · định nghĩa · ví dụ]
    D --> E["Click 'Gửi định nghĩa'"]
    E --> F{Kiểm tra hợp lệ}
    F -->|Trống| G["❌ Vui lòng nhập định nghĩa"]
    F -->|"< 10 ký tự"| H["❌ Quá ngắn"]
    F -->|"> 500 ký tự"| I["❌ Quá dài"]
    F -->|Ký tự không hợp lệ| J["❌ Ngôn ngữ bị chặn"]
    F -->|Hợp lệ| K["Thêm vào danh sách — trạng thái: pending"]
    K --> L[Form đóng lại]
    L --> M[Banner xanh xuất hiện 4 giây]
    M --> N["Card mới: badge '⏳ Chờ duyệt' · upvote vô hiệu"]
```

**Tiêu Chí Chấp Nhận:**

```gherkin
Kịch bản: Mở form đóng góp
  Khi tôi click "+ Thêm định nghĩa"
  Thì form mở ngay bên dưới nút mà không reload trang
  Và tôi thấy: chọn ngôn ngữ, biệt danh, textarea (counter), ví dụ

Kịch bản: Gửi thành công
  Khi tôi điền định nghĩa hợp lệ ≥ 10 ký tự bằng tiếng Việt
  Và click "Gửi định nghĩa"
  Thì form đóng lại
  Và banner xanh "Cảm ơn bạn đã đóng góp! 🎉" xuất hiện 4 giây
  Và định nghĩa mới hiện ở cuối danh sách với badge "⏳ Chờ duyệt"
  Và upvote trên card đó bị vô hiệu hóa

Kịch bản: Định nghĩa quá ngắn
  Khi gửi ít hơn 10 ký tự
  Thì hiện: "Định nghĩa quá ngắn (tối thiểu 10 ký tự)."

Kịch bản: Định nghĩa quá dài
  Khi nhập hơn 500 ký tự
  Thì counter chuyển đỏ
  Và khi gửi hiện: "Định nghĩa quá dài (tối đa 500 ký tự)."

Kịch bản: Ký tự không hỗ trợ
  Khi nhập emoji hoặc ký tự không phải Việt/Anh
  Thì hiện: "[Ngôn ngữ bị chặn] Chỉ hỗ trợ Tiếng Việt và Tiếng Anh."
```

**Quy tắc nghiệp vụ:** BR-01, BR-04, BR-05, BR-06, BR-07

---

## 8. Theme 3 — Viết Với Slang (Trạm Viết)

---

### Epic 3.1 — Tạo Nội Dung

---

#### US-09: Tạo Bài Viết Bắt Trend Với Slang

**Với tư cách là** người sáng tạo nội dung,  
**tôi muốn** tạo bài viết phong cách Gen-Z bằng công cụ "Bắt trend" AI,  
**để** nội dung của tôi nghe tươi và gần giới trẻ mà không cần tự viết từ đầu.

**Độ ưu tiên:** Must Have | **Ước lượng:** M

**Tiêu Chí Chấp Nhận:**

```gherkin
Kịch bản: Tạo nội dung với tone Gen-Z
  Khi tôi chọn tool "Bắt trend Slangsty" ở Trạm Viết
  Thì tone tự set thành "Gen-Z / Hài hước"
  Khi tôi nhập ý tưởng và click "AI Viết ngay"
  Thì loading "Đang tạo nội dung..." xuất hiện
  Và trong ~1.5 giây kết quả AI hiện trong Result Panel
```

---

### Epic 3.2 — Khám Phá Slang Trong Kết Quả AI

---

#### US-10: Thấy Từ Lóng Được Highlight Trong Kết Quả

**Với tư cách là** người sáng tạo nội dung,  
**tôi muốn** các từ lóng trong kết quả AI được gạch chân tự động,  
**để** tôi nhận ra ngay từ nào thuộc từ điển mà không cần tìm thủ công.

**Độ ưu tiên:** Must Have | **Ước lượng:** M

**Giao diện — Highlight Trong Result Panel:**

```
┌──────────────────────────────────────────────────────┐
│  Kết Quả                          [📖 Slangsty] [...] │
├──────────────────────────────────────────────────────┤
│                                                      │
│  Thôi, cuối tuần mà ngồi ôm laptop                  │
│       _________                                      │
│  là sao mấy ní ? Nhìn deadline mà                   │
│                ↑ gạch chân vàng đứt nét              │
│  ___________                                         │
│  chằm kẽm   quá trời. Hay chill cái đã!             │
│  ─────────                                           │
└──────────────────────────────────────────────────────┘
```

**Tiêu Chí Chấp Nhận:**

```gherkin
Kịch bản: Highlight tự động sau khi generate
  Khi AI tạo ra văn bản chứa "Mấy ní"
  Và "Mấy ní" có trong từ điển Slangsty
  Thì "Mấy ní" xuất hiện với gạch chân vàng đứt nét

Kịch bản: Không highlight nếu là substring của từ dài hơn
  Khi từ điển có cả "suy" và "suy nghĩ"
  Và kết quả AI chứa "suy nghĩ"
  Thì chỉ "suy nghĩ" được highlight — "suy" đứng riêng không bị highlight
```

---

#### US-11: Hover Xem Định Nghĩa Nhanh

**Với tư cách là** người sáng tạo nội dung,  
**tôi muốn** hover chuột lên từ được highlight để xem định nghĩa nhanh,  
**để** tôi kiểm tra từ đó có phù hợp ngữ cảnh không mà không cần rời editor.

**Độ ưu tiên:** Should Have | **Ước lượng:** S

**Giao diện — Tooltip:**

```
                 ┌──────────────────────────────┐
                 │  💡 Không đồng ý, phản đối   │
                 │  Click để mở Slangsty ↗      │
                 └──────────────────────────────┘
                          ▼
  ...câu văn có  [ khum ]  đang được highlight...
```

**Tiêu Chí Chấp Nhận:**

```gherkin
Kịch bản: Tooltip xuất hiện khi hover
  Khi tôi di chuột lên từ được highlight
  Thì tooltip nổi lên hiển thị định nghĩa của từ đó
  Và có dòng gợi ý "Click để mở Slangsty"

Kịch bản: Tooltip biến mất khi rời chuột
  Khi tôi di chuột ra khỏi từ
  Thì tooltip biến mất
```

---

#### US-12: Click Để Mở Trang Từ Điển Đầy Đủ

**Với tư cách là** người sáng tạo nội dung,  
**tôi muốn** click vào từ được highlight để mở trang chi tiết,  
**để** tôi đọc thêm mà không cần tự tìm kiếm lại.

**Độ ưu tiên:** Should Have | **Ước lượng:** S

**Tiêu Chí Chấp Nhận:**

```gherkin
Kịch bản: Click mở từ điển tab mới
  Khi "Khum" đang được highlight trong kết quả
  Và tôi click vào "Khum"
  Thì tab mới mở sang /app/vibe-dictionary
```

---

### Epic 3.3 — Áp Dụng Slang Vào Bài Viết

---

#### US-13a: Nhận Gợi Ý Từ Slang Thay Thế Phù Hợp Ngữ Cảnh

**Với tư cách là** người sáng tạo nội dung,  
**tôi muốn** bôi chọn một từ và nhận gợi ý slang thay thế,  
**để** gợi ý phù hợp với ngữ cảnh câu hiện tại mà tôi không cần tự tìm.

**Độ ưu tiên:** Should Have | **Ước lượng:** M

**Giao diện — Popup Gợi Ý + Slangsty Board:**

```
  Result Panel:
  ┌──────────────────────────────────────────────────┐
  │  ...tôi đang rất [mệt mỏi] với deadline này...  │
  │                   ─────────                      │
  │                  ┌───────────────┐               │
  │                  │ ✨ Vibe Slangsty│               │
  │                  └───────────────┘               │
  └──────────────────────────────────────────────────┘
               ↓ click popup
  ┌─── Slangsty Board (chế độ: gợi ý) ─────────────┐
  │  🤖 AI Nghĩ Bạn Nên Dùng                        │
  │  ┌──────────────────┐   ┌──────────────────┐     │
  │  │  Chằm kẽm   ✨   │   │  Xỉu ngang  ✨   │     │
  │  │  Mệt, chán nản.. │   │  Kiệt sức...     │     │
  │  │  [Dùng từ này]   │   │  [Dùng từ này]   │     │
  │  └──────────────────┘   └──────────────────┘     │
  └─────────────────────────────────────────────────┘
```

**Tiêu Chí Chấp Nhận:**

```gherkin
Kịch bản: Popup xuất hiện khi bôi chọn
  Khi tôi bôi chọn từ hoặc cụm từ > 2 ký tự trong Result Panel
  Thì popup nhỏ "✨ Vibe Slangsty" xuất hiện phía trên vùng chọn

Kịch bản: Gợi ý phù hợp ngữ nghĩa
  Khi tôi click popup
  Thì Slangsty Board mở với 2 gợi ý liên quan đến nghĩa của từ đã chọn

Kịch bản: Fallback khi không có gợi ý phù hợp
  Khi không có từ nào khớp ngữ nghĩa
  Thì board vẫn hiện 2 card với nhãn "Bạn có thể thử"
```

---

#### US-13b: Thay Thế Từ Bằng Từ Slang Được Gợi Ý

**Với tư cách là** người sáng tạo nội dung,  
**tôi muốn** click chọn một gợi ý để thay thế từ đã bôi,  
**để** từ slang khớp tự nhiên vào câu mà tôi không phải viết lại thủ công.

**Độ ưu tiên:** Should Have | **Ước lượng:** M

**Giao diện — Sau Khi Thay Thế:**

```
  Trước:   ...tôi đang rất  mệt mỏi  với deadline...
  Sau:     ...tôi đang rất [Chằm kẽm] với deadline...
                            ▔▔▔▔▔▔▔▔▔
                         animation glow vàng
                         (click để hoàn tác)
```

#### Luồng Thay Thế

```mermaid
flowchart TD
    A[Bôi chọn từ trong Result Panel] --> B{"> 2 ký tự\ntrong Result Panel?"}
    B -->|Không| C[Bỏ qua]
    B -->|Có| D["Popup '✨ Vibe Slangsty' xuất hiện"]
    D --> E[Click popup]
    E --> F[Semantic matching với SlangStore]
    F --> G{"≥ 2 kết quả phù hợp?"}
    G -->|Có| H[Hiện 2 gợi ý liên quan]
    G -->|Không| I["Fallback: top 2 — 'Bạn có thể thử'"]
    H & I --> J[Board mở — chế độ: gợi ý]
    J --> K[Người dùng chọn gợi ý]
    K --> L["Loading 800ms 'Đang paraphrase...'"]
    L --> M[Từ đã chọn được thay thế trong resultText]
    M --> N["Bọc trong span.slang-magical-replace\ndata-original được lưu lại"]
    N --> O[Animation glow vàng]
    O --> P[Đóng Board]
```

**Tiêu Chí Chấp Nhận:**

```gherkin
Kịch bản: Xác nhận thay thế
  Khi tôi click gợi ý "Chằm kẽm"
  Thì loading "Đang paraphrase..." xuất hiện ~800ms
  Và từ đã bôi được thay bằng "Chằm kẽm" trong bài
  Và từ vừa thay có animation glow vàng

Kịch bản: Board tự đóng sau khi thay thế
  Thì Slangsty Board đóng lại tự động
```

---

#### US-14: Hoàn Tác Thay Thế Slang

**Với tư cách là** người sáng tạo nội dung,  
**tôi muốn** click vào từ đã thay để hoàn tác ngay lập tức,  
**để** tôi có thể xóa thay đổi không phù hợp mà không ảnh hưởng phần còn lại.

**Độ ưu tiên:** Should Have | **Ước lượng:** S

**Giao diện — Hoàn Tác:**

```
  ← Hover lên từ đã thay:
  cursor: pointer  +  tooltip "Click để hoàn tác"

  ← Sau khi click:
  [Chằm kẽm]  →  mệt mỏi   (khôi phục tức thì, không animation)
```

**Tiêu Chí Chấp Nhận:**

```gherkin
Kịch bản: Hoàn tác một click
  Khi tôi đã thay "mệt mỏi" bằng "Chằm kẽm"
  Và "Chằm kẽm" đang có glow vàng
  Khi tôi click vào "Chằm kẽm"
  Thì từ khôi phục về "mệt mỏi" ngay lập tức
  Và không có hộp thoại xác nhận nào xuất hiện

Kịch bản: Hoàn tác độc lập từng từ
  Khi tôi đã thay 3 từ khác nhau
  Và click hoàn tác một trong số đó
  Thì chỉ từ đó được khôi phục — 2 từ còn lại không thay đổi
```

---

## 9. Quy Tắc Nghiệp Vụ

| ID | Quy tắc | User Story |
|:---|:---|:---|
| BR-01 | Chỉ chấp nhận ký tự Tiếng Việt và Tiếng Anh trong tất cả form đóng góp | US-07, US-08 |
| BR-02 | Từ mới sau khi gửi ở trạng thái `pending` cho đến khi Admin duyệt | US-07 |
| BR-03 | Giới hạn tốc độ: tối đa 5 lần gửi mỗi phút mỗi người dùng | US-07, US-08 |
| BR-04 | Nội dung định nghĩa phải từ 10 đến 500 ký tự | US-08 |
| BR-05 | Định nghĩa pending chỉ hiển thị cho người đã gửi trong phiên hiện tại | US-08 |
| BR-06 | Định nghĩa pending không được tính vào số trong chip AI Summary | US-03, US-08 |
| BR-07 | Upvote bị vô hiệu hóa trên định nghĩa `pending` | US-05, US-08 |
| BR-08 | Highlight sắp xếp slang theo độ dài (dài trước ngắn sau) để tránh trùng substring | US-10 |
| BR-09 | Hoàn tác thay thế chỉ cần một click — không cần xác nhận | US-14 |

---

## 10. Yêu Cầu Phi Chức Năng

| ID | Nhóm | Yêu cầu |
|:---|:---|:---|
| NFR-01 | Hiệu năng | Highlight hoàn tất < 200ms trên văn bản 1.000 từ |
| NFR-02 | Hiệu năng | AI Summary hiển thị trong vòng 2 giây kể từ khi trang load |
| NFR-03 | Hiệu năng | Slangsty Board mở trong < 500ms sau khi click popup |
| NFR-04 | Khả dụng | Form đóng góp mở inline — trang không reload |
| NFR-05 | Khả dụng | Banner thành công tự ẩn sau 4 giây |
| NFR-06 | Khả dụng | Hoàn tác chỉ một click, không cần xác nhận |
| NFR-07 | Bảo mật | Tất cả input người dùng được sanitize trước khi render |

---

## 11. Câu Hỏi Cần Làm Rõ

| # | Câu hỏi | Phụ trách | Trạng thái |
|:---|:---|:---|:---|
| Q-01 | AI Summary được tạo theo yêu cầu hay pre-cache khi tạo từ? | Engineering | Mở |
| Q-02 | Ai có quyền Admin để duyệt/từ chối đóng góp? | Product | Mở |
| Q-03 | Định nghĩa pending có lưu lại sau khi reload trang không? | Engineering | Mở |
| Q-04 | Người dùng có được thông báo khi định nghĩa bị từ chối không? | Product | Mở |

---

## 12. Story Map Tóm Tắt

| Theme | Epic | User Stories | Độ ưu tiên |
|:---|:---|:---|:---|
| Khám Phá & Hiểu | Duyệt & Tìm Kiếm | US-01, US-02 | Must Have |
| Khám Phá & Hiểu | Đọc Chi Tiết | US-03, US-04, US-05, US-06 | Must / Should |
| Đóng Góp | Thêm Từ Mới | US-07 | Must Have |
| Đóng Góp | Thêm Định Nghĩa | US-08 | Must Have |
| Viết Với Slang | Tạo Nội Dung | US-09 | Must Have |
| Viết Với Slang | Khám Phá Trong Kết Quả | US-10, US-11, US-12 | Must / Should |
| Viết Với Slang | Áp Dụng Vào Bài | US-13a, US-13b, US-14 | Should Have |
