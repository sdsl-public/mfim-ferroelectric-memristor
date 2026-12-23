/* One-file project settings. Edit labels and dates; never put secrets here. */
(() => {
  'use strict';
  // Repositories created from this kit self-identify on GitHub Pages.
  // Set the fallback for local previews or custom-domain deployments.
  const host=window.location?.hostname || '';
  const slug=window.location?.pathname?.split('/').filter(Boolean)[0] || '';
  const owner=host.endsWith('.github.io') ? host.slice(0,-'.github.io'.length) : '';
  window.DASHBOARD_CONFIG=Object.freeze({
    repository: owner && slug ? `${owner}/${slug}` : 'sdsl-public/mfim-ferroelectric-memristor',
    title: 'Research on MFIM Ferroelectric Memristor',
    titlePrimary: 'Research on MFIM',
    titleAccent: 'Ferroelectric Memristor',
    subtitle: 'MFIM 강유전체 멤리스터 연구 일정과 진행 현황',
    kicker: 'SDSL · DEVICE RESEARCH',
    organization: 'Semiconductor Device and System Laboratory',
    organizationShort: 'SDSL',
    footerProjectEnglish: 'Research on MFIM Ferroelectric Memristor',
    copyrightOrganization: 'Semiconductor Device and System Laboratory',
    copyrightYear: '2026–2027',
    timezone: 'Asia/Seoul',
    // Fallback Drive URL; Actions Repository Variable GOOGLE_DRIVE_URL takes priority.
    // Set variable OFF to hide the button. Without a variable, use this public fallback (null hides it).
    googleDriveUrl: 'https://drive.google.com/',
    // Add public participants as {name: 'Name', role: 'Role'}.
    projectTeam: [],
    // Public website links shown below the three status/update panels.
    // Edit/add/remove entries using {name, url, description (optional)}.
    projectLinks: [
      {name: 'Project Repository', url: 'https://github.com/sdsl-public/mfim-ferroelectric-memristor', description: '연구 자료 및 대시보드 소스 코드'},
      {name: 'Project Issues', url: 'https://github.com/sdsl-public/mfim-ferroelectric-memristor/issues', description: '연구 업무 및 마일스톤 관리'},
      {name: 'Research Laboratory', url: 'https://sdsl.cau.ac.kr/', description: 'Semiconductor Device and System Laboratory'},
    ],
    projectStart: '2026-12-01',
    projectEnd: '2027-08-31',
    targetDate: null,
    projectUrl: null,
    phases: [
      {id:'01',title:'기획·목표 설정',en:'Planning & goals',deliverable:'목표·기획 문서',color:'#c8e9a3',color2:'#86c3a1'},
      {id:'02',title:'자료조사·요구사항',en:'Research & requirements',deliverable:'자료조사·요구사항',color:'#a9ddae',color2:'#70bfb5'},
      {id:'03',title:'개발·실험 설계',en:'Development & design',deliverable:'설계·실험 계획',color:'#84d2ba',color2:'#669cac'},
      {id:'04',title:'구현·검증',en:'Implementation & validation',deliverable:'검증 결과',color:'#89c7bb',color2:'#7e9bb0'},
      {id:'05',title:'평가·분석',en:'Evaluation & analysis',deliverable:'평가·분석 자료',color:'#a4c0b6',color2:'#8399ae'},
      {id:'06',title:'성과·마무리',en:'Outcomes & reporting',deliverable:'최종 결과 보고서',color:'#b8ccb1',color2:'#91abb4'},
      {id:'00',title:'미분류',en:'Uncategorized',color:'#a8b1b8',color2:'#697986'}
    ]
  });
})();
