const numbered = (prefix, count, gifNumbers = []) => Array.from({length: count}, (_, i) => {
  const n = i + 1;
  return `${prefix}_${String(n).padStart(2, '0')}.${gifNumbers.includes(n) ? 'gif' : 'jpg'}`;
});

const projects = {
  roa: {
    title: 'Roa Bias', ko: '로아 바이어스 린넨 봉집형 가리개 커튼',
    caption: 'Roa Bias / linen curtain',
    files: numbered('roa', 7, [1, 2]),
    summary: [
      ['01 / CONCEPT', '여백과 바이어스 라인', '은은한 린넨 소재와 선명한 바이어스 마감을 담백한 공간 연출로 보여줍니다.'],
      ['02 / DETAIL PAGE', '색상별 공간 연출', '첫 장면부터 제품 특성, 색상별 연출과 상세 정보까지 이어지는 작업물입니다.'],
      ['03 / THUMBNAIL', '대표 이미지 6컷', '화이트, 옐로우, 핑크 색상의 실제 상품 썸네일을 함께 소개합니다.']
    ],
    thumbs: [
      ['roa-thumb-white-02.jpg', '화이트 커튼 공간 연출'],
      ['roa-thumb-white-05.jpg', '화이트 커튼 침실 연출'],
      ['roa-thumb-yellow-02.jpg', '옐로우 커튼 공간 연출'],
      ['roa-thumb-yellow-03.jpg', '옐로우 커튼 펼친 모습'],
      ['roa-thumb-pink-02.jpg', '핑크 커튼 공간 연출'],
      ['roa-thumb-pink-03.jpg', '핑크 커튼 펼친 모습']
    ],
    thumbNote: '1000 × 1000 px · 제공된 원본 이미지'
  },
  snow: {
    title: 'Snow Pong', ko: '스노우퐁 린넨 봉집형 커튼',
    caption: 'Snow Pong / linen curtain',
    files: numbered('snow', 25, [3]),
    summary: [
      ['01 / CONCEPT', '공간에 스며드는 색', '자연광과 컬러 포인트를 활용해 제품이 놓이는 일상의 장면을 보여줍니다.'],
      ['02 / DETAIL PAGE', '연출에서 정보까지', '컬러별 분위기에서 설치 방법과 규격 정보까지 자연스럽게 이어지는 구성입니다.'],
      ['03 / THUMBNAIL', '대표 이미지 3컷', '커튼을 설치한 공간과 원단의 디테일을 담은 상품 썸네일을 함께 소개합니다.']
    ],
    thumbs: [
      ['snow-thumb-3-3.jpg', '스노우퐁 커튼 공간 연출'],
      ['snow-thumb-2-3.jpg', '스노우퐁 커튼 설치 모습'],
      ['snow-thumb-2-5.jpg', '스노우퐁 원단 디테일']
    ],
    thumbNote: '1200 × 1200 px · 제공된 원본 이미지'
  },
  puff: {
    title: 'Puff Padding', ko: '퍼프 분리형 패딩 방한커튼',
    caption: 'Puff Padding / winter curtain',
    files: numbered('puff', 11),
    summary: [
      ['01 / CONCEPT', '포근함을 보여주는 장면', '패딩 소재가 만드는 따뜻한 공간의 분위기에서 이야기를 시작합니다.'],
      ['02 / DETAIL PAGE', '기능을 읽기 쉽게', '방한과 방풍 특성을 이미지, 소재 클로즈업과 정보 디자인으로 설명합니다.'],
      ['03 / THUMBNAIL', '대표 이미지 6컷', '세 가지 색상의 연출 컷과 설치 모습을 상품 썸네일로 함께 소개합니다.']
    ],
    thumbs: [
      ['puff-thumb-1-3.jpg', '화이트 패딩 커튼 소재 연출'],
      ['puff-thumb-2-3.jpg', '베이지 패딩 커튼 공간 연출'],
      ['puff-thumb-3-3.jpg', '그레이 패딩 커튼 공간 연출'],
      ['puff-thumb-1-1.jpg', '화이트 패딩 커튼 설치 모습'],
      ['puff-thumb-2-1.jpg', '베이지 패딩 커튼 설치 모습'],
      ['puff-thumb-3-1.jpg', '그레이 패딩 커튼 설치 모습']
    ],
    thumbNote: '1000 × 1000 px · 제공된 원본 이미지'
  },
  nova: {
    title: 'Nova Screen Curtain', ko: '노바 가리개 커튼 15종',
    caption: 'Nova / 15 graphic curtain designs',
    files: numbered('nova', 19),
    summary: [
      ['01 / GRAPHIC DESIGN', '15종의 커튼 그래픽 디자인', '쉬폰과 캔버스 가리개 커튼에 적용할 패턴 그래픽을 모두 직접 디자인했습니다. 꽃, 식물, 과일, 키친, 키즈 모티프를 각 공간에 어울리는 시리즈로 구성했습니다.'],
      ['02 / DETAIL PAGE', '기획 참여부터 페이지 제작까지', '상세페이지 기획에 참여하고, 패턴별 연출 이미지와 설치 형태를 이어 보여주는 상세페이지를 제작했습니다.'],
      ['03 / AI STYLING', '패턴에 맞춘 인테리어 배경', 'AI를 활용해 각 그래픽의 분위기에 어울리는 실내 배경으로 연출 이미지를 편집했습니다.']
    ],
    thumbs: [
      ['nova-thumb-sun-giraffe.jpg', '햇님과기린 쉬폰 커튼 상품 썸네일'],
      ['nova-thumb-recipe.jpg', '더레시피 쉬폰 커튼 상품 썸네일'],
      ['nova-thumb-apple.jpg', '애플바스켓 쉬폰 커튼 상품 썸네일'],
      ['nova-thumb-coffee.jpg', '커피타임 쉬폰 커튼 상품 썸네일'],
      ['nova-thumb-canvas-daisy.jpg', '데이지가든 캔버스 커튼 상품 썸네일'],
      ['nova-thumb-canvas-coffee.jpg', '커피타임 캔버스 커튼 상품 썸네일'],
      ['nova-thumb-canvas-tulip.jpg', '튤립가든 캔버스 커튼 상품 썸네일'],
      ['nova-thumb-canvas-recipe.jpg', '더레시피 캔버스 커튼 상품 썸네일']
    ],
    thumbNote: '1000 × 1000 px · 쉬폰 4컷 / 캔버스 4컷 · 제공된 원본 이미지'
  },  pure: {
    title: 'Pure Clean', ko: '퓨어클린 알러지케어 사계절 차렵이불',
    caption: 'Pure Clean / bedding',
    files: [...numbered('pure', 6), 'pure_06(1).jpg', ...numbered('pure', 19, [10, 12, 15, 16]).slice(6)],
    summary: [
      ['01 / CONCEPT', '편안한 침실의 질감', '포근한 침구와 정돈된 침실 장면으로 제품의 촉감을 시각화했습니다.'],
      ['02 / DETAIL PAGE', '이미지와 정보의 균형', '색상별 연출, 원단 구조, 관리 정보를 하나의 흐름으로 담았습니다.'],
      ['03 / THUMBNAIL', '대표 이미지 5컷', '블루 색상 침구의 전체 연출과 구성품을 담은 상품 썸네일을 함께 소개합니다.']
    ],
    thumbs: [
      ['pure-thumb-blue_01.jpg', '퓨어클린 블루 차렵이불 전체 연출'],
      ['pure-thumb-blue_02.jpg', '퓨어클린 블루 차렵이불 측면 연출'],
      ['pure-thumb-blue_03.jpg', '퓨어클린 블루 패드 연출'],
      ['pure-thumb-blue_04.jpg', '퓨어클린 블루 매트리스 커버 연출'],
      ['pure-thumb-blue_05.jpg', '퓨어클린 블루 베개 디테일']
    ],
    thumbNote: '1000 × 1000 px · 제공된 원본 이미지'
  },
  mochi: {
    title: 'Ice Mochi', ko: '아이스모찌 냉감 차렵이불',
    caption: 'Ice Mochi / cooling bedding',
    files: [1,2,3,4,6,7,9,11,12,13,14,15,16,17,18,19,21,22,23,24,25,26,27,28,29].map(n => `mochi_${String(n).padStart(2, '0')}.${[7,9,12].includes(n) ? 'gif' : 'jpg'}`),
    summary: [
      ['01 / CONCEPT', '시원함을 보여주는 첫 장면', '설원 이미지와 블루 톤으로 냉감 침구의 인상을 분명하게 전달합니다.'],
      ['02 / DETAIL PAGE', '수치와 촉감을 잇는 흐름', '냉감 수치, 통기성 테스트, 소재와 사용 장면을 원본 순서대로 이어 보여줍니다.'],
      ['03 / THUMBNAIL', '대표 이미지 1컷', '아이스모찌 이불을 설원 공간에 연출한 원본 상품 썸네일입니다.']
    ],
    thumbs: [['mochi-thumb-01.jpg', '아이스모찌 냉감 차렵이불 설원 연출']],
    thumbNote: '1000 × 1000 px · 제공된 원본 이미지'
  },
  dew: {
    title: 'Dew Allergy Care', ko: '듀 알러지케어 사계절 침구',
    caption: 'Dew Allergy Care / AI-assisted renewal',
    files: numbered('dew', 15),
    summary: [
      ['01 / CONCEPT', '퓨어클린 상세페이지 리뉴얼', '기존 퓨어클린 작업을 바탕으로 AI를 활용해 이미지 장면을 새롭게 구성했습니다.'],
      ['02 / DETAIL PAGE', '색상부터 구성품까지', '다섯 가지 색상 연출과 원단, 이불·패드·매트리스커버·베개커버 정보를 한 흐름으로 보여줍니다.'],
      ['03 / THUMBNAIL', '화이트 이미지 5컷', '리뉴얼된 화이트 침구의 전체 연출과 구성품을 원본 썸네일로 소개합니다.']
    ],
    thumbs: [1,2,3,4,5].map(n => [`dew-thumb-white_${String(n).padStart(2, '0')}.jpg`, `듀 알러지케어 화이트 썸네일 ${n}`]),
    thumbNote: '1000 × 1000 px · 제공된 원본 이미지'
  },
  bodre: {
    title: 'Bodre', ko: '보드레 60수 순면 워싱 사계절 침구',
    caption: 'Bodre / cotton bedding',
    files: [1,2,3,4,5,6,7,8,9,10,11,12,13].map(n => `bodre_${String(n).padStart(2, '0')}.${n === 8 ? 'png' : 'jpg'}`),
    summary: [
      ['01 / CONCEPT', '여섯 가지 편안함', '순면의 촉감과 침구 관리 특징을 차분한 이미지와 정보 카드로 전달합니다.'],
      ['02 / DETAIL PAGE', '침구 구성별 디테일', '이불부터 패드, 매트리스커버, 베개커버까지 특징과 색상별 연출을 원본 순서로 보여줍니다.'],
      ['03 / THUMBNAIL', '쿨그레이 이미지 5컷', '침실 전체 연출과 패드, 매트리스커버, 베개커버를 담은 상품 썸네일입니다.']
    ],
    thumbs: [1,2,3,4,5].map(n => [`bodre-thumb-5-${n}.png`, `보드레 쿨그레이 썸네일 ${n}`]),
    thumbNote: '1000 × 1000 px · 제공된 원본 이미지'
  },
  bodeum: {
    title: 'Bodeum', ko: '보듬 엠보 극세사 담요',
    caption: 'Bodeum / AI-assisted lifestyle images',
    files: numbered('bodeum', 11),
    summary: [
      ['01 / CONCEPT', '머무는 자리에 펼치는 포근함', 'AI를 활용한 모델컷과 제품 연출컷으로 담요의 사용 장면을 구성했습니다.'],
      ['02 / DETAIL PAGE', '촉감과 활용 장면', '엠보 극세사의 표면, 스냅 단추, 휴대와 세탁 정보, 다섯 가지 컬러를 차례로 보여줍니다.'],
      ['03 / THUMBNAIL', '모델·제품 이미지 5컷', '첨부된 모델 사용 장면과 소재 디테일, 소파 연출을 원본 썸네일로 소개합니다.']
    ],
    thumbs: [
      ['bodeum-thumb-3-2.jpg', '보듬 블루 담요 아이 사용 장면'],
      ['bodeum-thumb-2-2.jpg', '보듬 그린 담요 모델 사용 장면'],
      ['bodeum-thumb-1-3.jpg', '보듬 핑크 담요 엠보 극세사 디테일'],
      ['bodeum-thumb-1-1.jpg', '보듬 핑크 담요 소파 연출'],
      ['bodeum-thumb-1-2.jpg', '보듬 핑크 담요 스냅 단추 디테일']
    ],
    thumbNote: '1000 × 1000 px · 제공된 원본 이미지'
  }
};

const selected = new URLSearchParams(location.search).get('id');
const project = projects[selected];
if (!project) {
  document.querySelector('main').innerHTML = '<div class="shell" style="padding:100px 0"><h1>프로젝트를 찾을 수 없습니다.</h1><p><a href="index.html#work">프로젝트 목록으로 돌아가기</a></p></div>';
} else {
  document.body.classList.add(`project-${selected}`);
  document.title = `${project.title} — 상세페이지 포트폴리오`;
  const asset = filename => `assets/${encodeURIComponent(filename)}`;
  const image = (filename, alt, className = '') => {
    const element = document.createElement('img');
    element.src = asset(filename);
    element.alt = alt;
    if (className) element.className = className;
    element.loading = 'lazy';
    return element;
  };

  const title = document.getElementById('project-title');
  title.append(document.createTextNode(project.title));
  const korean = document.createElement('span');
  korean.className = 'korean';
  korean.textContent = project.ko;
  title.append(korean);
  document.getElementById('stage').setAttribute('aria-label', `${project.ko} 포트폴리오 메인컷`);
  document.getElementById('stage-product').textContent = project.caption;
  const phone = document.getElementById('phone-image');
  phone.src = asset(project.files[0]);
  phone.alt = `${project.ko} 상세페이지 첫 장면`;
  const nextPhoneImage = image(project.files[1], `${project.ko} 상세페이지 다음 장면`);
  nextPhoneImage.loading = 'eager';
  phone.after(nextPhoneImage);

  const rest = project.files.slice(1);
  const groupSize = Math.ceil(rest.length / 3);
  [rest.slice(0, groupSize), rest.slice(groupSize, groupSize * 2), rest.slice(groupSize * 2)].forEach((files, railIndex) => {
    const rail = document.getElementById(['rail-front', 'rail-middle', 'rail-back'][railIndex]);
    files.forEach((filename, i) => rail.append(image(filename, `${project.ko} 상세페이지 미리보기 ${filename}`, filename.endsWith('.gif') ? 'wide' : i === 0 ? 'tall' : '')));
  });

  const summary = document.getElementById('overview');
  project.summary.forEach(([number, heading, body]) => {
    const article = document.createElement('article');
    const label = document.createElement('span'); label.className = 'num'; label.textContent = number;
    const h2 = document.createElement('h2'); h2.textContent = heading;
    const p = document.createElement('p'); p.textContent = body;
    article.append(label, h2, p);
    summary.append(article);
  });

  const full = document.getElementById('full-page');
  project.files.forEach((filename, i) => {
    full.append(image(filename, `${project.ko} 상세페이지 ${i + 1}`));
  });

  if (project.thumbs.length) {
    document.getElementById('thumbnails').hidden = false;
    document.getElementById('thumbnail-nav').hidden = false;
    document.getElementById('intro-label').textContent = 'Detail Page & Thumbnail Design';
    document.getElementById('thumb-note').textContent = project.thumbNote || '제공된 원본 이미지';
    const grid = document.getElementById('thumb-grid');
    project.thumbs.forEach(([file, alt]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `${alt} 크게 보기`);
      button.dataset.full = asset(file);
      button.append(image(file, alt));
      grid.append(button);
    });
  }
}

const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');
const closeButton = lightbox.querySelector('button');
document.querySelectorAll('[data-full]').forEach(button => button.addEventListener('click', () => {
  lightboxImage.src = button.dataset.full;
  lightboxImage.alt = button.querySelector('img').alt;
  lightbox.setAttribute('aria-hidden', 'false');
  closeButton.focus();
}));
const close = () => { lightbox.setAttribute('aria-hidden', 'true'); lightboxImage.removeAttribute('src'); };
closeButton.addEventListener('click', close);
lightbox.addEventListener('click', event => { if (event.target === lightbox) close(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
