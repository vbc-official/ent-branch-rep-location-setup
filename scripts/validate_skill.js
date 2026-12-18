#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "012",
  "slug": "ent-branch-rep-location-setup",
  "title": "Thành lập Chi nhánh, Văn phòng đại diện và Địa điểm kinh doanh",
  "description": "Hỗ trợ phân biệt chức năng pháp lý và nghĩa vụ thuế giữa Chi nhánh, Văn phòng đại diện và Địa điểm kinh doanh, đồng thời soạn thảo đầy đủ hồ sơ thành lập đơn vị phụ thuộc.",
  "category": "Pháp lý Doanh nghiệp & Đăng ký Kinh doanh",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Thông tin doanh nghiệp chủ quản",
      "detail": "Giấy chứng nhận ĐKDN công ty mẹ, thông tin trụ sở chính và ngành nghề hiện có."
    },
    {
      "field": "Mô hình đơn vị phụ thuộc",
      "detail": "Lựa chọn Chi nhánh (độc lập hoặc phụ thuộc), Văn phòng đại diện hay Địa điểm kinh doanh."
    },
    {
      "field": "Địa chỉ & Người đứng đầu",
      "detail": "Địa chỉ dự kiến của đơn vị phụ thuộc (không phải chung cư chỉ để ở) và CCCD của Người đứng đầu."
    },
    {
      "field": "Ngành nghề hoạt động",
      "detail": "Phạm vi hoạt động của Chi nhánh/Địa điểm kinh doanh (phải nằm trong ngành nghề của doanh nghiệp chủ quản)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Tư vấn lựa chọn mô hình đơn vị phụ thuộc tối ưu",
      "actions": [
        "So sánh quyền xuất hóa đơn, kê khai thuế riêng, tuyển dụng và phạm vi hoạt động giữa Chi nhánh, VPĐD và Địa điểm kinh doanh.",
        "Xác định chế độ hạch toán (độc lập hay phụ thuộc) nếu chọn thành lập Chi nhánh."
      ]
    },
    {
      "stepTitle": "Kiểm tra điều kiện địa chỉ, tên gọi và người đứng đầu",
      "actions": [
        "Đặt tên đơn vị phụ thuộc đúng cấu trúc: Tên doanh nghiệp + cụm từ 'Chi nhánh' / 'Văn phòng đại diện' / 'Địa điểm kinh doanh' + tên phân biệt (nếu có).",
        "Xác minh địa chỉ hợp lệ và tư cách pháp lý của Người đứng đầu đơn vị phụ thuộc."
      ]
    },
    {
      "stepTitle": "Soạn thảo bộ hồ sơ thành lập đơn vị phụ thuộc",
      "actions": [
        "Lập Thông báo lập Chi nhánh / Văn phòng đại diện / Địa điểm kinh doanh theo mẫu quy định.",
        "Soạn Quyết định và Biên bản họp của Chủ sở hữu / HĐTV / HĐQT (đối với Chi nhánh, VPĐD) và quyết định bổ nhiệm người đứng đầu."
      ]
    },
    {
      "stepTitle": "Nộp hồ sơ tại Phòng Đăng ký kinh doanh nơi đặt đơn vị",
      "actions": [
        "Nộp hồ sơ trực tuyến qua Cổng thông tin quốc gia về đăng ký doanh nghiệp.",
        "Nhận Giấy chứng nhận đăng ký hoạt động Chi nhánh/VPĐD hoặc Giấy chứng nhận đăng ký Địa điểm kinh doanh."
      ]
    },
    {
      "stepTitle": "Hoàn thiện thủ tục thuế, con dấu và treo biển hiệu",
      "actions": [
        "Khắc dấu riêng cho Chi nhánh/VPĐD (nếu có nhu cầu sử dụng), treo biển hiệu tại địa chỉ mới.",
        "Kê khai lệ phí môn bài (1.000.000 VNĐ/năm nếu không thuộc diện được miễn năm đầu) và thông báo phát hành hóa đơn (nếu chi nhánh xuất hóa đơn riêng)."
      ]
    }
  ],
  "rules": [
    "Giới hạn ngành nghề: Chi nhánh và Địa điểm kinh doanh chỉ được đăng ký và thực hiện các ngành nghề nằm trong phạm vi ngành nghề của doanh nghiệp chủ quản.",
    "Giới hạn địa giới: Địa điểm kinh doanh có thể đặt khác tỉnh/thành phố với trụ sở chính (theo quy định hiện hành tại Nghị định đăng ký doanh nghiệp).",
    "Chức năng Văn phòng đại diện: Tuyệt đối không được thực hiện chức năng kinh doanh sinh lời trực tiếp và không được xuất hóa đơn."
  ],
  "pitfalls": [
    "Thành lập Văn phòng đại diện nhưng lại ký hợp đồng mua bán trực tiếp và thu tiền khách hàng, dẫn đến vi phạm pháp luật về chức năng VPĐD.",
    "Quên nộp tờ khai lệ phí môn bài cho Chi nhánh/Địa điểm kinh doanh mới thành lập khác tỉnh hoặc ngoài thời gian miễn lệ phí.",
    "Đăng ký cho Chi nhánh những ngành nghề mà công ty mẹ chưa đăng ký."
  ],
  "checklist": [
    "Bảng so sánh lựa chọn mô hình Chi nhánh / VPĐD / Địa điểm kinh doanh theo nhu cầu.",
    "Bộ hồ sơ thành lập đơn vị phụ thuộc (Thông báo, Quyết định, Biên bản họp, Quyết định bổ nhiệm).",
    "Checklist thủ tục sau thành lập (treo biển hiệu, dấu, lệ phí môn bài, hóa đơn).",
    "Hướng dẫn phân biệt hạch toán phụ thuộc và hạch toán độc lập cho Chi nhánh."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
