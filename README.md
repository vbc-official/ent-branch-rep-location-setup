# Thành lập Chi nhánh, Văn phòng đại diện và Địa điểm kinh doanh

> **Nhóm chuyên môn:** Pháp lý Doanh nghiệp & Đăng ký Kinh doanh | **Kho độc lập:** `vbc-official/ent-branch-rep-location-setup` | **Giấy phép:** MIT

Hỗ trợ phân biệt chức năng pháp lý và nghĩa vụ thuế giữa Chi nhánh, Văn phòng đại diện và Địa điểm kinh doanh, đồng thời soạn thảo đầy đủ hồ sơ thành lập đơn vị phụ thuộc.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Thành lập Chi nhánh, Văn phòng đại diện và Địa điểm kinh doanh** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp mở rộng địa bàn hoạt động sang tỉnh/thành phố khác hoặc mở thêm cơ sở kinh doanh mới trong cùng tỉnh.
- Cần tư vấn nên chọn mô hình Chi nhánh (hạch toán độc lập/phụ thuộc), Văn phòng đại diện (xúc tiến, không kinh doanh) hay Địa điểm kinh doanh.
- Cần soạn hồ sơ đăng ký thành lập đơn vị phụ thuộc nộp Phòng Đăng ký kinh doanh.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ent-branch-rep-location-setup` để thực hiện: Thành lập Chi nhánh, Văn phòng đại diện và Địa điểm kinh doanh."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Thành lập Chi nhánh, Văn phòng đại diện và Địa điểm kinh doanh."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Thành lập Chi nhánh, Văn phòng đại diện và Địa điểm kinh doanh."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Doanh nghiệp số 59/2020/QH14 (Điều 44, Điều 45 về Chi nhánh, Văn phòng đại diện và Địa điểm kinh doanh).
- Nghị định hướng dẫn về đăng ký doanh nghiệp hiện hành.
- Nghị định 139/2016/NĐ-CP và Nghị định 22/2020/NĐ-CP (lệ phí môn bài đối với chi nhánh, VPĐD, địa điểm kinh doanh).

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông tin doanh nghiệp chủ quản** | Giấy chứng nhận ĐKDN công ty mẹ, thông tin trụ sở chính và ngành nghề hiện có. |
| **Mô hình đơn vị phụ thuộc** | Lựa chọn Chi nhánh (độc lập hoặc phụ thuộc), Văn phòng đại diện hay Địa điểm kinh doanh. |
| **Địa chỉ & Người đứng đầu** | Địa chỉ dự kiến của đơn vị phụ thuộc (không phải chung cư chỉ để ở) và CCCD của Người đứng đầu. |
| **Ngành nghề hoạt động** | Phạm vi hoạt động của Chi nhánh/Địa điểm kinh doanh (phải nằm trong ngành nghề của doanh nghiệp chủ quản). |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Thông tin doanh nghiệp chủ quản": "<Giấy chứng nhận ĐKDN công ty mẹ, thông tin trụ s>",
  "Mô hình đơn vị phụ thuộc": "<Lựa chọn Chi nhánh (độc lập hoặc phụ thuộc), Văn>",
  "Địa chỉ & Người đứng đầu": "<Địa chỉ dự kiến của đơn vị phụ thuộc (không phải>",
  "Ngành nghề hoạt động": "<Phạm vi hoạt động của Chi nhánh/Địa điểm kinh do>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Tư vấn lựa chọn mô hình đơn vị phụ thuộc tối ưu
  - So sánh quyền xuất hóa đơn, kê khai thuế riêng, tuyển dụng và phạm vi hoạt động giữa Chi nhánh, VPĐD và Địa điểm kinh doanh.
  - Xác định chế độ hạch toán (độc lập hay phụ thuộc) nếu chọn thành lập Chi nhánh.

### Bước 2: Kiểm tra điều kiện địa chỉ, tên gọi và người đứng đầu
  - Đặt tên đơn vị phụ thuộc đúng cấu trúc: Tên doanh nghiệp + cụm từ 'Chi nhánh' / 'Văn phòng đại diện' / 'Địa điểm kinh doanh' + tên phân biệt (nếu có).
  - Xác minh địa chỉ hợp lệ và tư cách pháp lý của Người đứng đầu đơn vị phụ thuộc.

### Bước 3: Soạn thảo bộ hồ sơ thành lập đơn vị phụ thuộc
  - Lập Thông báo lập Chi nhánh / Văn phòng đại diện / Địa điểm kinh doanh theo mẫu quy định.
  - Soạn Quyết định và Biên bản họp của Chủ sở hữu / HĐTV / HĐQT (đối với Chi nhánh, VPĐD) và quyết định bổ nhiệm người đứng đầu.

### Bước 4: Nộp hồ sơ tại Phòng Đăng ký kinh doanh nơi đặt đơn vị
  - Nộp hồ sơ trực tuyến qua Cổng thông tin quốc gia về đăng ký doanh nghiệp.
  - Nhận Giấy chứng nhận đăng ký hoạt động Chi nhánh/VPĐD hoặc Giấy chứng nhận đăng ký Địa điểm kinh doanh.

### Bước 5: Hoàn thiện thủ tục thuế, con dấu và treo biển hiệu
  - Khắc dấu riêng cho Chi nhánh/VPĐD (nếu có nhu cầu sử dụng), treo biển hiệu tại địa chỉ mới.
  - Kê khai lệ phí môn bài (1.000.000 VNĐ/năm nếu không thuộc diện được miễn năm đầu) và thông báo phát hành hóa đơn (nếu chi nhánh xuất hóa đơn riêng).

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Giới hạn ngành nghề: Chi nhánh và Địa điểm kinh doanh chỉ được đăng ký và thực hiện các ngành nghề nằm trong phạm vi ngành nghề của doanh nghiệp chủ quản.
- Giới hạn địa giới: Địa điểm kinh doanh có thể đặt khác tỉnh/thành phố với trụ sở chính (theo quy định hiện hành tại Nghị định đăng ký doanh nghiệp).
- Chức năng Văn phòng đại diện: Tuyệt đối không được thực hiện chức năng kinh doanh sinh lời trực tiếp và không được xuất hóa đơn.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Thành lập Văn phòng đại diện nhưng lại ký hợp đồng mua bán trực tiếp và thu tiền khách hàng, dẫn đến vi phạm pháp luật về chức năng VPĐD.
- [!] Quên nộp tờ khai lệ phí môn bài cho Chi nhánh/Địa điểm kinh doanh mới thành lập khác tỉnh hoặc ngoài thời gian miễn lệ phí.
- [!] Đăng ký cho Chi nhánh những ngành nghề mà công ty mẹ chưa đăng ký.

### Checklist đầu ra bắt buộc
- [ ] Bảng so sánh lựa chọn mô hình Chi nhánh / VPĐD / Địa điểm kinh doanh theo nhu cầu.
- [ ] Bộ hồ sơ thành lập đơn vị phụ thuộc (Thông báo, Quyết định, Biên bản họp, Quyết định bổ nhiệm).
- [ ] Checklist thủ tục sau thành lập (treo biển hiệu, dấu, lệ phí môn bài, hóa đơn).
- [ ] Hướng dẫn phân biệt hạch toán phụ thuộc và hạch toán độc lập cho Chi nhánh.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ent-branch-rep-location-setup.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ent-branch-rep-location-setup` (Windows) hoặc `~/.gemini/config/plugins/ent-branch-rep-location-setup` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ent-branch-rep-location-setup/` vào `.agents/skills/ent-branch-rep-location-setup` hoặc `.claude/skills/ent-branch-rep-location-setup`.

### Cấu trúc tệp trong Repository
```text
ent-branch-rep-location-setup/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ent-branch-rep-location-setup/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
