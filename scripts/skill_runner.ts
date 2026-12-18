import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
