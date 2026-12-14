/* ==========================================================================
   FUJII KAZE — Interactive 3D Risograph Ring, Vinyl Turntable & Archive Logic
   ========================================================================== */

const DISCOGRAPHY = [
  // -------------------- CHAPTER 01: HELP EVER HURT NEVER (7) --------------------
  {
    id: 'hehn',
    era: 'hehn',
    eraLabel: 'HEHN',
    title: 'HELP EVER HURT NEVER',
    subtitle: '首张正规专辑 · “永远助人，绝不伤人”',
    year: '2020.05',
    type: '1st Album',
    cover: 'assets/cover-hehn.jpg',
    inRing: true,
    featured: false,
    colors: ['#0F0F0E', '#FAF3E0', '#1442D6'],
    desc: '2020年5月在疫情阴霾下逆势发行，直接冲上日本权威榜单 Billboard Japan 专辑榜冠军。经典黑白闭眼肖像定格了藤井风纯粹而深邃的灵魂原点，收录了日后在 Spotify 席卷全球73国飙升榜的神曲《死ぬのがいいわ》。',
    tracks: '代表曲目：何なんw / もうええわ / 優しさ / キリがないから / 罪の香り / 死ぬのがいいわ / 帰ろう'
  },
  {
    id: 'hehc',
    era: 'hehn',
    eraLabel: 'HEHN',
    title: 'HELP EVER HURT COVER',
    subtitle: '首专钢琴翻唱辑 · 睁眼黑白镜像封面',
    year: '2021.05',
    type: 'Cover Album',
    cover: 'assets/cover-hehc.jpg',
    inRing: false,
    featured: false,
    colors: ['#0F0F0E', '#B5B5B5', '#FAF3E0'],
    desc: '原为《HELP EVER HURT NEVER》初回限定盘 Disc 2，后于2021年独立发行。与首专闭眼肖像形成完美镜像的黑白睁眼凝视，收录了藤井风以个人钢琴编曲重塑的多首欧美流行与灵魂乐经典。',
    tracks: '代表翻唱：Close To You / Shape Of You / Time After Time / Beat It / Shake It Off / Stronger Than Me'
  },
  {
    id: 'hehn-debut',
    era: 'hehn',
    eraLabel: 'HEHN',
    title: 'HEHN RECORDS · 初期档案',
    subtitle: '专属厂牌诞生与早期松弛笑容视觉',
    year: '2019–2020',
    type: 'HEHN Archive',
    cover: 'assets/cover-hehn-debut.jpg',
    inRing: false,
    featured: false,
    colors: ['#1D353C', '#FAF3E0', '#0F0F0E'],
    desc: '资深音乐人河津知典（“祖祖桑”）赴冈山发掘藤井风后，专门为他创立个人厂牌 HEHN RECORDS。深青胶片光影下咬指轻笑的少年神态，定格了21岁奔赴东京初登职业乐坛的率真瞬间。',
    tracks: '厂牌名称 HEHN 取自座右铭 Help Ever, Hurt Never 首字母缩写'
  },
  {
    id: 'nannan',
    era: 'hehn',
    eraLabel: 'HEHN',
    title: '何なんw (Nan-Nan)',
    subtitle: '出道首支单曲 · 冈山方言与西洋 R&B 的碰撞',
    year: '2019.11',
    type: 'Debut Single',
    cover: 'assets/cover-nannan.jpg',
    inRing: true,
    featured: false,
    colors: ['#0F0F0E', '#FA3B17', '#FAF3E0'],
    desc: '2019年11月推出，歌名取自藤井风家乡冈山方言（意为“搞什么啊”）。将亲切的乡音唱进时髦的钢琴与西洋律动里，红黑竖条纹视觉充满初生牛犊的锋芒与幽默感。',
    tracks: 'EP 收录：何なんw 及多首英文经典钢琴翻唱（Close To You / Don\'t Let Me Be Misunderstood 等）'
  },
  {
    id: 'moehwa-real',
    era: 'hehn',
    eraLabel: 'HEHN',
    title: 'もうええわ (Mo-Eh-Wa)',
    subtitle: '第二支单曲 · 反相负片与手写题字',
    year: '2019.12',
    type: '2nd Single',
    cover: 'assets/cover-moehwa-real.jpg',
    inRing: false,
    featured: false,
    colors: ['#E8E8E8', '#222222', '#0F0F0E'],
    desc: '以冈山方言“算了吧、够了”入题，黑白反相负片肖像与左右手写体「Fujii Kaze」「もうええわ」带来强烈的先锋视觉冲击，唱出放下执念、解脱束缚的豁达心境。',
    tracks: '亮点：将东方“放下”哲学融入爵士与灵魂乐编曲，奠定早期个人美学'
  },
  {
    id: 'yasashisa',
    era: 'hehn',
    eraLabel: 'HEHN',
    title: '優しさ (Yasashisa)',
    subtitle: '第三支单曲 · 冰蓝曝光下的温柔救赎',
    year: '2020.04',
    type: '3rd Single',
    cover: 'assets/cover-moehwa.jpg',
    inRing: false,
    featured: false,
    colors: ['#5AB6FF', '#FAF3E0', '#1442D6'],
    desc: '首专发行前夕释出的关键主打。冷冽梦幻的冰蓝光影之中，钢琴与弦乐层层推涌，唱出“被你的温柔所击溃、所拯救”的深邃情感，展现惊人的创作格局。',
    tracks: '收录于《HELP EVER HURT NEVER》，成为武道馆与巡演必唱经典'
  },
  {
    id: 'seishun',
    era: 'hehn',
    eraLabel: 'HEHN',
    title: '青春病 (Seishun Sick)',
    subtitle: '单曲 · 手提花箱走向日落海岸',
    year: '2020.10',
    type: 'Single',
    cover: 'assets/cover-seishun.jpg',
    inRing: false,
    featured: false,
    colors: ['#E88A5A', '#2B3E5A', '#FAF3E0'],
    desc: '在武道馆个人演唱会同期推出的代表单曲。暮色海滩与装满鲜花的棕色手提箱，定格了“青春终会散场，却依然值得热烈相爱”的温柔瞬间，从黑白原点过渡出第一缕暖光。',
    tracks: '视觉记忆：野餐海岸与鲜花皮箱，成为 HEHN 时期最具电影感的单曲封面'
  },

  // -------------------- CHAPTER 02: LOVE ALL SERVE ALL (5) --------------------
  {
    id: 'lasa',
    era: 'lasa',
    eraLabel: 'LASA',
    title: 'LOVE ALL SERVE ALL',
    subtitle: '第二张正规专辑 · “爱护万物，服务众人”',
    year: '2022.03',
    type: '2nd Album',
    cover: 'assets/cover-lasa.jpg',
    inRing: true,
    featured: false,
    colors: ['#FF9671', '#F7C97E', '#FA3B17'],
    desc: '2022年3月发行并再度登顶日本专辑榜，2025年更斩获首届日本音乐大奖（MAJ）“年度专辑”。从首专黑白沉思彻底绽放为暖粉与金光交织的花海，象征对万物无差别的爱与奉仕。',
    tracks: '代表曲目：きらり / まつり / へでもねーよ / 青春病 / 旅路 / damn / ガーデン'
  },
  {
    id: 'laca',
    era: 'lasa',
    eraLabel: 'LASA',
    title: 'LOVE ALL COVER ALL',
    subtitle: '限定盘钢琴翻唱辑 · 赤诚微笑的原点回归',
    year: '2022.03',
    type: 'Cover Disc',
    cover: 'assets/cover-laca.jpg',
    inRing: false,
    featured: false,
    colors: ['#FF5C58', '#FFA34D', '#FAF3E0'],
    desc: '作为二专初回限定盘附赠的钢琴翻唱专辑，回归藤井风最本真的“一架钢琴 + 一副歌喉”。暖橘光影下毫无防备的灿烂笑容，恰如他在冈山咖啡馆弹琴唱歌时的纯粹模样。',
    tracks: '收录多首欧美流行与灵魂乐经典钢琴自弹自唱，致敬童年“未茶梦”黑胶记忆'
  },
  {
    id: 'kirari',
    era: 'lasa',
    eraLabel: 'LASA',
    title: 'きらり (Kirari)',
    subtitle: '现象级热单 · 疾驰光影中的轻盈律动',
    year: '2021.05',
    type: 'Single',
    cover: 'assets/cover-kirari.jpg',
    inRing: true,
    featured: false,
    colors: ['#16181A', '#6FA8C8', '#FAF3E0'],
    desc: '极具节奏感的舞曲流行力作，头戴机车头盔、穿过垂直百叶线条的视觉定格了转瞬即逝的“闪光时刻”，开启了《LOVE ALL SERVE ALL》明快舒展的新篇章。',
    tracks: '亮点：流畅的 Synth-pop 与 Disco-funk 编曲，成为全亚洲传唱度最高的代表作之一'
  },
  {
    id: 'kirari-visual',
    era: 'lasa',
    eraLabel: 'LASA',
    title: 'Kirari Remixes / Trio',
    subtitle: 'LASA 时期概念视觉 · 三重自我同行',
    year: '2022.01',
    type: 'Remix / Visual',
    cover: 'assets/cover-tabiji-trio.jpg',
    inRing: false,
    featured: false,
    colors: ['#D9C862', '#8FA9D4', '#0F0F0E'],
    desc: '蓝、黄、黑三道并肩摘下头盔前行的身影，呼应《Kirari Remixes (Asia Edition)》跨越语言与地域的合作精神，展现藤井风灵动百变的视觉玩心。',
    tracks: '跨亚洲多国制作人混音企划，提前预热藤井风席卷亚洲与全球的音乐浪潮'
  },
  {
    id: 'damn',
    era: 'lasa',
    eraLabel: 'LASA',
    title: 'damn',
    subtitle: '单曲 · 摇滚不羁与自嘲幽默的完美释放',
    year: '2022.09',
    type: 'Single',
    cover: 'assets/cover-damn.jpg',
    inRing: true,
    featured: false,
    colors: ['#0F0F0E', '#D92218', '#FAF3E0'],
    desc: '黑白特写吐舌表情叠印醒目的红色手写 “damn”，以摇滚吉他与轻松调侃唱出“就算爱自己也没那么容易，那就潇洒大笑一场”。同期他在大阪吹田体育场连开两场7万人演出并上线 Netflix。',
    tracks: '精神内核：把“乡土幽默感”与“自省豁达”揉进最酷的视觉表达'
  },

  // -------------------- CHAPTER 03: PREMA & PRE: PREMA (11) --------------------
  {
    id: 'love-like-this',
    era: 'prema',
    eraLabel: 'PREMA',
    title: 'Love Like This',
    subtitle: '《Prema》先导单曲 · 镜中光影与至高之爱',
    year: '2025.08',
    type: 'Prema Single',
    cover: 'assets/cover-love-like-this.jpg',
    inRing: true,
    featured: true,
    colors: ['#C98C47', '#2B1E14', '#FAF3E0'],
    desc: '2025年8月发行，作为首张全英文三专《Prema》的浪漫核心单曲，以复古温暖的电影胶片色调与镜中倒影视觉，诠释跨越言语的纯粹爱意。',
    tracks: '收录于三专《Prema》Disc 1 第 4 曲 · 2025 欧美巡演高光曲目'
  },
  {
    id: 'prema-era',
    era: 'prema',
    eraLabel: 'PREMA',
    title: 'Hachikō (Prema Lead)',
    subtitle: '《Prema》首支先导单曲 · 逆光金影与忠诚守候',
    year: '2025.06',
    type: 'Lead Single',
    cover: 'assets/cover-prema-era.jpg',
    inRing: false,
    featured: false,
    colors: ['#F5A623', '#0F0F0E', '#FA3B17'],
    desc: '2025年6月率先拉开了全英文三专《Prema》（2025.09.05）的序幕，以忠犬八公的故事为灵感，将复古舞曲律动与温柔深情融为一体，引领藤井风迈向 2026 科切拉音乐节与世界巨蛋巡演。',
    tracks: '9首全英文曲目：Casket Girl / I Need U Back / Hachikō / Love Like This / Prema / It Ain\'t Over / You / Okay, Goodbye / Forever Young'
  },
  {
    id: 'masshiro',
    era: 'prema',
    eraLabel: 'PREMA',
    title: '真っ白 (masshiro)',
    subtitle: 'Pre: Prema 单曲 · 黑白街头与归零的纯粹',
    year: '2025.02',
    type: 'Single',
    cover: 'assets/cover-masshiro.jpg',
    inRing: true,
    featured: false,
    colors: ['#1A1A1A', '#E5E5E5', '#FAF3E0'],
    desc: '2025年初发布的清新力作，黑白街头随拍配以醒目的竖排日文「真っ白」字样，展现剥离繁复装饰、回到“纯白无瑕”内心的轻盈姿态。',
    tracks: '收录于三专限定盘 Disc 2《Pre: Prema》 · 纯净温暖的木吉他律动'
  },
  {
    id: 'feelingood-single',
    era: 'prema',
    eraLabel: 'PREMA',
    title: 'Feelin\' Go(o)d',
    subtitle: 'Pre: Prema 单曲 · 云端彩虹与 MAJ 获奖热单',
    year: '2024.07',
    type: 'Single',
    cover: 'assets/cover-feelingood-single.jpg',
    inRing: true,
    featured: false,
    colors: ['#69C3E8', '#F8C5D4', '#FAF3E0'],
    desc: '坐落在彩虹云朵上的白色小云朵封面充满治愈童趣！这首与制作人 A. G. Cook 携手打造的轻快单曲，于 2025 年荣膺首届日本音乐大奖（MAJ）“最佳跨境合作歌曲”。',
    tracks: '收录于《Pre: Prema》 · 2025 MUSIC AWARDS JAPAN 最佳跨境合作歌曲'
  },
  {
    id: 'feelingood',
    era: 'prema',
    eraLabel: 'PREMA',
    title: 'Stadium Live "Feelin\' Good"',
    subtitle: '日产体育场 14 万人圆梦现场实录',
    year: '2024.11',
    type: 'Live Album',
    cover: 'assets/cover-feelingood.jpg',
    inRing: false,
    featured: false,
    colors: ['#4BA3E3', '#61B854', '#FAF3E0'],
    desc: '2024年8月，藤井风重返三年前曾空场雨中独奏的日产体育场，两天迎来整整 14 万名现场观众，彻底圆了当年的遗憾。晴空草坪上的温暖画面定格了无数乐迷的泪与笑。',
    tracks: '完整收录 2024 日产体育场盛大现场演出，见证国民级与国际化双向巅峰'
  },
  {
    id: 'best-of',
    era: 'prema',
    eraLabel: 'PREMA',
    title: 'Best of Fujii Kaze 2020–2024',
    subtitle: '国际精选辑 · 破圈五年的经典集结',
    year: '2024.05',
    type: 'Compilation',
    cover: 'assets/cover-best-of.jpg',
    inRing: false,
    featured: false,
    colors: ['#3B2618', '#B62222', '#FAF3E0'],
    desc: '2024年北美巡演前夕推出的精选合辑，金发黑西装与抹开红唇的戏谑定妆照充满先锋张力，一次性串联从《何なんw》《死ぬのがいいわ》到《花》《満ちてゆく》的五年代表作。',
    tracks: '同步开启首次美国巡演与 10 城亚洲大型体育馆巡演'
  },
  {
    id: 'michiteyuku',
    era: 'prema',
    eraLabel: 'PREMA',
    title: '満ちてゆく (Overflowing)',
    subtitle: 'Pre: Prema 单曲 · 关于“给予与盈满”的人生情书',
    year: '2024.03',
    type: 'Single',
    cover: 'assets/cover-michiteyuku.jpg',
    inRing: false,
    featured: false,
    colors: ['#6B4E35', '#1B1512', '#FAF3E0'],
    desc: '电影《四月女友》主题曲。藤井风在封面与 MV 中化身为白发老人，以跨越一生的视角温柔吟唱：“放开双手，心反而渐渐盈满”，将东方豁达哲学推向新高度。',
    tracks: '收录于《Pre: Prema》 · 2024年与 tiny desk concerts JAPAN 同步感动全球乐迷'
  },
  {
    id: 'hana',
    era: 'prema',
    eraLabel: 'PREMA',
    title: '花 (Hana)',
    subtitle: 'Pre: Prema 单曲 · my flower\'s here',
    year: '2023.10',
    type: 'Single',
    cover: 'assets/cover-hana.jpg',
    inRing: true,
    featured: false,
    colors: ['#FFB800', '#6E329C', '#FA3B17'],
    desc: '明黄与紫红笔触绽放的手绘花朵，搭配轻快治愈的合成器律动，唱出“每个人心中都开着一朵属于自己的花”。色彩明亮饱满，成为 Prema 序章最具辨识度的插画封面。',
    tracks: '收录于《Pre: Prema》 · 联手制作人 A. G. Cook 展现轻盈国际流行质感'
  },
  {
    id: 'workin-hard',
    era: 'prema',
    eraLabel: 'PREMA',
    title: 'Workin\' Hard',
    subtitle: 'Pre: Prema 单曲 · 致敬每一位努力生活的普通人',
    year: '2023.08',
    type: 'Single',
    cover: 'assets/cover-workin-hard.jpg',
    inRing: false,
    featured: false,
    colors: ['#16C60C', '#FAF3E0', '#0F0F0E'],
    desc: '2023男篮世界杯日本转播主题曲。满版荧光绿卡通线稿充满童趣与生命力，将欧美爵士嘻哈律动与萨克斯吹奏融入日常打工人的温柔鼓舞之中。',
    tracks: '收录于《Pre: Prema》 · 在高饱和涂鸦美学中传递轻松打气能量'
  },
  {
    id: 'golden-hour',
    era: 'prema',
    eraLabel: 'PREMA',
    title: 'golden hour (Remix)',
    subtitle: 'JVKE × Fujii Kaze 跨国重混合作',
    year: '2023.04',
    type: 'Collab Remix',
    cover: 'assets/cover-golden-hour.jpg',
    inRing: false,
    featured: false,
    colors: ['#1D8FB8', '#FAF3E0', '#1442D6'],
    desc: '与美国新生代音乐人 JVKE 的惊艳跨国合作。揉皱白纸上的青海波纹蓝色折纸蝴蝶，正如藤井风用日英双语和弦为全球爆款单曲注入的东方诗意与钢琴灵魂。',
    tracks: '国际破圈关键合作之一，展现藤井风无障碍对话欧美乐坛的音乐实力'
  },
  {
    id: 'grace',
    era: 'prema',
    eraLabel: 'PREMA',
    title: 'grace',
    subtitle: 'Pre: Prema 序章单曲 · 恒河畔的祝福与觉醒',
    year: '2022.10',
    type: 'Single',
    cover: 'assets/cover-grace.jpg',
    inRing: false,
    featured: false,
    colors: ['#0F0F0E', '#8E8D8A', '#FAF3E0'],
    desc: '远赴印度拍摄 MV，黑白纪实画面定格了无数双高举欢呼的手与纯真笑脸。这首歌既是二专之后的灵性升华，也直接拉开了通往梵语概念三专《Prema》的序幕。',
    tracks: '收录于《Pre: Prema》首曲 · 深刻呼应藤井风深受印度“爱与放下”哲学影响的底色'
  }
];

/* ==========================================================================
   1. HERO WORDMARK ENTRANCE, SUBTLE HOVER STRETCH & TRUE 3D INTERLEAVED RING
   ========================================================================== */
function initHero3DRing() {
  const hero = document.getElementById('top');
  const stage = document.getElementById('ringStage');
  const ringEl = document.getElementById('ring3d');
  const letters = Array.from(document.querySelectorAll('#heroWordmark .hero-wordmark__letter'));
  const orbitBack = document.getElementById('orbitBack');
  const orbitFront = document.getElementById('orbitFront');
  if (!stage || !ringEl) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Phase A: Staggered Editorial Serif Wordmark Entrance (~0.5s after signature starts at 200ms) ---
  const letterState = letters.map((el, i) => ({
    el,
    delay: 700 + i * 62,
    duration: 720,
    hoverTarget: 0,
    hoverCurrent: 0
  }));

  // --- Phase B: Subtle Elastic Serif Stretch on Pointer Hover over Hero ---
  if (hero && !prefersReduced) {
    hero.addEventListener('pointermove', (e) => {
      const heroRect = hero.getBoundingClientRect();
      const relY = (e.clientY - heroRect.top) / heroRect.height;
      const inWordmarkBand = relY > 0.08 && relY < 0.84;

      letterState.forEach((ls) => {
        if (!inWordmarkBand) {
          ls.hoverTarget = 0;
          return;
        }
        const rect = ls.el.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const dist = Math.hypot(e.clientX - cx, (e.clientY - cy) * 0.85);
        const radius = Math.max(150, rect.width * 1.65);
        if (dist < radius) {
          const t = 1 - dist / radius;
          const eased = t * t * (3 - 2 * t);
          ls.hoverTarget = eased * 0.11;
        } else {
          ls.hoverTarget = 0;
        }
      });
    });

    hero.addEventListener('pointerleave', () => {
      letterState.forEach((ls) => { ls.hoverTarget = 0; });
    });
  }

  // --- Build 8 Square Vinyl Record Sleeves (Clean Cover + Peeking Black Disc + Hover Title/Year) ---
  const ringItems = DISCOGRAPHY.filter((item) => item.inRing).slice(0, 8);
  const count = ringItems.length;
  const cardEls = [];

  ringItems.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = 'vinyl-sleeve';
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', `${item.title} (${item.year})`);
    el.dataset.id = item.id;
    el.style.setProperty('--disc-label', item.colors[0] === '#0F0F0E' ? item.colors[1] : item.colors[0]);

    el.innerHTML = `
      <div class="vinyl-sleeve__disc" aria-hidden="true"></div>
      <div class="vinyl-sleeve__jacket">
        <img src="${item.cover}" alt="${item.title}" loading="${idx < 5 ? 'eager' : 'lazy'}" />
        <div class="vinyl-sleeve__overlay">
          <span class="vinyl-sleeve__title">${item.title}</span>
          <span class="vinyl-sleeve__year">${item.year}</span>
        </div>
      </div>
    `;

    el.addEventListener('click', () => {
      if (Math.abs(dragDistance) < 8) {
        openDetailModal(item.id);
      }
    });

    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDetailModal(item.id);
      }
    });

    ringEl.appendChild(el);
    cardEls.push(el);
  });

  // --- Ring Physics & Staggered Post-Wordmark Reveal ---
  let angle = -18;
  const baseSpeed = 0.16;
  let velocity = 0;
  let isDragging = false;
  let isHovering = false;
  let lastX = 0;
  let dragDistance = 0;

  const bootTime = performance.now();
  const ringRevealDelay = prefersReduced ? 0 : 1950; // emerges after signature (~200ms) & FUJII/KAZE wordmark (~700ms->1920ms)
  const ringRevealDuration = prefersReduced ? 1 : 950;
  let orbitRevealed = false;

  function easeOutExpo(t) {
    return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  function getOrbitParams() {
    const w = window.innerWidth;
    if (w < 600) {
      return { rx: 180, rz: 180, persp: 720, rollDeg: -13, pitchDeg: 16 };
    }
    if (w < 960) {
      return { rx: 280, rz: 260, persp: 840, rollDeg: -14, pitchDeg: 17 };
    }
    return {
      rx: Math.min(400, w * 0.29),
      rz: Math.min(345, w * 0.245),
      persp: 920,
      rollDeg: -14.5,
      pitchDeg: 17.5
    };
  }

  function updateHeroFrame(now) {
    const elapsed = now - bootTime;

    // 1. Update Editorial Serif Entrance + Subtle Pointer Stretch
    letterState.forEach((ls) => {
      let introT = 1;
      if (!prefersReduced) {
        const raw = Math.max(0, Math.min(1, (elapsed - ls.delay) / ls.duration));
        introT = easeOutExpo(raw);
      }
      ls.hoverCurrent += (ls.hoverTarget - ls.hoverCurrent) * 0.12;
      const riseY = (1 - introT) * 28;
      const scaleY = (0.76 + introT * 0.24) + ls.hoverCurrent;
      const opacity = prefersReduced ? 1 : Math.min(1, introT * 1.9);
      ls.el.style.opacity = opacity.toFixed(3);
      ls.el.style.transform = `translateY(${riseY.toFixed(1)}px) scaleY(${scaleY.toFixed(4)})`;
    });

    // 2. Reveal Hairline Vinyl Track & 3D Sleeves smoothly AFTER Wordmark appears
    const revealRaw = Math.max(0, Math.min(1, (elapsed - ringRevealDelay) / ringRevealDuration));
    const reveal = easeOutExpo(revealRaw);

    if (!orbitRevealed && revealRaw > 0.01) {
      orbitRevealed = true;
      orbitBack?.classList.add('is-revealed');
      orbitFront?.classList.add('is-revealed');
    }

    // 3. Advance 3D Orbit Angle
    if (!isDragging) {
      if (Math.abs(velocity) > 0.01) {
        angle += velocity;
        velocity *= 0.94;
      } else if (!prefersReduced && revealRaw > 0.05) {
        angle += isHovering ? baseSpeed * 0.28 : baseSpeed;
      }
    }

    // 4. Compute Tilted Cylindrical 3D Coordinates & Interleaved Z-Index
    const { rx, rz, persp, rollDeg, pitchDeg } = getOrbitParams();
    const rollRad = (rollDeg * Math.PI) / 180;
    const pitchRad = (pitchDeg * Math.PI) / 180;
    const step = 360 / count;

    const radiusScale = 0.78 + reveal * 0.22;
    const revealAngleOffset = (1 - reveal) * -28;
    const revealDropY = (1 - reveal) * 26;

    for (let i = 0; i < count; i++) {
      const deg = angle + revealAngleOffset + i * step;
      const rad = (deg * Math.PI) / 180;

      const x0 = Math.sin(rad) * rx * radiusScale;
      const z0 = Math.cos(rad) * rz * radiusScale;

      const y1 = z0 * Math.sin(pitchRad);
      const z1 = z0 * Math.cos(pitchRad);

      const x = x0 * Math.cos(rollRad) - y1 * Math.sin(rollRad);
      const y = x0 * Math.sin(rollRad) + y1 * Math.cos(rollRad) + revealDropY;

      const depth = (z0 + rz) / (2 * rz);
      const isFront = z0 >= 0;

      // Interleave behind (z < 14) and in front (z > 18) of the giant FUJII / KAZE serif wordmark
      const zIndex = isFront
        ? Math.round(20 + depth * 38)
        : Math.round(7 + depth * 10);

      const rotY = deg;
      // Soft atmospheric depth dimming behind the wordmark (less stark than solid black silhouettes)
      const shade = isFront
        ? Math.max(0, (0.52 - depth) * 0.6)
        : 0.48 + (1 - depth) * 0.26;

      const card = cardEls[i];
      card.style.zIndex = String(zIndex);
      card.style.setProperty('--shade', shade.toFixed(3));
      card.style.pointerEvents = isFront && reveal > 0.5 ? 'auto' : 'none';
      card.style.opacity = (reveal * (isFront ? 1 : 0.76)).toFixed(3);
      card.style.transform =
        `perspective(${persp}px) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${(z1 - rz * 0.32).toFixed(1)}px) ` +
        `rotateZ(${rollDeg}deg) rotateX(${(-pitchDeg * 0.55).toFixed(1)}deg) rotateY(${rotY.toFixed(1)}deg)`;
    }

    requestAnimationFrame(updateHeroFrame);
  }

  // Pointer drag events
  stage.addEventListener('pointerdown', (e) => {
    isDragging = true;
    lastX = e.clientX;
    dragDistance = 0;
    velocity = 0;
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastX;
    dragDistance += Math.abs(dx);
    lastX = e.clientX;
    angle += dx * 0.28;
    velocity = dx * 0.24;
  });

  window.addEventListener('pointerup', () => {
    isDragging = false;
  });

  stage.addEventListener('mouseenter', () => { isHovering = true; });
  stage.addEventListener('mouseleave', () => { isHovering = false; });

  requestAnimationFrame(updateHeroFrame);
}

/* ==========================================================================
   2. RENDER THREE CHAPTER COVER GRIDS (ALL 16 COVERS)
   ========================================================================== */
function createAlbumCardHTML(item, isLasa = false, forceFeatured = null) {
  const isFeatured = forceFeatured !== null ? forceFeatured : item.featured;
  const featuredClass = isFeatured ? 'album-card--featured' : '';
  const playingClass = isLasa && item.id === 'lasa' ? 'is-playing' : '';
  return `
    <div class="album-card ${featuredClass} ${playingClass}" data-card-id="${item.id}" role="button" tabindex="0">
      <div class="album-card__head">
        <span class="album-card__name">${item.title}</span>
        <span class="album-card__year">${item.year}</span>
      </div>
      <div class="album-card__media">
        <div class="album-card__imgbox">
          <img src="${item.cover}" alt="${item.title}" loading="lazy" />
        </div>
      </div>
      <div class="album-card__foot">
        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${item.type}</span>
        <span class="album-card__tag">${item.eraLabel}</span>
      </div>
    </div>
  `;
}

function renderChapterGrids() {
  const hehnGrid = document.getElementById('grid-hehn');
  const lasaGrid = document.getElementById('grid-lasa');
  const premaGrid = document.getElementById('grid-prema');

  const hehnItems = DISCOGRAPHY.filter((d) => d.era === 'hehn');
  const lasaItems = DISCOGRAPHY.filter((d) => d.era === 'lasa');

  if (hehnGrid) {
    hehnGrid.innerHTML = hehnItems.map((i) => createAlbumCardHTML(i, false, false)).join('');
    hehnGrid.querySelectorAll('.album-card').forEach((card) => {
      card.addEventListener('click', () => openDetailModal(card.dataset.cardId));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDetailModal(card.dataset.cardId);
        }
      });
    });
  }

  if (lasaGrid) {
    lasaGrid.innerHTML = lasaItems.map((i) => createAlbumCardHTML(i, true, false)).join('');
    lasaGrid.querySelectorAll('.album-card').forEach((card) => {
      card.addEventListener('mouseenter', () => {
        selectTurntableRecord(card.dataset.cardId);
      });
      card.addEventListener('focus', () => {
        selectTurntableRecord(card.dataset.cardId);
      });
      card.addEventListener('click', () => {
        selectTurntableRecord(card.dataset.cardId);
        openDetailModal(card.dataset.cardId);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectTurntableRecord(card.dataset.cardId);
          openDetailModal(card.dataset.cardId);
        }
      });
    });
  }

  if (premaGrid) {
    initRotatingBentoGallery(premaGrid);
  }
}

/* Full 12-cell Bento Gallery (1 Featured 2x2 + 8 Regular 1x1 = 9 cards, zero empty gaps)
   Randomly rotates to a new combination from all 16 covers every 60 seconds */
function initRotatingBentoGallery(gridEl) {
  const initialIds = [
    'love-like-this',
    'prema-era',
    'masshiro',
    'feelingood-single',
    'feelingood',
    'best-of',
    'michiteyuku',
    'hana',
    'workin-hard'
  ];
  let currentFeaturedId = 'love-like-this';
  let isHoveringGrid = false;
  let isAnimating = false;

  gridEl.addEventListener('mouseenter', () => { isHoveringGrid = true; });
  gridEl.addEventListener('mouseleave', () => { isHoveringGrid = false; });

  function pickNextCombination() {
    const pool = [...DISCOGRAPHY];
    // Fisher-Yates shuffle across all 16 covers
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    // Ensure featured centerpiece rotates to a different cover than previous cycle
    if (pool[0].id === currentFeaturedId) {
      const swapIdx = 1 + Math.floor(Math.random() * (pool.length - 1));
      [pool[0], pool[swapIdx]] = [pool[swapIdx], pool[0]];
    }
    currentFeaturedId = pool[0].id;
    return pool.slice(0, 9);
  }

  function renderCombo(items, animateIn = false) {
    gridEl.innerHTML = items
      .map((item, idx) => createAlbumCardHTML(item, false, idx === 0))
      .join('');

    const cards = Array.from(gridEl.querySelectorAll('.album-card'));
    cards.forEach((card, idx) => {
      if (animateIn) {
        card.classList.add('is-shuffling-in');
        setTimeout(() => {
          requestAnimationFrame(() => card.classList.remove('is-shuffling-in'));
        }, idx * 42 + 20);
      }
      card.addEventListener('click', () => openDetailModal(card.dataset.cardId));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDetailModal(card.dataset.cardId);
        }
      });
    });
  }

  function triggerShuffle() {
    if (isAnimating || isHoveringGrid) return;
    if (document.querySelector('.modal-backdrop.is-open')) return;
    isAnimating = true;

    const oldCards = Array.from(gridEl.querySelectorAll('.album-card'));
    oldCards.forEach((card, idx) => {
      setTimeout(() => card.classList.add('is-shuffling-out'), idx * 28);
    });

    const swapDelay = oldCards.length * 28 + 300;
    setTimeout(() => {
      const nextItems = pickNextCombination();
      renderCombo(nextItems, true);
      setTimeout(() => { isAnimating = false; }, 520);
    }, swapDelay);
  }

  // Initial balanced 9-card curation (4x3 full Bento grid, zero empty slots)
  const initialItems = initialIds
    .map((id) => DISCOGRAPHY.find((d) => d.id === id))
    .filter(Boolean);
  renderCombo(initialItems, false);

  // Auto-shuffle every 60 seconds (1 minute)
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced) {
    setInterval(triggerShuffle, 60000);
  }

  // Expose helper for programmatic testing if needed
  window.__shufflePremaGallery = triggerShuffle;
}

/* ==========================================================================
   3. INTERACTIVE LASA VINYL TURNTABLE (SPLIT DISC + TONEARM)
   ========================================================================== */
const turntableEl = document.getElementById('lasaTurntable');
const turntableSleeveImg = document.getElementById('turntableSleeveImg');
const turntableTrackTitle = document.getElementById('turntableTrackTitle');
const turntableTrackNote = document.getElementById('turntableTrackNote');
const turntableToggleBtn = document.getElementById('turntableToggleBtn');
const turntableBtnIcon = document.getElementById('turntableBtnIcon');
const turntableBtnText = document.getElementById('turntableBtnText');
const turntableStateText = document.getElementById('turntableStateText');

let isVinylPlaying = true;

function updateTurntableUI() {
  if (!turntableEl) return;
  turntableEl.classList.toggle('playing', isVinylPlaying);
  turntableBtnIcon.textContent = isVinylPlaying ? '❚❚' : '▶';
  turntableBtnText.textContent = isVinylPlaying ? 'PAUSE' : 'PLAY';
  turntableStateText.textContent = isVinylPlaying ? 'SPINNING · 33⅓ RPM' : 'TONEARM PARKED';
}

function selectTurntableRecord(id) {
  const item = DISCOGRAPHY.find((d) => d.id === id);
  if (!item || !turntableEl) return;

  turntableSleeveImg.src = item.cover;
  turntableSleeveImg.alt = item.title;
  turntableTrackTitle.textContent = `${item.title} (${item.year})`;
  turntableTrackNote.textContent = item.subtitle;

  isVinylPlaying = true;
  updateTurntableUI();

  document.querySelectorAll('#grid-lasa .album-card').forEach((c) => {
    c.classList.toggle('is-playing', c.dataset.cardId === id);
  });
}

if (turntableToggleBtn) {
  turntableToggleBtn.addEventListener('click', () => {
    isVinylPlaying = !isVinylPlaying;
    updateTurntableUI();
  });
}

/* ==========================================================================
   4. LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER + ANCHOR NAVIGATION SYNC
   ========================================================================== */
let lenisInstance = null;
let activateOriginGlobal = null;
let isManualOriginScrolling = false;
let manualOriginTimer = null;

function initSmoothScrollAndAnchors() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.getElementById('siteNav');
  const navHeight = () => (nav ? nav.offsetHeight : 64);

  // 1. Crisp, responsive Lenis smooth scrolling synced with GSAP ticker
  if (typeof window.Lenis === 'function' && !prefersReduced) {
    lenisInstance = new window.Lenis({
      lerp: 0.14,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.4,
      smoothWheel: true
    });

    if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
      window.gsap.registerPlugin(window.ScrollTrigger);
      lenisInstance.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  // 2. Accurate smooth anchor navigation (never drifts with sticky sections)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const offset = href === '#top' ? 0 : -(navHeight() + 24);
      if (lenisInstance) {
        lenisInstance.scrollTo(target, {
          offset,
          duration: 1.0,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
        });
      } else {
        const y = target.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: Math.max(0, y), behavior: prefersReduced ? 'auto' : 'smooth' });
      }
      if (history.replaceState) {
        history.replaceState(null, '', href);
      }
    });
  });
}

function initScrollChoreography() {
  const hero = document.getElementById('top');
  const nav = document.getElementById('siteNav');
  const creamSheet = document.getElementById('creamSheet');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = ['#origins', '#chapter-hehn', '#chapter-lasa', '#chapter-prema', '#chronicle']
    .map((sel) => document.querySelector(sel))
    .filter(Boolean);

  function onScroll() {
    const sy = window.scrollY;
    const vh = window.innerHeight;
    const heroH = hero ? hero.offsetHeight : vh;

    // 1. Sticky Navbar stays cleanly unified on cream; hide bottom-center pill once past Hero
    if (nav) {
      nav.classList.add('on-cream');
    }
    const ctaHidden = sy > heroH * 0.55;
    const floatingCta = document.getElementById('floatingCta');
    if (floatingCta) {
      floatingCta.classList.toggle('is-hidden', ctaHidden);
    }

    if (creamSheet) {
      creamSheet.style.transform = 'none';
    }

    // 2. Active Nav Section Highlight
    let currentId = '';
    sections.forEach((sec) => {
      if (sy >= sec.offsetTop - 160) {
        currentId = `#${sec.id}`;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === currentId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal animations via IntersectionObserver + immediate scroll fallback
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  function revealVisibleNow() {
    const vh = window.innerHeight;
    revealEls.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 90) {
        el.classList.add('is-visible');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 100px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
    window.addEventListener('scroll', revealVisibleNow, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(revealVisibleNow, 120));
    revealVisibleNow();
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. GSAP + ScrollTrigger Apple-Style Scrubbed Motion & Desktop-Only Sticky/Parallax
  if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  const mm = gsap.matchMedia();

  // Desktop >= 1024px: Sticky Origins auto-switching + LASA scrubbed vinyl spin + subtle vertical depth parallax
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    // A. Origins Right Cards -> Automatic Scroll-Driven Chapter Switching (Forward & Reverse)
    const originCards = document.querySelectorAll('#originsCards .origin-item');
    originCards.forEach((card) => {
      const idx = card.dataset.originCard;
      ScrollTrigger.create({
        trigger: card,
        start: 'top 56%',
        end: 'bottom 44%',
        onEnter: () => {
          if (!isManualOriginScrolling && activateOriginGlobal) activateOriginGlobal(idx);
        },
        onEnterBack: () => {
          if (!isManualOriginScrolling && activateOriginGlobal) activateOriginGlobal(idx);
        }
      });
    });

    // B. 02 LASA Pink Marble Vinyl Scrubbed Scroll Spin (isolated on outer .turntable-scroll-spin so Play/Pause never conflicts!)
    const vinylScrollEl = document.getElementById('turntableScrollSpin');
    if (vinylScrollEl) {
      gsap.fromTo(
        vinylScrollEl,
        { rotation: -55 },
        {
          rotation: 195,
          ease: 'none',
          scrollTrigger: {
            trigger: '#chapter-lasa',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        }
      );
    }

    // C. Restrained Multi-Layer Vertical Micro-Parallax Across 3 Album Chapters (20px-32px, zero horizontal overlap!)
    const chapterSpecs = [
      { section: '#chapter-hehn', media: '#chapter-hehn .torn-frame', body: '#chapter-hehn .editorial-split__body' },
      { section: '#chapter-lasa', media: '#chapter-lasa .lasa-turntable-wrap', body: '#chapter-lasa .editorial-split__body' },
      { section: '#chapter-prema', media: '#chapter-prema .torn-frame', body: '#chapter-prema .editorial-split__body' }
    ];

    chapterSpecs.forEach(({ section, media, body }) => {
      const mediaEl = document.querySelector(media);
      const bodyEl = document.querySelector(body);
      if (mediaEl) {
        gsap.fromTo(
          mediaEl,
          { y: 24 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1
            }
          }
        );
      }
      if (bodyEl) {
        gsap.fromTo(
          bodyEl,
          { y: 14 },
          {
            y: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1
            }
          }
        );
      }
    });

    // D. Floating Collage Cutout Stickers Subtle Depth Drift (purely vertical, restrained +-28px)
    document.querySelectorAll('.floating-sticker').forEach((sticker) => {
      const factor = parseFloat(sticker.dataset.parallax) || 0.05;
      const dist = factor > 0 ? 30 : -30;
      gsap.fromTo(
        sticker,
        { y: -dist },
        {
          y: dist,
          ease: 'none',
          scrollTrigger: {
            trigger: sticker.closest('.section-band') || sticker.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.15
          }
        }
      );
    });

    // E. Subtle Clean Entrance for Prema Awards & 9-Track List (never slows down reading)
    const awardBoxes = document.querySelectorAll('#chapter-prema .award-box');
    if (awardBoxes.length) {
      gsap.from(awardBoxes, {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#chapter-prema .awards-row',
          start: 'top 86%',
          once: true
        }
      });
    }

    const premaTracks = document.querySelectorAll('#chapter-prema .prema-track');
    if (premaTracks.length) {
      gsap.from(premaTracks, {
        y: 12,
        opacity: 0,
        duration: 0.45,
        stagger: 0.035,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#chapter-prema .prema-tracklist',
          start: 'top 88%',
          once: true
        }
      });
    }
  });

  // Refresh ScrollTrigger measurements once fonts and images finish loading
  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
}

/* ==========================================================================
   5. ORIGINS VISUAL SWITCHER & CHRONICLE TIMELINE FILTERS
   ========================================================================== */
function initOriginsAndTimeline() {
  const switcher = document.getElementById('originsSwitcher');
  const indicator = document.getElementById('originsIndicator');
  const tornFrame = document.getElementById('originTornFrame');
  const slides = document.querySelectorAll('#originSlides .origin-slide');
  const tabs = document.querySelectorAll('#originsSwitcher .origin-tab');
  const originCards = document.querySelectorAll('#originsCards .origin-item');
  const originCap = document.getElementById('originPreviewCaption');
  const originTag = document.getElementById('originPreviewTag');

  let captionTimer = null;
  let tiltTimer = null;
  let currentOriginIdx = '0';

  function moveIndicator(tabEl, instant = false) {
    if (!indicator || !switcher || !tabEl) return;
    if (instant) indicator.style.transition = 'none';
    const left = tabEl.offsetLeft;
    const width = tabEl.offsetWidth;
    indicator.style.width = `${width}px`;
    indicator.style.transform = `translateX(${left}px)`;
    if (instant) {
      indicator.getBoundingClientRect();
      indicator.style.transition = '';
    }
  }

  function activateOrigin(idx) {
    if (idx === currentOriginIdx) return;
    currentOriginIdx = idx;

    const targetTab = Array.from(tabs).find((t) => t.dataset.originIdx === idx);
    if (!targetTab) return;

    tabs.forEach((b) => {
      const isCurrent = b === targetTab;
      b.classList.toggle('active', isCurrent);
      b.setAttribute('aria-selected', String(isCurrent));
    });
    moveIndicator(targetTab, false);

    // Sync right-side biography cards highlight
    originCards.forEach((card) => {
      const isCurrent = card.dataset.originCard === idx;
      card.classList.toggle('is-active', isCurrent);
      card.setAttribute('aria-pressed', String(isCurrent));
    });

    // Crossfade stacked slides with soft zoom-settle & blur dissolve
    slides.forEach((slide) => {
      slide.classList.toggle('is-active', slide.dataset.slide === idx);
    });

    // Tactile paper-print tilt nudge on the Risograph frame
    if (tornFrame) {
      clearTimeout(tiltTimer);
      tornFrame.classList.add('is-switching');
      tiltTimer = setTimeout(() => tornFrame.classList.remove('is-switching'), 260);
    }

    // Smooth slide/fade transition on bottom caption + tag
    if (originCap && originTag) {
      clearTimeout(captionTimer);
      originCap.classList.add('is-fading');
      originTag.classList.add('is-fading');
      captionTimer = setTimeout(() => {
        originCap.textContent = targetTab.dataset.originCap;
        originTag.textContent = targetTab.dataset.originTag;
        originCap.classList.remove('is-fading');
        originTag.classList.remove('is-fading');
      }, 190);
    }
  }

  const initialTab = document.querySelector('#originsSwitcher .origin-tab.active');
  if (initialTab) {
    requestAnimationFrame(() => moveIndicator(initialTab, true));
    window.addEventListener('resize', () => {
      const active = document.querySelector('#originsSwitcher .origin-tab.active');
      if (active) moveIndicator(active, true);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        const active = document.querySelector('#originsSwitcher .origin-tab.active');
        if (active) moveIndicator(active, true);
      });
    }
  }

  activateOriginGlobal = activateOrigin;

  function scrollToOriginCard(idx) {
    if (window.innerWidth < 1024) return;
    const card = Array.from(originCards).find((c) => c.dataset.originCard === idx);
    if (!card) return;
    isManualOriginScrolling = true;
    clearTimeout(manualOriginTimer);
    const offset = -Math.round(window.innerHeight * 0.32);
    if (lenisInstance) {
      lenisInstance.scrollTo(card, {
        offset,
        duration: 0.85,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
      });
    } else {
      const y = card.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
    manualOriginTimer = setTimeout(() => {
      isManualOriginScrolling = false;
    }, 920);
  }

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.originIdx;
      activateOrigin(idx);
      scrollToOriginCard(idx);
    });
  });

  // Reverse sync: clicking any right-side Origins card switches left photo + tab
  originCards.forEach((card) => {
    card.addEventListener('click', () => {
      const idx = card.dataset.originCard;
      activateOrigin(idx);
      scrollToOriginCard(idx);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const idx = card.dataset.originCard;
        activateOrigin(idx);
        scrollToOriginCard(idx);
      }
    });
  });

  const chronicleBar = document.getElementById('chronicleFilters');
  const chronicleInd = document.getElementById('chronicleIndicator');
  const filterBtns = document.querySelectorAll('#chronicleFilters .chronicle-tab');
  const rows = document.querySelectorAll('#timelineList .timeline-row');

  function moveChronicleIndicator(tabEl, instant = false) {
    if (!chronicleInd || !chronicleBar || !tabEl) return;
    if (instant) chronicleInd.style.transition = 'none';
    chronicleInd.style.width = `${tabEl.offsetWidth}px`;
    chronicleInd.style.transform = `translateX(${tabEl.offsetLeft}px)`;
    if (instant) {
      chronicleInd.getBoundingClientRect();
      chronicleInd.style.transition = '';
    }
  }

  const initialChronicleTab = document.querySelector('#chronicleFilters .chronicle-tab.active');
  if (initialChronicleTab) {
    requestAnimationFrame(() => moveChronicleIndicator(initialChronicleTab, true));
    window.addEventListener('resize', () => {
      const active = document.querySelector('#chronicleFilters .chronicle-tab.active');
      if (active) moveChronicleIndicator(active, true);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        const active = document.querySelector('#chronicleFilters .chronicle-tab.active');
        if (active) moveChronicleIndicator(active, true);
      });
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('active')) return;
      filterBtns.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('active', isCurrent);
        b.setAttribute('aria-selected', String(isCurrent));
      });
      moveChronicleIndicator(btn, false);

      const filter = btn.dataset.eraFilter;
      let visibleIdx = 0;
      rows.forEach((row) => {
        const show = filter === 'all' || row.dataset.era === filter;
        if (show) {
          row.classList.remove('is-hidden');
          row.classList.add('is-entering');
          const delay = visibleIdx * 48;
          visibleIdx++;
          setTimeout(() => {
            requestAnimationFrame(() => row.classList.remove('is-entering'));
          }, delay + 16);
        } else {
          row.classList.add('is-hidden');
          row.classList.remove('is-entering');
        }
      });
    });
  });
}

/* ==========================================================================
   6. DETAIL LIGHTBOX MODAL & ALL-16 COVERS INDEX MODAL
   ========================================================================== */
const detailModal = document.getElementById('detailModal');
const indexModal = document.getElementById('indexModal');
let currentModalIdx = 0;

function openDetailModal(id) {
  const idx = DISCOGRAPHY.findIndex((d) => d.id === id);
  if (idx === -1) return;
  currentModalIdx = idx;
  renderDetailModal();
  closeIndexModal();
  detailModal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  if (lenisInstance) lenisInstance.stop();
}

function renderDetailModal() {
  const item = DISCOGRAPHY[currentModalIdx];
  document.getElementById('modalCounter').textContent =
    `ARCHIVE ${String(currentModalIdx + 1).padStart(2, '0')} / ${DISCOGRAPHY.length}`;
  const img = document.getElementById('modalCoverImg');
  img.src = item.cover;
  img.alt = item.title;
  document.getElementById('modalEraBadge').textContent = `${item.eraLabel} ERA · ${item.type}`;
  document.getElementById('modalDateBadge').textContent = item.year;
  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalSubtitle').textContent = item.subtitle;
  document.getElementById('modalDesc').textContent = item.desc;
  document.getElementById('modalTracksText').textContent = item.tracks;
}

function closeDetailModal() {
  detailModal.classList.remove('is-open');
  if (!indexModal.classList.contains('is-open')) {
    document.body.style.overflow = '';
    if (lenisInstance) lenisInstance.start();
  }
}

function renderIndexGrid(filter = 'all') {
  const grid = document.getElementById('indexGrid');
  if (!grid) return;
  const list = filter === 'all' ? DISCOGRAPHY : DISCOGRAPHY.filter((d) => d.era === filter);
  grid.innerHTML = list
    .map(
      (item) => `
      <button type="button" class="index-thumb" data-open-id="${item.id}">
        <img src="${item.cover}" alt="${item.title}" loading="lazy" />
        <div class="index-thumb__name">${item.title}</div>
        <div class="index-thumb__meta">${item.eraLabel} · ${item.year}</div>
      </button>
    `
    )
    .join('');

  grid.querySelectorAll('[data-open-id]').forEach((btn) => {
    btn.addEventListener('click', () => openDetailModal(btn.dataset.openId));
  });
}

function openIndexModal() {
  closeDetailModal();
  renderIndexGrid('all');
  document.querySelectorAll('#indexFilterBar .riso-chip').forEach((b) => {
    b.classList.toggle('active', b.dataset.coverFilter === 'all');
  });
  indexModal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  if (lenisInstance) lenisInstance.stop();
}

function closeIndexModal() {
  indexModal.classList.remove('is-open');
  if (!detailModal.classList.contains('is-open')) {
    document.body.style.overflow = '';
    if (lenisInstance) lenisInstance.start();
  }
}

function initModals() {
  document.getElementById('closeDetailModal')?.addEventListener('click', closeDetailModal);
  document.getElementById('closeIndexModal')?.addEventListener('click', closeIndexModal);
  document.getElementById('openIndexBtn')?.addEventListener('click', openIndexModal);
  document.getElementById('floatingCta')?.addEventListener('click', openIndexModal);
  document.getElementById('modalOpenIndexBtn')?.addEventListener('click', openIndexModal);

  document.getElementById('modalPrevBtn')?.addEventListener('click', () => {
    currentModalIdx = (currentModalIdx - 1 + DISCOGRAPHY.length) % DISCOGRAPHY.length;
    renderDetailModal();
  });

  document.getElementById('modalNextBtn')?.addEventListener('click', () => {
    currentModalIdx = (currentModalIdx + 1) % DISCOGRAPHY.length;
    renderDetailModal();
  });

  detailModal?.addEventListener('click', (e) => {
    if (e.target === detailModal) closeDetailModal();
  });
  indexModal?.addEventListener('click', (e) => {
    if (e.target === indexModal) closeIndexModal();
  });

  document.querySelectorAll('#indexFilterBar [data-cover-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#indexFilterBar [data-cover-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderIndexGrid(btn.dataset.coverFilter);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDetailModal();
      closeIndexModal();
    } else if (detailModal.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') {
        currentModalIdx = (currentModalIdx - 1 + DISCOGRAPHY.length) % DISCOGRAPHY.length;
        renderDetailModal();
      } else if (e.key === 'ArrowRight') {
        currentModalIdx = (currentModalIdx + 1) % DISCOGRAPHY.length;
        renderDetailModal();
      }
    }
  });
}

/* ==========================================================================
   SIGNATURE STROKE-BY-STROKE ANIMATION (EXACT USER CORE JS)
   ========================================================================== */
function initKazeSignature() {
  const svg = document.getElementById("kazeSigSvg");
  const parallaxEl = document.getElementById("kazeSigParallax");
  if (!svg) return;

  const paths = Array.from(svg.querySelectorAll(".kaze-sig-stroke"));

  // 1. 逐笔书写动画（自动测量每笔长度，按笔顺依次写出）
  function playSignatureDraw() {
    let elapsed = 200; // 页面打开后稍顿 0.2 秒再落笔，更有呼吸感

    paths.forEach((path) => {
      const length = path.getTotalLength();
      const duration = Number(path.dataset.duration) || 400;

      // 先重置隐藏
      path.style.transition = "none";
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;

      // 强制浏览器刷新状态后，按顺序启动书写
      path.getBoundingClientRect();
      path.style.transition = `stroke-dashoffset ${duration}ms cubic-bezier(0.32, 0.04, 0.25, 1) ${elapsed}ms`;
      path.style.strokeDashoffset = "0";

      // 下一笔稍微衔接上一笔的尾声，写起来更流畅连贯
      elapsed += duration * 0.85;
    });
  }

  playSignatureDraw();

  // 2. 远景鼠标视差（仅在有鼠标的电脑端生效，移动幅度克制在 ±10px 内）
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
  if (!isTouchDevice && parallaxEl) {
    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;

    window.addEventListener("mousemove", (e) => {
      const normX = (e.clientX / window.innerWidth) - 0.5;
      const normY = (e.clientY / window.innerHeight) - 0.5;
      // 负号表示与鼠标反方向轻微挪动，制造远景景深
      targetX = -normX * 18;
      targetY = -normY * 14;
    });

    function updateParallax() {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      parallaxEl.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      requestAnimationFrame(updateParallax);
    }
    updateParallax();
  }
}

/* ==========================================================================
   BOOT
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initSmoothScrollAndAnchors();
  initKazeSignature();
  initHero3DRing();
  renderChapterGrids();
  updateTurntableUI();
  initOriginsAndTimeline();
  initScrollChoreography();
  initModals();
});
