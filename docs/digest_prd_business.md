# PRD: Digesty — Business Analyst Deliverables

**Ngày cập nhật:** 06/04/2026
**Dành cho:** Ban Giám đốc, Product Manager, Business Analyst, Stakeholders

---

## 1. Future State Overview

### Tầm nhìn Trạng thái Tương lai (End-to-End)

Digesty tiến hoá từ một công cụ tóm tắt tài liệu đơn thuần thành **một hệ sinh thái sáng tạo tri thức tích hợp**, kết hợp giữa RAG (Retrieval-Augmented Generation), Studio Tools sáng tạo đa phương tiện, và **Vibe Slangsty** — từ điển cộng đồng Gen-Z đầu tiên trong lĩnh vực AI Writing.

| Chiều | Hiện tại (As-Is) | Tương lai (To-Be) |
|:---|:---|:---|
| **Đọc tài liệu** | Thủ công, tốn thời gian | AI tóm tắt tức thời, Q&A đa nguồn |
| **Viết nội dung** | Chung chung, không cá tính | AI gợi ý tông giọng, chèn Slang Gen-Z theo ngữ cảnh |
| **Từ điển** | Không tồn tại | Community-driven Slangsty Dictionary với Auto-highlight |
| **Trải nghiệm** | Tĩnh, đơn tuyến | Tương tác, đa luồng, cá nhân hoá |

**Điều thay đổi cốt lõi:**
- Người dùng không chỉ *đọc* mà còn *sáng tạo* từ tri thức AI đã xử lý.
- Ngôn ngữ Gen-Z được tích hợp như một lớp nâng cao giá trị độc đáo.
- Cộng đồng người dùng tự đóng góp, kiểm duyệt nội dung từ điển.

---

## 2. Future State Journey

### Hành trình Người dùng Tương lai (End-to-End)

```mermaid
journey
    title Hành trình Digesty — Future State
    section Khám phá (Awareness)
      Thấy Digesty qua landing page: 5: Guest
      Xem demo Auto-Highlight Slang: 4: Guest
    section Thử nghiệm (Engagement)
      Nạp URL/File tại Trang chủ: 5: Guest, System
      Đọc bản tóm tắt AI (Sneak Peek): 5: Guest
      Thử tính năng Vibe Slangsty: 4: Guest
    section Chuyển đổi (Conversion)
      Đăng ký tài khoản miễn phí: 5: User
      Vào Workspace với tài liệu sẵn có: 5: System
    section Sử dụng sâu (Retention)
      Chat đa nguồn Q&A: 5: User
      Dùng Studio Tools (MindMap/Quiz): 5: User
      Viết bài tại Trạm Viết + Slang: 5: User
      Đóng góp từ vào Slangsty Dictionary: 4: User
    section Nâng cấp (Monetization)
      Hết quota Free → Upgrade Premium: 4: User
      Dùng Advanced Studio Tools: 5: Premium
```

---

## 3. To Be Process Models

### 3.1 Luồng Nạp Tài Liệu & Hỏi Đáp AI (To-Be)

```mermaid
flowchart TD
    A([User nạp tài liệu]) --> B{Loại nguồn?}
    B -->|URL| C[Crawl & Extract Text]
    B -->|File PDF/DOCX| D[Parse tài liệu]
    B -->|Text dán trực tiếp| E[Nhận raw text]
    C & D & E --> F[Chunking & Vectorization]
    F --> G[(Vector DB)]
    G --> H([User đặt câu hỏi])
    H --> I[Semantic Search Top-K Chunks]
    I --> J[Ghép Context + Prompt]
    J --> K[LLM Streaming Response]
    K --> L[Render Markdown + Citations]
    L --> M([User đọc kết quả])
    M --> N{Muốn sáng tạo thêm?}
    N -->|Có| O[Studio Tools / Trạm Viết]
    N -->|Không| P([Kết thúc phiên])
```

### 3.2 Luồng Đóng Góp & Duyệt Từ Slangsty (To-Be)

```mermaid
flowchart TD
    A([User nhập từ mới]) --> B{Validate Rules}
    B -->|Fail: Ngôn ngữ lạ/Spam| C[Hiện lỗi → User sửa lại]
    B -->|Pass| D[Lưu trạng thái Pending Local]
    D --> E[User xài được ngay trong Trạm Viết]
    D --> F{AI Hate-Speech Filter}
    F -->|Cờ đỏ| G[Đẩy cho Admin Review]
    F -->|Sạch| H[Auto-Approve & Index công khai]
    G --> I{Admin quyết định}
    I -->|Từ chối| J[Xóa, thông báo User]
    I -->|Chấp thuận| H
    H --> K([Từ hiện lên Bảng Vàng cộng đồng])
```

---

## 4. Business Rules Catalogue

Bảng tập trung toàn bộ quy tắc vận hành kinh doanh của hệ sinh thái Digesty.

| ID | Nhóm | Tên Rule | Mô tả | Bắt buộc? | Hành vi vi phạm |
|:---|:---|:---|:---|:---:|:---|
| **BR-01** | Quota | Giới hạn nguồn Guest | Guest chỉ được nạp tối đa **1 nguồn** mỗi phiên | ✅ | Block & hiện modal "Sign Up" |
| **BR-02** | Quota | Giới hạn nguồn Free Member | Free nạp tối đa **5 nguồn** mỗi workspace | ✅ | Block & hiện gợi ý nâng cấp Premium |
| **BR-03** | Quota | Giới hạn nguồn Premium | Premium nạp tối đa **10 nguồn** mỗi workspace | ✅ | Block & hiện thông báo giới hạn |
| **BR-04** | Quota | Giới hạn kích thước file | File upload không quá **20MB** | ✅ | Reject client-side với thông báo rõ ràng |
| **BR-05** | Quota | Sneak Peek hàng ngày | Guest dùng Home Teaser tối đa **3 lần/ngày** | ✅ | Block, gợi ý đăng ký |
| **BR-06** | Slangsty | Ràng buộc Ngôn ngữ | Từ lóng chỉ được nhập bằng **Tiếng Việt** hoặc **Tiếng Anh** | ✅ | Alert + Reject submit |
| **BR-07** | Slangsty | Smooth Context Replace | AI không được thực hiện Find & Replace thô; phải **tái cấu trúc câu** xung quanh từ Slang | ✅ | N/A (rule for AI prompt engineering) |
| **BR-08** | Slangsty | Kiểm duyệt từ mới | Từ đóng góp phải qua **AI hate-speech filter** trước khi public | ✅ | Chuyển Admin review nếu cờ đỏ |
| **BR-09** | Slangsty | Trạng thái Pending | Từ người dùng đóng góp có hiệu lực Local ngay, nhưng cần duyệt để **Index công khai** | ✅ | Hiển thị badge "Đang chờ duyệt" |
| **BR-10** | Auth | Guest Studio Paywall | Guest không được truy cập bất kỳ **Studio Tool** nào | ✅ | Redirect đến Sign Up modal |
| **BR-11** | Auth | Bảo toàn trạng thái | Sau khi đăng ký, User tiếp tục **đúng nơi đang làm** (không mất dữ liệu phiên) | ✅ | Lưu session state trong localStorage |
| **BR-12** | Ingestion | URL bị chặn | URL yêu cầu đăng nhập (Medium, NYT) → từ chối rõ ràng | ✅ | Hiện error: "Access Denied" |
| **BR-13** | Studio | Tài liệu quá ngắn | Tài liệu < 100 từ không đủ điều kiện dùng Studio Tools | ✅ | Disable button + tooltip giải thích |
| **BR-14** | AI Output | Giới hạn thời gian AI | Generation > **30 giây** → hiện "Đang xử lý..." + nút Retry | ✅ | Không để màn hình trắng |
| **BR-15** | Lịch sử | Lưu lịch sử chat | Free lưu **7 ngày**, Premium lưu **vĩnh viễn**, Guest không lưu | ✅ | Purge tự động theo tier |

---

## 5. Trải nghiệm theo cấp độ (Tiered UX)

| Tính năng | Guest | Free Member | Premium Member |
|:--- |:--- |:--- |:--- |
| Số lượng nguồn | Tối đa 1 | Tối đa 5 | Tối đa 10 |
| Chat đa nguồn | Có | Có | Ưu tiên cao |
| Studio Tools cơ bản | Xem demo | Miễn phí | Không giới hạn |
| Studio Tools nâng cao | Khóa | Dùng bằng Sao | Miễn phí/Ưu tiên |
| Lưu lịch sử | Không | Có (7 ngày) | Có (Trọn đời) |
| Slangsty Dictionary | Đọc | Đọc + Đóng góp | Ưu tiên duyệt nhanh |

---

## 6. KPIs — Chỉ số thành công

- **Engagement Rate:** Thời gian ở lại trang trung bình ≥ 8 phút.
- **Completion Rate:** Tỷ lệ tạo thành công ít nhất 1 Studio Tool / session ≥ 40%.
- **Retention:** Tỷ lệ người dùng quay lại sử dụng Digesty trong 7 ngày ≥ 20%.
- **Slangsty Contribution Rate:** ≥ 10% Free Members đóng góp ít nhất 1 từ/tháng.

---

> [!NOTE]
> Tài liệu kỹ thuật chi tiết (Data Mapping, NFRs, API, Schema, Edge Cases) vui lòng tham khảo [digest_prd_technical.md](./digest_prd_technical.md).
