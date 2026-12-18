#!/usr/bin/env python3
"""Python runner and input validator for ent-branch-rep-location-setup."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
