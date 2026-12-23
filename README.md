# Research on MFIM Ferroelectric Memristor

**MFIM 강유전체 멤리스터 연구**의 일정과 진행 현황을 관리하는 SDSL 공개 대시보드입니다.

- 연구 기간은 **2026년 12월 1일 ~ 2027년 8월 31일**입니다.
- 연구실은 [Semiconductor Device and System Laboratory (SDSL)](https://sdsl.cau.ac.kr/)입니다.

[대시보드](https://sdsl-public.github.io/mfim-ferroelectric-memristor/) · [업무 목록](https://github.com/sdsl-public/mfim-ferroelectric-memristor/issues) · [업무 등록](https://github.com/sdsl-public/mfim-ferroelectric-memristor/issues/new?template=task.yml) · [주간 보고서 작성](https://sdsl-public.github.io/mfim-ferroelectric-memristor/weekly_report_template.html)

## 업무 관리

[프로젝트 업무 양식](https://github.com/sdsl-public/mfim-ferroelectric-memristor/issues/new?template=task.yml)에서 연구 단계와 진행 상태를 선택하고 일정을 입력합니다. 공개 가능한 내용을 확인한 뒤 `dashboard` 라벨을 추가하면 GitHub Actions가 타임라인과 업무 목록, 칸반 보드를 갱신합니다. 일정을 정하지 않은 업무는 날짜를 비워 둘 수 있습니다.

프로젝트 정보와 참여 연구원, 주요 링크는 [설정 파일](site/config.js)에서 관리합니다. 연구 단계명을 수정할 때는 [업무 양식](.github/ISSUE_TEMPLATE/task.yml)에도 같은 이름을 사용합니다.

## 상단 Google Drive 버튼 설정

상단 GitHub 버튼 바로 오른쪽의 **Google Drive** 버튼은 같은 디자인으로 표시됩니다.
[`site/config.js`](site/config.js)의 `googleDriveUrl` 한 줄만 변경하면 됩니다.

```javascript
googleDriveUrl: 'https://drive.google.com/',
```

기본값은 Google Drive 홈입니다. 프로젝트 공유 폴더를 사용하려면 해당 폴더의 링크로 바꾸세요
(예: `https://drive.google.com/drive/folders/YOUR_FOLDER_ID`).
`null` 또는 빈 문자열이면 버튼을 숨깁니다. 유효한 HTTPS Google Drive 주소만 연결합니다.
커밋 후 자동 배포되며 새 탭에서 열립니다.

**주의:** 이 주소는 공개 대시보드 소스에서 누구나 볼 수 있습니다.
Drive 문서의 열람 권한은 Google Drive 자체 공유 설정을 따르며, 이 버튼은 권한을 변경하거나 문서를 가져오지 않습니다.

## 주간 보고서

대시보드의 **리포트 생성**에서 보고서를 작성해 HTML로 저장하고 `reports/weekly/YYYY-MM/`에 업로드합니다. 배포 후 최근 보고서 8건을 대시보드에서 읽기 전용으로 열 수 있습니다. [보고서 관리 방법](reports/weekly/README.md)을 참고하세요.

## 공개 범위

이 저장소의 파일과 이슈는 누구나 볼 수 있습니다. `dashboard` 라벨은 대시보드 표시 여부만 결정합니다. 미공개 측정 데이터, 개인정보, 비밀번호 등은 등록하지 마세요.

## 개발 및 검증

[Research Project Dashboard Template](https://github.com/sdsl-public/research-project-dashboard-template)을 기반으로 합니다. Python 3.11 이상과 Node.js 20 이상에서 다음 명령으로 테스트하고 미리 볼 수 있습니다.

```bash
python3 -m unittest discover -s tests -v
node --check site/app.js
node tests/test_report_refresh.js
node tests/test_summary_layout.js
GITHUB_REPOSITORY=sdsl-public/mfim-ferroelectric-memristor python3 scripts/build.py
python3 -m http.server --directory _site 8000
```
