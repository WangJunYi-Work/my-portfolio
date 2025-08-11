// 切換導航列 active 狀態
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({behavior:'smooth'});
  });
});

// 動態生成作品卡
const works = [
  {
    title: '作品一示範',
    desc: '活動影片剪輯',
    img: 'assets/thumb1.jpg',
    link: 'https://youtu.be/dQw4w9WgXcQ'
  },
  {
    title: '作品二示範',
    desc: '品牌宣傳片',
    img: 'assets/thumb2.jpg',
    link: 'https://vimeo.com/'
  },
  {
    title: '作品三示範',
    desc: '活動紀錄攝影',
    img: 'assets/thumb3.jpg',
    link: 'https://drive.google.com/'
  }
];

const worksGrid = document.getElementById('works-grid');

works.forEach(work => {
  const card = document.createElement('div');
  card.className = 'work-card';
  card.innerHTML = `
    <a href="${work.link}" target="_blank" rel="noopener noreferrer">
      <img src="${work.img}" alt="${work.title}" />
      <div class="content">
        <h3 class="title">${work.title}</h3>
        <p class="desc">${work.desc}</p>
      </div>
    </a>
  `;
  worksGrid.appendChild(card);
});
