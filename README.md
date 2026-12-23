# Research on MFIM Ferroelectric Memristor

**MFIM 강유전체 멤리스터 연구**의 일정과 진행 현황을 관리하는 SDSL 공개 대시보드입니다.

- 연구 기간은 **2026년 12월 1일 ~ 2027년 8월 31일**입니다.
- 연구실은 [Semiconductor Device and System Laboratory (SDSL)](https://sdsl.cau.ac.kr/)입니다.

[대시보드](https://sdsl-public.github.io/mfim-ferroelectric-memristor/) · [업무 목록](https://github.com/sdsl-public/mfim-ferroelectric-memristor/issues) · [업무 등록](https://github.com/sdsl-public/mfim-ferroelectric-memristor/issues/new?template=task.yml) · [주간 보고서 작성](https://sdsl-public.github.io/mfim-ferroelectric-memristor/weekly_report_template.html)

## 업무 관리

[프로젝트 업무 양식](https://github.com/sdsl-public/mfim-ferroelectric-memristor/issues/new?template=task.yml)에서 연구 단계와 진행 상태를 선택하고 일정을 입력합니다. 공개 가능한 내용을 확인한 뒤 `dashboard` 라벨을 추가하면 GitHub Actions가 타임라인과 업무 목록, 칸반 보드를 갱신합니다. 일정을 정하지 않은 업무는 날짜를 비워 둘 수 있습니다.

프로젝트 정보와 참여 연구원, 주요 링크는 [설정 파일](site/config.js)에서 관리합니다. 연구 단계명을 수정할 때는 [업무 양식](.github/ISSUE_TEMPLATE/task.yml)에도 같은 이름을 사용합니다.

## 상단 Google Drive 버튼 설정 (Repository Variables)

상단 **Google Drive** 버튼의 주소는 GitHub 저장소 설정 화면에서 관리합니다.
파일을 편집하거나 다시 업로드할 필요가 없습니다.

1. 해당 프로젝트 저장소의 **Settings → Secrets and variables → Actions → Variables** 탭으로 이동합니다.
2. **New repository variable**을 눌러 Name에 `GOOGLE_DRIVE_URL`을 입력합니다.
3. Value에 프로젝트 Google Drive 폴더의 HTTPS 주소를 입력하고 **Add variable**을 누릅니다.
4. 이후 주소 변경은 같은 Variables 탭에서 `GOOGLE_DRIVE_URL`의 편집 버튼을 이용합니다.
5. 바로 반영하려면 **Actions → Publish public dashboard → Run workflow → Run workflow (main)**을 실행합니다.

예시 값: `https://drive.google.com/drive/folders/YOUR_FOLDER_ID`

- 등록한 변수는 배포 시 `site/config.js`의 기존 `googleDriveUrl`보다 우선합니다.
- 변수가 없거나 비어 있으면 기존 `googleDriveUrl`을 유지합니다. 변수에 `OFF`를 입력하면 버튼을 숨깁니다.
- HTTPS `drive.google.com` 주소만 허용하며 잘못된 값은 배포를 중단합니다. 기존 공개 페이지는 유지됩니다.
- 변수 변경만으로는 자동 실행되지 않습니다. 수동 실행, 다른 정상 배포 이벤트 또는 기존 6시간 주기의 자동 배포 시 적용됩니다.
- 변수는 배포 파일에만 반영되며 원본 설정 파일을 수정하지 않습니다. 설정 파일의 콘텐츠 해시를 이용해 브라우저 캐시를 구분합니다.

**주의:** 변수에 입력한 URL은 공개 페이지의 설정 파일에 포함되므로 누구나 볼 수 있습니다.
Google Drive의 실제 문서 열람 권한은 Drive 자체 공유 설정을 따릅니다. 비밀번호, 토큰, 비공개 링크를 입력하지 마세요.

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
