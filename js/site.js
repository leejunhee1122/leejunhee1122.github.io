{
const $=id=>document.getElementById(id);
const IC={
factory:'<path d="M3 21V10l5 3V10l5 3V6l8 4v11z"/><path d="M7 17h2M12 17h2M17 17h1"/>',
office:'<rect x="3" y="8" width="18" height="12" rx="1"/><path d="M9 8V5h6v3M3 13h18"/>',
medical:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 8v8M8 12h8"/>',
edu:'<path d="M2 5c4-1 7 0 10 2 3-2 6-3 10-2v14c-4-1-7 0-10 2-3-2-6-3-10-2z"/><path d="M12 7v14"/>',
care:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
pet:'<circle cx="7" cy="9" r="1.6"/><circle cx="11" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="18" cy="10" r="1.6"/><path d="M8 17c0-3 2-5 4-5s4 2 4 5c0 2-2 2-4 2s-4 0-4-2z"/>',
service:'<path d="M4 18h16M6 18a6 6 0 0 1 12 0M12 12V9M10 9h4"/>',
logistics:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
agri:'<path d="M12 21V11"/><path d="M12 11c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2-5-6-5 0 3 2 5 6 5z"/>',
defense:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
space:'<path d="M12 2c3 3 4 7 4 11l-4 4-4-4c0-4 1-8 4-11z"/><path d="M8 13l-3 3 3 1M16 13l3 3-3 1"/><circle cx="12" cy="9" r="1.2"/>',
mobility:'<path d="M3 16v-4l2-5h14l2 5v4z"/><path d="M5 16v2M19 16v2"/><circle cx="7.5" cy="12.5" r=".8"/><circle cx="16.5" cy="12.5" r=".8"/>',
home:'<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',
faith:'<path d="M12 3c2 2 2 4 0 6-2-2-2-4 0-6z"/><path d="M9 11h6v10H9z"/>',
book:'<path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h12"/>',
award:'<circle cx="12" cy="9" r="5"/><path d="M9 13l-2 8 5-3 5 3-2-8"/>',
film:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M10 9l5 3-5 3z"/>',
image:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="16" cy="9" r="1.4"/>',
news:'<path d="M4 5h13v14H4zM17 9h3v8a2 2 0 0 1-2 2"/><path d="M7 9h7M7 13h7M7 16h4"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
cart:'<path d="M3 4h2l2 12h11l2-8H6"/><circle cx="9" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
link:'<path d="M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1 1M14 10a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1-1"/>',
share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'};
const RI=['factory','office','medical','edu','care','pet','service','logistics','agri','defense','space','mobility','home','faith'];
const fillIcons=()=>document.querySelectorAll('i[data-i]:empty').forEach(e=>{const p=IC[e.dataset.i];if(p)e.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`});
const robots=['산업용','사무용','의료','교육','돌봄','반려','서비스','물류','농축수산','국방·안전','우주·해양','모빌리티','가정·생활','종교지원'];

if($('rl')) $('rl').innerHTML=robots.map((r,i)=>`<li><i data-i="${RI[i]}"></i><span>${String(i+1).padStart(2,'0')}</span>${r} AI 로봇</li>`).join('');

if($('parts')){
  const parts=[
   ['Part 1','피지컬 AI 로봇 시대가 열리다',1,['피지컬 AI 로봇','피지컬 AI 로봇은 어떻게 움직이는가','피지컬 AI 로봇 산업은 어디로 가는가']],
   ['Part 2','로봇과 피지컬 AI 로봇의 역사',4,['인간은 왜 로봇을 꿈꾸었는가','산업용 로봇의 탄생과 발전','지능형 AI 로봇의 등장','피지컬 AI 로봇 시대의 개막']],
   ['Part 3','피지컬 AI 로봇의 14가지 종류와 기능',8,robots.map(r=>r+' AI 로봇')],
   ['Part 4','피지컬 AI 로봇과 인간',22,['피지컬 AI 로봇과 인간의 공존','피지컬 AI 로봇과 인간다움','피지컬 AI 로봇과 일자리','피지컬 AI 로봇과 행복','피지컬 AI 로봇과 인류 재앙']],
   ['Part 5','피지컬 AI 로봇 윤리와 인류의 미래',27,['왜 피지컬 AI 로봇 윤리가 중요한가','피지컬 AI 로봇 사용 윤리','피지컬 AI 로봇과 인류의 미래']],
   ['Part 6','대한민국 피지컬 AI 로봇 소버린 미래 전략',30,['대한민국 피지컬 AI 로봇 소버린 미래 전략']]];
  const pl=$('parts');
  pl.innerHTML=parts.map(([p,t,s,c])=>`<li><h3><small>${p}</small>${t}</h3><ol start="${s}">${c.map(x=>`<li>${x}</li>`).join('')}</ol></li>`).join('');
  pl.querySelectorAll('h3').forEach(h=>h.addEventListener('click',()=>h.parentElement.classList.toggle('open')));
  pl.firstElementChild.classList.add('open');
}

if($('wd')){
  const words=[
   ['인간의 존엄과 행복을 중심에 둔 AI 휴머니즘으로 AI 기술 발전의 바람직한 방향을 제시한 미래 지침서.','오명','부총리 겸 6대 과학기술부 장관 / 국가원로회의 상임의장'],
   ['AI와 로봇의 융합이 가져올 기술·산업·시장의 혁신을 폭넓게 조망하고 대한민국의 새로운 성장 기회를 제시한다.','진대제','전 정보통신부 장관 / 스카이레이크인베스트먼트 회장'],
   ['제조·서비스·의료·물류 등 산업 전반을 혁신할 피지컬 AI 로봇의 가능성과 미래를 체계적으로 보여준다.','이희범','전 산업자원부 장관 / 한국경신문화재단 대표이사'],
   ['피지컬 AI가 생산성과 국가 경쟁력을 높이고 새로운 성장동력과 일자리를 창출할 핵심 분야임을 잘 보여준다.','구윤철','부총리 겸 재정경제부 장관'],
   ['로봇이 인식·판단·행동하는 지능형 동반자로 진화하는 흐름과 활용 가능성을 종합적으로 제시한다.','손웅희','5대 한국로봇산업진흥원 원장 / 한국생산기술연구원 수석고문'],
   ['대한민국이 피지컬 AI 강국으로 도약하기 위한 방향과 비전을 제시하는 소중한 길잡이.','유태준','한국피지컬AI협회 회장 / 마음AI 대표이사'],
   ['기업과 산업계가 새로운 사업 기회를 발굴하고 글로벌 AI·로봇 경쟁력을 높이는 데 훌륭한 길잡이.','배석태','한국AI·로봇산업협회 상근부회장'],
   ['산업 변화와 활용부터 인간과 로봇의 공존·윤리·미래 전략까지 아우른 피지컬 AI 로봇 시대의 필독서.','조규남','로봇신문사 대표이사·발행인'],
   ['급변하는 AI·로봇 시대에 인간의 존엄과 혁신, AI 기술의 올바른 방향을 함께 성찰하게 하는 뜻깊은 저서.','이성희','미래국회포럼 초대 회장']];
  $('wd').innerHTML=words.map(([q,n,r])=>`<div class="fade"><p>“${q}”</p><b>${n}</b><small>${r}</small></div>`).join('');
}

fillIcons();
// fade-in
document.querySelectorAll('.sec .two, .rl li, .parts>li, .ar figure, .pr li, .home main .w').forEach(e=>e.classList.add('fade'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.fade').forEach(e=>io.observe(e));

// lightbox
const lb=$('lb'),lbi=lb.querySelector('img');
document.querySelectorAll('[data-lb],[data-lb-src]').forEach(el=>el.addEventListener('click',()=>{lbi.src=el.dataset.lbSrc||el.src;lbi.alt=el.alt||'';lb.classList.add('on')}));
lb.addEventListener('click',()=>lb.classList.remove('on'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});

// share + QR (사이트 첫 화면 주소로 생성)
if($('qr')){
  const url=location.href.split('#')[0].replace(/[^/]*$/,''),t=encodeURIComponent('『피지컬 AI 로봇』 — 2026 국회 문화체육관광위원장상 수상작');
  $('sh-naver').href='https://share.naver.com/web/shareView?url='+encodeURIComponent(url)+'&title='+t;
  $('sh-fb').href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url);
  $('sh-x').href='https://twitter.com/intent/tweet?url='+encodeURIComponent(url)+'&text='+t;
  $('copy').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(url);e.target.textContent='복사됨'}catch(_){e.target.textContent=url}});
  try{const q=qrcode(0,'M');q.addData(url);q.make();$('qr').innerHTML=q.createImgTag(5,0);}catch(_){}
}
}
