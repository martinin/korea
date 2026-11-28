const activities = [
  {
    id: 'hikr', city: 'seoul', title: "Снять свой K-pop-клип", kind: "Студия HiKR Ground · 1–2 часа", rain: true,
    photo: "hikr.webp", alt: "Интерактивная площадка HiKR Ground с декорациями в виде зелёного леса",
    text: "Дочка выбирает трек и разучивает припев, папа берёт на себя камеру. На втором этаже есть сцены для съёмки. Можно заглянуть после прогулки по центру.",
    map: "하이커 그라운드",
  },
  {
    id: 'udo', city: 'jeju', title: "На пароме за арахисовым мороженым", kind: "Остров Удо · свободная суббота",
    photo: "udo.webp", alt: "Вид на остров Удо у восточного берега Чеджу",
    text: "Утром 12 июня сесть на паром в Сонсане. На Удо взять велосипеды, выбрать пляж и попробовать местное арахисовое мороженое. Время обратного парома уточните ещё на пристани.",
    map: "성산포항종합여객터미널",
  },
  {
    id: 'capsule', city: 'busan', title: 'Капсула над морем', kind: 'Побережье · полдня',
    photo: "capsule.webp", alt: "Капсула прибрежной железной дороги Пусана",
    text: 'Проехать в Sky Capsule от Мипхо до Чхонсапхо, затем сесть на пляжный поезд до Сонджона.',
    map: 'Haeundae Blueline Park Mipo Station 해운대 블루라인파크 미포정거장',
  },
  {
    id: 'clubd-oasis', city: 'busan', title: 'Аквапарк и горячие купели у моря', kind: 'CLUBD Oasis · полдня', rain: true,
    photo: 'haeundae-lct.jpg', alt: 'Башни Haeundae LCT, где находится CLUBD Oasis, вечером',
    text: 'После раздельных раздевалок встречаемся в открытых купелях Чхонсу-дан на пятом этаже. В воду можно вместе, в купальниках. Билет Water Park включает горки и купели, Spa — купели и сауну, Combo — все три зоны. Для аквапарка нужны головной убор и акваобувь.',
    map: '클럽디 오아시스',
    details: { url: 'https://clubdoasis.com/guide/en/charge', label: 'Билеты' },
  },
  {
    id: 'gravity', city: 'jeju', title: "Дочка за рулём, папа сзади", kind: "9.81 Park · полдня",
    photo: "981-park-jeju.png", alt: "Гравитационные карты на старте в 9.81 Park на Чеджу",
    details: { url: 'https://www.981park.com/board/117', label: 'Правила парка' },
    text: "В субботу 12 июня можно поменять паром на гравитационный карт. В режиме Junior ребёнок 10–13 лет ростом от 140 см рулит сам, взрослый едет сзади. Карт разгоняется под уклон без педали газа.",
    map: "9.81파크 제주",
  },
  {
    id: 'luge', city: 'busan', title: "Съехать с горы на люже", kind: "Skyline Luge · 2–3 часа",
    photo: "skyline-luge-busan.jpg", alt: "Тележки на извилистой трассе Skyline Luge в Пусане",
    details: { url: 'https://busan.skylineluge.kr/en/visiting-us/faqs/', label: 'Правила парка' },
    text: "Наверх — на кресельном подъёмнике. Вниз — каждый на своей тележке с рулём и тормозом. Самостоятельный спуск разрешают с 6 лет при росте от 110 см, допуск подтверждает инструктор. Удобно совместить с храмом Хэдон Ёнгунса.",
    map: "스카이라인루지 부산",
  },
  {
    id: 'seoulsky', city: 'seoul', title: "Встать над городом на 118-м этаже", kind: "Seoul Sky · 1–2 часа",
    photo: "seoulsky.webp", alt: "Озеро Сокчхон и парк Lotte World с высоты смотровой площадки Seoul Sky",
    text: "После Lotte World подняться на башню по соседству. Сначала найти озеро и аттракционы, на которых только что катались. Потом сделать шаг на стеклянный пол.",
    map: "롯데월드타워 서울스카이",
  },
  {
    id: 'palace', city: 'seoul', title: 'Дворец в ханбоках', kind: 'История · полдня',
    photo: "seoul.webp", alt: "Дворец Кёнбоккун в Сеуле на фоне горы Пугаксан",
    text: 'Взять ханбоки напрокат, пройтись по Кёнбоккуну и заглянуть в Инсадон пообедать.',
    map: 'Gyeongbokgung Palace 경복궁',
  },
  {
    id: 'maze', city: 'jeju', title: "Найти колокол в лабиринте", kind: "Кимнён · утро до созвонов",
    photo: "maze.webp", alt: "Парк-лабиринт Кимнён на Чеджу",
    text: "На входе отдаём карту дочке. Её задача — провести вас между высокими живыми изгородями до мостика и позвонить в колокол. Успеете вернуться к обеду в Хамдок.",
    map: "김녕미로공원",
  },
  {
    id: 'stone-park', city: 'jeju', title: 'Найти каменных дедушек Чеджу', kind: 'Jeju Stone Park · 2–3 часа',
    photo: 'jeju-stone-park.jpg', alt: 'Ряд каменных статуй тольхарубанов в парке камней на Чеджу',
    text: 'Пройти по лесной тропе к базальтовым тольхарубанам и выбрать самого забавного. Потом заглянуть в музей камня и посмотреть, как небо отражается в пруду Sky Pond. Подойдёт для ясного утра до созвонов.',
    map: '제주돌문화공원',
    details: { url: 'https://www.visitjeju.net/en/themtour/view?contentsid=CONT_000000000500547', label: 'О парке' },
  },
  {
    id: 'cablecar', city: 'busan', title: "Море под прозрачным полом", kind: "Канатная дорога Сондо · полдня",
    photo: "cablecar.webp", alt: "Канатная дорога и пешеходная набережная над морем у Сондо",
    text: "Взять кабину Crystal Cruise. Пока кабинка идёт через бухту, смотреть сквозь пол на воду и лодки. Назад можно проехать над морем ещё раз, а потом спуститься на набережную.",
    map: "송도해상케이블카 송도베이스테이션",
  },
  {
    id: 'river', city: 'seoul', title: 'Рамен с видом на реку', kind: 'Пикник · вечер',
    photo: "river.webp", alt: "Отдыхающие у воды в парке Ёыйдо на фоне сеульских небоскрёбов",
    text: 'Выбрать рамен в магазине у парка Ёыйдо и устроить пикник у Хана на закате.',
    map: 'Yeouido Hangang Park 여의도한강공원',
  },
  {
    id: 'seongsan', city: 'jeju', title: 'Вулкан Сонсан', kind: 'Природа · полдня',
    photo: "jeju.webp", alt: "Вулканический кратер Сонсан-Ильчхульбон со стороны моря",
    text: 'Подняться к кратеру над морем. Лучше оставить на ясное утро или свободную субботу.',
    map: 'Seongsan Ilchulbong 성산일출봉',
  },
  {
    id: 'temple', city: 'busan', title: 'Храм на скалах', kind: 'Побережье · 1–2 часа',
    photo: "temple.webp", alt: "Буддийский храм Хэдон Ёнгунса на скалистом побережье",
    text: 'Приехать утром в Хэдон Ёнгунса, спуститься к воде и пройти к храму по мосту над скалами.',
    map: 'Haedong Yonggungsa 해동용궁사',
  },
  {
    id: 'lotte', city: 'seoul', title: 'Lotte World', kind: 'Аттракционы · целый день', rain: true,
    photo: "lotte.webp", alt: "Аттракционы и светящиеся декорации под стеклянной крышей Lotte World",
    text: 'Американские горки, крытая часть Adventure и открытый остров Magic Island. В дождь можно остаться в крытой части.',
    map: 'Lotte World Adventure 롯데월드 어드벤처',
  },
  {
    id: 'aquaplanet', city: 'jeju', title: 'Океанариум Aqua Planet', kind: 'Океанариум · 2–3 часа', rain: true,
    photo: "aquaplanet.webp", alt: "Морские звёзды в бассейне океанариума Aqua Planet на Чеджу",
    text: 'Посмотреть на подводный мир Чеджу в большом аквариуме. Находится на востоке острова, рядом с Сонсаном.',
    map: 'Aqua Planet Jeju 아쿠아플라넷 제주',
  },
  {
    id: 'skywalk', city: 'busan', title: "Посмотреть под ноги на Орюкто", kind: "Стеклянный мостик · короткая прогулка",
    photo: "skywalk.webp", alt: "Стеклянная смотровая площадка Орюкто над морем",
    text: "Выйти по прозрачному настилу над скалами и посмотреть, как внизу разбиваются волны. Лучше поймать ясное утро и перед выездом проверить, открыт ли мостик.",
    map: "오륙도 스카이워크",
  },
  {
    id: 'seongsu', city: 'seoul', title: 'Кафе и магазины в Сёнсу', kind: 'Район · полдня',
    photo: "seongsu.webp", alt: "Здание с кофейней на улице района Сёнсу в Сеуле",
    text: 'Зайти в пару магазинов, выбрать самый красивый десерт и сделать снимки в фотобудке.',
    map: 'Seongsu Station 성수역',
  },
  {
    id: 'hamdeok', city: 'jeju', title: 'Бухта Хамдок и холм Соубон', kind: 'Море · 1–2 часа',
    photo: "hero.webp", alt: "Бирюзовая бухта Хамдока и холм Соубон на Чеджу",
    text: 'Начать с пляжа и подняться на холм вдоль бухты. Удобная прогулка до первого созвона.',
    map: 'Hamdeok Beach 함덕해수욕장',
  },
  {
    id: 'gwangalli', city: 'busan', title: 'Кваналли на закате', kind: 'Море · вечер',
    photo: "gwangalli.webp", alt: "Освещённый мост Кванан с пляжа Кваналли",
    text: 'Прогуляться по пляжу, взять что-нибудь вкусное и дождаться, когда зажгутся огни моста.',
    map: 'Gwangalli Beach 광안리해수욕장',
  },
  {
    id: 'hyeopjae', city: 'jeju', title: 'Белый песок Хёпчэ', kind: 'Море · полдня',
    photo: "hyeopjae.webp", alt: "Пляж Хёпчэ и прозрачная вода у берега Чеджу",
    text: 'Съездить на запад острова, погулять между пляжами Хёпчэ и Кымнын и посмотреть на остров Пияндо.',
    map: 'Hyeopjae Beach 협재해수욕장',
  },
  {
    id: 'busan-aquarium', city: 'busan', title: 'Океанариум у Хэундэ', kind: 'Океанариум · 1–2 часа', rain: true,
    photo: "busan-aquarium.webp", alt: "Рыба в океанариуме Пусана",
    text: 'Если над пляжем затянуло небо, зайти в SEA LIFE. Он прямо у набережной Хэундэ.',
    map: 'SEA LIFE Busan Aquarium 씨라이프 부산 아쿠아리움',
  },
  {
    id: 'maritime-museum', city: 'busan', title: 'Разобраться, как корабли находят путь', kind: 'Морской музей на Ёндо · 1–2 часа', rain: true,
    photo: 'busan-maritime-museum.jpg', alt: 'Стеклянное здание Национального морского музея на острове Ёндо в Пусане',
    text: 'На острове Ёндо можно рассмотреть модели кораблей и старинные приборы в зале навигации. На третьем этаже есть аквариум и морские медиаинсталляции. Удобный запасной план на дождь. По понедельникам музей обычно закрыт.',
    map: '국립해양박물관',
    details: { url: 'https://mmk.or.kr/mobile/eng/', label: 'Сайт музея' },
  },
  {
    id: 'gyeongju', city: 'busan', title: 'Один день в Кёнджу', kind: 'Поездка из Пусана · целый день',
    photo: "gyeongju.webp", alt: "Подсвеченный дворец Тонгун отражается в пруду Вольчи",
    text: 'Погулять по Хваннидан-гиль и остаться до вечера, чтобы увидеть отражение дворца Тонгун в пруду Вольчи.',
    map: 'Donggung Palace and Wolji Pond 동궁과 월지',
  },
];

const cityNames = { seoul: 'Сеул', jeju: 'Чеджу', busan: 'Пусан' };
const storageKey = 'korea-june-2027-favorites';
const activityIds = new Set(activities.map(activity => activity.id));
const list = document.getElementById('activity-list');
const status = document.getElementById('activity-status');
const savedToggle = document.getElementById('saved-toggle');
const savedCount = document.getElementById('saved-count');
const filterButtons = [...document.querySelectorAll('[data-filter]')];

let activeFilter = 'all';
let showSaved = false;
const favorites = readFavorites();

function readFavorites() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return new Set(Array.isArray(data) ? data.filter(id => activityIds.has(id)) : []);
  } catch {
    return new Set();
  }
}

function writeFavorites() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...favorites]));
  } catch {
    status.textContent = 'В этом браузере сохранение недоступно.';
  }
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function updateSaveButton(button, activity) {
  const saved = favorites.has(activity.id);
  button.setAttribute('aria-pressed', String(saved));
  button.setAttribute('aria-label', saved ? 'Убрать из плана — ' + activity.title : 'В мой план — ' + activity.title);
  button.textContent = saved ? '♥  В плане' : '♡  В мой план';
}

function createCard(activity) {
  const card = element('article', 'activity');
  card.dataset.city = activity.city;
  card.id = 'act-' + activity.id;
  if (activity.id === 'gyeongju') card.classList.add('activity-feature');

  if (activity.photo) {
    const picture = element('button', 'activity-picture');
    picture.type = 'button';
    picture.setAttribute('aria-label', 'Увеличить фото — ' + activity.title);
    picture.setAttribute('aria-haspopup', 'dialog');
    const photo = element('img');
    photo.src = 'media/' + activity.photo;
    photo.alt = activity.alt;
    photo.loading = 'lazy';
    const city = element('span', 'picture-city', cityNames[activity.city]);
    const enlarge = element('span', 'picture-expand', '⤢');
    enlarge.setAttribute('aria-hidden', 'true');
    picture.append(photo, city, enlarge);
    picture.addEventListener('click', () => openPhoto(activity));
    card.append(picture);
  } else {
    const pass = element('div', 'race-pass');
    pass.setAttribute('aria-hidden', 'true');
    pass.append(element('span', 'picture-city', cityNames[activity.city]), element('b', '', activity.lettering));
    card.append(pass);
  }

  const body = element('div', 'activity-body');
  body.append(element('p', 'activity-meta', activity.kind));
  body.append(element('h3', '', activity.title));
  body.append(element('p', 'activity-description', activity.text));
  const actions = element('div', 'activity-actions');
  const save = element('button', 'button save-activity');
  save.type = 'button';
  updateSaveButton(save, activity);
  save.addEventListener('click', () => {
    if (favorites.has(activity.id)) favorites.delete(activity.id);
    else favorites.add(activity.id);
    updateSaveButton(save, activity);
    updateList();
    writeFavorites();
    if (card.hidden) savedToggle.focus();
  });

  const mapLink = element('a', '', 'На карте');
  mapLink.href = 'https://map.naver.com/p/search/' + encodeURIComponent(activity.map.replace(/^[^가-힣]+ (?=[가-힣])/, ''));
  mapLink.setAttribute('aria-label', 'На карте — ' + activity.title);
  actions.append(save, mapLink);
  if (activity.details) {
    const details = element('a', '', activity.details.label);
    details.href = activity.details.url;
    actions.append(details);
  }
  body.append(actions);
  card.append(body);
  return card;
}

const cards = activities.map(activity => ({ activity, node: createCard(activity) }));
const empty = element('p', 'empty');
list.append(...cards.map(card => card.node), empty);

function matchesFilter(activity) {
  if (activeFilter === 'all') return true;
  if (activeFilter === 'rain') return activity.rain === true;
  return activity.city === activeFilter;
}

function updateList() {
  let visibleCount = 0;
  for (const { activity, node } of cards) {
    const visible = matchesFilter(activity) && (!showSaved || favorites.has(activity.id));
    node.hidden = !visible;
    if (visible) visibleCount += 1;
  }
  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === activeFilter));
  }
  savedToggle.setAttribute('aria-pressed', String(showSaved));
  savedCount.textContent = favorites.size;
  empty.hidden = visibleCount > 0;
  empty.textContent = favorites.size ? 'В этом разделе плана пока пусто.' : 'Пока пусто. Открой активности и нажми «В мой план» на любой карточке.';
  status.textContent = 'Найдено активностей: ' + visibleCount;
}

for (const button of filterButtons) {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    updateList();
  });
}

savedToggle.addEventListener('click', () => {
  showSaved = !showSaved;
  if (showSaved) activeFilter = 'all';
  updateList();
});

for (const link of document.querySelectorAll('[data-show-city]')) {
  link.addEventListener('click', () => {
    activeFilter = link.dataset.showCity;
    showSaved = false;
    updateList();
  });
}

updateList();

const viewer = document.getElementById('photo-viewer');
const viewerPhoto = document.getElementById('viewer-photo');
let gallery = [];
let slide = 0;

function displayPhoto() {
  const activity = gallery[slide];
  viewerPhoto.src = 'media/' + activity.photo;
  viewerPhoto.alt = activity.alt;
  document.getElementById('viewer-title').textContent = activity.title;
  document.getElementById('viewer-location').textContent = cityNames[activity.city] + ' · ' + (slide + 1) + ' из ' + gallery.length;
  viewer.querySelector('.viewer-controls').hidden = gallery.length < 2;
}

function openPhoto(activity) {
  gallery = cards.filter(card => !card.node.hidden && card.activity.photo).map(card => card.activity);
  slide = gallery.indexOf(activity);
  displayPhoto();
  viewer.showModal();
}

function changePhoto(step) {
  slide = (slide + step + gallery.length) % gallery.length;
  displayPhoto();
}

viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
for (const control of viewer.querySelectorAll('[data-step]')) {
  control.addEventListener('click', () => changePhoto(Number(control.dataset.step)));
}
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') changePhoto(1);
  if (event.key === 'ArrowLeft') changePhoto(-1);
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});

for (const postcard of document.querySelectorAll('.postcard')) {
  postcard.addEventListener('click', () => {
    activeFilter = 'all';
    showSaved = false;
    updateList();
  });
}
