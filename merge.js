// Uses the supplied product thumbnails on the portfolio overview.
const roaCardImage = document.querySelector('#overview-cards a[href="project.html?id=roa"] img');
if (roaCardImage) {
  roaCardImage.src = 'assets/roa-thumb-white-02.jpg';
  roaCardImage.alt = '로아 바이어스 가리개커튼 화이트 썸네일';
}
const snowCardImage = document.querySelector('#overview-cards a[href="project.html?id=snow"] img');
if (snowCardImage) {
  snowCardImage.src = 'assets/snow-thumb-3-3.jpg';
  snowCardImage.alt = '스노우퐁 커튼 공간 연출 썸네일';
}
const puffCardImage = document.querySelector('#overview-cards a[href="project.html?id=puff"] img');
if (puffCardImage) {
  puffCardImage.src = 'assets/puff-thumb-2-3.jpg';
  puffCardImage.alt = '퍼프 분리형 패딩 방한커튼 베이지 썸네일';
}
const pureCardImage = document.querySelector('#overview-cards a[href="project.html?id=pure"] img');
if (pureCardImage) {
  pureCardImage.src = 'assets/pure-thumb-blue_01.jpg';
  pureCardImage.alt = '퓨어클린 블루 차렵이불 썸네일';
}
const ruanelCardImage = document.querySelector('#overview-cards a[href="ruanel.html"] img');
if (ruanelCardImage) {
  ruanelCardImage.src = 'assets/ruanel-thumb-1-4.jpg';
  ruanelCardImage.alt = '루아넬 100% 암막커튼 썸네일';
}

const mochiCardImage = document.querySelector('#overview-cards a[href="project.html?id=mochi"] img');
if (mochiCardImage) {
  mochiCardImage.src = 'assets/mochi-thumb-01.jpg';
  mochiCardImage.alt = '아이스모찌 냉감 차렵이불 설원 연출 썸네일';
}
const dewCardImage = document.querySelector('#overview-cards a[href="project.html?id=dew"] img');
if (dewCardImage) {
  dewCardImage.src = 'assets/dew-thumb-white_01.jpg';
  dewCardImage.alt = '듀 알러지케어 화이트 침구 썸네일';
}
const bodreCardImage = document.querySelector('#overview-cards a[href="project.html?id=bodre"] img');
if (bodreCardImage) {
  bodreCardImage.src = 'assets/bodre-thumb-5-1.png';
  bodreCardImage.alt = '보드레 쿨그레이 침구 썸네일';
}
const bodeumCardImage = document.querySelector('#overview-cards a[href="project.html?id=bodeum"] img');
if (bodeumCardImage) {
  bodeumCardImage.src = 'assets/bodeum-thumb-2-2.jpg';
  bodeumCardImage.alt = '보듬 그린 담요 모델 사용 장면 썸네일';
}

const ruanelSection = document.getElementById('ruanel');
if (ruanelSection) {
  const rail = (files, label) => `<div class="ruanel-rail" aria-label="${label}">${files.map((file, i) =>
    `<img class="${i === 0 ? 'tall' : ''}" src="assets/${file}" alt="루아넬 상세페이지 ${file.replace(/[^0-9]/g, '').slice(-2)}">`
  ).join('')}</div>`;
  const front = ['ruanel_02.jpg','ruanel_03.gif','ruanel_04.jpg','ruanel_05.jpg','ruanel_06.jpg','ruanel_07.jpg'];
  const back = ['ruanel_08.gif','ruanel_09.jpg','ruanel_10.jpg','ruanel_11.jpg','ruanel_12.jpg','ruanel_13.jpg','ruanel_14.jpg','ruanel_15.jpg'];

  ruanelSection.querySelector('.hero-media').outerHTML = `
    <div class="ruanel-maincut" aria-label="루아넬 모바일 목업과 상세페이지 두 컷">
      <div class="ruanel-maincut-grid">
        <div class="ruanel-phone-wrap"><div class="ruanel-phone"><div class="ruanel-phone-screen">
          <img src="assets/ruanel_01.jpg" alt="루아넬 상세페이지 첫 화면을 넣은 모바일 목업">
        </div></div></div>
        ${rail(front, '상세페이지 전반부 이어붙인 컷')}
        ${rail(back, '상세페이지 후반부 이어붙인 컷')}
      </div>
    </div>
    <div class="ruanel-maincut-caption"><span><strong>Mobile mockup</strong> · Detail page flow</span><span>Ruanel / 100% blackout curtain</span></div>`;

  ruanelSection.querySelector('.gallery-top').remove();
  ruanelSection.querySelector('.gallery').remove();
  ruanelSection.querySelector('.more').remove();

  const ruanelFiles = DATA.find(project => project.id === 'ruanel').files;
  const detailImages = ruanelFiles.map((file, i) =>
    `<img src="assets/${file}" alt="루아넬 상세페이지 ${i + 1}" loading="lazy">`
  ).join('');
  const thumbnails = [
    ['ruanel-thumb-2-3.jpg', '베이지 커튼 소재 디테일'],
    ['ruanel-thumb-5-3.jpg', '어두운 실내의 암막커튼'],
    ['ruanel-thumb-1-4.jpg', '차콜 암막커튼과 창가 의자']
  ];
  ruanelSection.insertAdjacentHTML('beforeend', `
    <div class="ruanel-subhead"><div><span class="eyebrow">FULL DETAIL PAGE</span><h3>상세페이지 전체 보기</h3></div><p>원본 순서대로 이어집니다. GIF 장면은 그대로 재생됩니다.</p></div>
    <div class="ruanel-detail">${detailImages}</div>
    <div class="ruanel-subhead"><div><span class="eyebrow">THUMBNAIL DESIGN</span><h3>상품 썸네일</h3></div><p>1000 × 1000 px · 제공된 원본 이미지</p></div>
    <div class="ruanel-thumbnails">${thumbnails.map(([file, alt]) =>
      `<button type="button" data-image="${file}" aria-label="${alt} 크게 보기"><img src="assets/${file}" alt="${alt}" loading="lazy"></button>`
    ).join('')}</div>`);
  ruanelSection.querySelectorAll('.ruanel-thumbnails button').forEach(button => {
    button.addEventListener('click', () => openModal(button.dataset.image, button.querySelector('img').alt));
  });
}
