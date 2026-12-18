#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="012"
SKILL_SLUG="ent-branch-rep-location-setup"
REPO_URL="https://github.com/vbc-official/ent-branch-rep-location-setup.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin doanh nghiệp chủ quản" "Giấy chứng nhận ĐKDN công ty mẹ, thông tin trụ sở chính và ngành nghề hiện có."
  printf '  - %s: %s\n' "Mô hình đơn vị phụ thuộc" "Lựa chọn Chi nhánh (độc lập hoặc phụ thuộc), Văn phòng đại diện hay Địa điểm kinh doanh."
  printf '  - %s: %s\n' "Địa chỉ & Người đứng đầu" "Địa chỉ dự kiến của đơn vị phụ thuộc (không phải chung cư chỉ để ở) và CCCD của Người đứng đầu."
  printf '  - %s: %s\n' "Ngành nghề hoạt động" "Phạm vi hoạt động của Chi nhánh/Địa điểm kinh doanh (phải nằm trong ngành nghề của doanh nghiệp chủ quản)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bảng so sánh lựa chọn mô hình Chi nhánh / VPĐD / Địa điểm kinh doanh theo nhu cầu."
  printf '%s\n' "2. [ ] Bộ hồ sơ thành lập đơn vị phụ thuộc (Thông báo, Quyết định, Biên bản họp, Quyết định bổ nhiệm)."
  printf '%s\n' "3. [ ] Checklist thủ tục sau thành lập (treo biển hiệu, dấu, lệ phí môn bài, hóa đơn)."
  printf '%s\n' "4. [ ] Hướng dẫn phân biệt hạch toán phụ thuộc và hạch toán độc lập cho Chi nhánh."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
