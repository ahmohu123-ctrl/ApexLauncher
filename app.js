import * as THREE from './three.module.min.js';

/* ================= i18n ================= */
const I18N = {
  ar: {
    title: 'ApexLauncher — Apex Launcher: Minecraft launcher for Windows',
    desc: 'ApexLauncher (Apex Launcher) — لانشر ماين كرافت مفتوح المصدر للويندوز: أي نسخة Minecraft، مكتبة مودات من مودرينث، 5 لودرات، بروفايلات، وضع تركيز، وتحديث ذاتي. MIT.',
    'nav.features': 'المزايا',
    'nav.shots': 'صور البرنامج',
    'nav.warning': 'تحذير ويندوز',
    'nav.source': 'الرخصة',
    'hero.kicker': 'لانشر ماين كرافت برخصة MIT',
    'hero.lede': 'ApexLauncher (Apex Launcher) لانشر ويندوز خفيف بينزّل أي نسخة ماين كرافت ويشغّلها، ومعه مكتبة مودات من مودرينث، بروفايلات، ووضع تركيز. الرخصة MIT، والريبو على GitHub — الكود لسه مش منشور.',
    'hero.download': 'نزّل للويندوز',
    'hero.source': 'الريبو على GitHub',
    'hero.note': 'الملف مش موقّع رقميًا، فـ Windows ممكن يحذّر منه أول مرة. تحت إزاي تتأكد بنفسك إن اللي نزّلته هو نفسه اللي اتنشر.',
    'hero.hint': 'اسحب المكعب بالماوس أو بصّبعك',
    'fact.win': 'ويندوز 10 و 11',
    'fact.free': 'مجاني',
    'fact.size': 'حوالي 2 ميجا',
    'features.title': 'بيعمل إيه',
    'features.sub': 'كل حاجة محتاجها عشان تلعب بمودات، من غير ما تفتح عشر صفحات.',
    'f1.t': 'أي نسخة ماين كرافت',
    'f1.d': 'بينزّل النسخة من سيرفرات ماين كرافت الرسمية ويشغّلها — من غير كراك ولا نسخة معدّلة.',
    'f2.t': 'مكتبة مودات من مودرينث',
    'f2.d': 'مودات وشيدرز ومود باكات وريسورس باكات، مفلترة على نسخة البروفايل واللودر قبل ما تظهر — فمفيش مود مش متوافق في القايمة.',
    'f3.t': '5 لودرات',
    'f3.d': 'فانيلا، فابريك، فورج، نيو فورج، كويلت — تختار النسخة واللودر والرام في بروفايل واحد.',
    'f4.t': 'مودات أداء تلقائية',
    'f4.d': 'على فابريك بينزّل Sodium وLithium وFerriteCore وKrypton لوحده، عشان الفريمات تبقى أحسن من غير وجع دماغ.',
    'f5.t': 'وضع تركيز',
    'f5.d': 'بيقفل البرامج التقيلة اللي تختارها قبل اللعب، ويرجّعها تاني بعد ما تقفل اللعبة.',
    'f6.t': 'بروفايلات',
    'f6.d': 'كل بروفايل بنسخته ولودره ورامه. ولو مفيش بروفايل وقت التنزيل، بيعمل واحد لوحده ويكمّل.',
    'f7.t': 'تحديث ذاتي',
    'f7.d': 'بيشوف مانيfest التحديث، بينزّل النسخة الجديدة ويسطّبها لوحده، وبروفايلاتك وموداتك وعوالمك زي ما هي.',
    'f8.t': 'عربي وإنجليزي',
    'f8.d': 'الواجهة كلها عربي RTL بحروف متوصّلة صح، أو إنجليزي — من زرار واحد. ودخول مايكروسوفت بـ device code، يعني الباسورد مش بيعدّي من البرنامج.',
    'shots.title': 'شكل البرنامج',
    'shots.sub': 'صور من النسخة نفسها، مش موك أب.',
    's1': 'الشاشة الرئيسية بالعربي: اختار النسخة واللودر والرام واضغط تشغيل.',
    's2': 'مكتبة المودات: بحث، فلاتر، وأرقام تحميل حقيقية من مودرينث.',
    's3': 'قايمة النسخ: release وsnapshot، كل واحدة بتاريخها.',
    's4': 'نسخ فابريك لكل إصدار، تنزيل وتشغيل من نفس المكان.',
    's5': 'ونفس الشاشة بالإنجليزي.',
    'warn.title': 'ليه ويندوز بيحذّر؟',
    'warn.lead': 'الملف مش موقّع رقميًا (code signing). شهادة التوقيع بتتكلّف فلوس كل سنة، ولحد ما تتصرف، Windows SmartScreen والمتصفح بيحذّروا من أي exe جديد مش موقّع. التحذير معناه «إحنا مش عارفين مين عمل الملف» — وهو مش دليل إن الملف سليم، ولا دليل إنه خطر.',
    'warn.rule': 'متشغّلش أي ملف إنت مش متأكد منه — ولا ده. اتأكد الأول:',
    'warn.s1': 'قارن البصمة: SHA-256 للنسخة {v} هو <code>{hash}</code>',
    'warn.s2': 'في PowerShell اكتب: <code>Get-FileHash .\\{file} -Algorithm SHA256</code>',
    'warn.s3': 'لو البصمة مطابقة، يبقى الملف اللي معاك هو نفسه اللي اتنشر على GitHub. لو مش مطابقة، متشغّلوش.',
    'warn.s4': 'تقدر كمان ترفعه على VirusTotal وتشوف نتيجة كل محركات الحماية بنفسك.',
    'warn.s5': 'الرخصة MIT، ومفيش كود منشور على GitHub لحد دلوقتي — فالتأكد بيبقى بالهاش وبرفع الملف على VirusTotal.',
    'warn.limits': 'اللي إحنا متأكدين منه: البيلد مش موقّع رقميًا، والهاش بيثبت إن الملف اللي معاك هو نفسه اللي اتنشر، والمشروع برخصة MIT. اللي لسه مش مؤكد: التشغيل الفعلي على ويندوز — اللانشر اتطوّر واتجرّب على لينكس، ومثبّت ويندوز والاختصارات وتحميل الجافا متأكدين منهم من الكود ومن هيدر الـ PE، والتشغيل الحقيقي على ويندوز لسه محتاج تجربة من حد عنده ويندوز. والكود المصدري لسه مش منشور، فمفيش سورس تقراه دلوقتي.',
    'manifest.fail': 'أرقام النسخة مش متاحة دلوقتي — مش قادرين نقرا ملف التحديث من GitHub. افتح github.com/ahmohu123-ctrl/ApexLauncher/releases واقرا الهاش الرسمي بنفسك قبل ما تشغّل أي ملف.',
    'manifest.ziplink': 'صفحة الإصدارات',
    'preview.note': 'دي نسخة معاينة للتجربة. الموقع الرسمي على GitHub Pages: <a href="https://ahmohu123-ctrl.github.io/ApexLauncher/" style="color:#d9ffcc">ahmohu123-ctrl.github.io/ApexLauncher</a>',
    'src.title': 'الرخصة والريبو',
    'src.sub': 'المشروع برخصة MIT. اللي منشور على GitHub دلوقتي: الرخصة والـ README وملف التحديث — الكود لسه مش منشور.',
    'src.repo.t': 'الريبو',
    'src.repo.d': 'الريبو العام على GitHub — فيه الرخصة والـ README وملف التحديث اللي الصفحة بتقرا منه رقم النسخة والهاش.',
    'src.lic.t': 'الرخصة MIT',
    'src.lic.d': 'تقرا، تعدّل، تبني، وتوزّع — بشرط تحتفظ بنص الرخصة.',
    'src.rel.t': 'الإصدارات',
    'src.rel.d': 'كل نسخة وملاحظاتها على صفحة الإصدارات.',
    'src.tree.t': 'جوه الريبو',
    'src.tree.1': 'نص رخصة MIT',
    'src.tree.2': 'وصف المشروع وطريقة التسطيب',
    'src.tree.3': 'رقم آخر نسخة وهاشها ولينك التحميل',
    'src.note': 'ملحوظة: اللانشر مش تابع لـ Mojang ولا Microsoft، ومش بيوزّع أي ملفات من اللعبة — بينزّلها من سيرفرات ماين كرافت الرسمية على جهازك.',
    'end.title': 'جاهز تجرّبه؟',
    'end.sub': 'نزّل النسخة، قارن البصمة، وشغّل.',
    'end.btn': 'نزّل Apex Launcher',
    'foot.note': 'مشروع شخصي مفتوح المصدر برخصة MIT. مش تابع لـ Mojang ولا Microsoft.',
    'foot.releases': 'النسخ'
  },
  en: {
    title: 'ApexLauncher — Apex Launcher: Minecraft launcher for Windows',
    desc: 'ApexLauncher (Apex Launcher) is a free, open-source Minecraft launcher for Windows: any Minecraft version, a Modrinth mod library, five loaders, profiles, focus mode and self-update. MIT, source on GitHub.',
    'nav.features': 'Features',
    'nav.shots': 'Screenshots',
    'nav.warning': 'Windows warning',
    'nav.source': 'License',
    'hero.kicker': 'MIT-licensed Minecraft launcher',
    'hero.lede': 'ApexLauncher (Apex Launcher) is a light Windows launcher that downloads and runs any Minecraft version, with a mod library from Modrinth, profiles and focus mode. MIT licensed, and the repo is on GitHub — the code is not published yet.',
    'hero.download': 'Download for Windows',
    'hero.source': 'Repo on GitHub',
    'hero.note': 'The file is not code-signed, so Windows may warn you the first time. Below is how to check for yourself that the file you downloaded is the one that was published.',
    'hero.hint': 'Drag the block with your mouse or finger',
    'fact.win': 'Windows 10 / 11',
    'fact.free': 'Free',
    'fact.size': 'About 2 MB',
    'features.title': 'What it does',
    'features.sub': 'Everything you need to play with mods, without opening ten tabs.',
    'f1.t': 'Any Minecraft version',
    'f1.d': "Downloads the version from Minecraft's official servers and runs it — no crack, no patched build.",
    'f2.t': 'Mod library from Modrinth',
    'f2.d': 'Mods, shaders, modpacks and resource packs, filtered by the profile version and loader before they appear — nothing incompatible ever shows in the list.',
    'f3.t': 'Five loaders',
    'f3.d': 'Vanilla, Fabric, Forge, NeoForge, Quilt — version, loader and RAM live in one profile.',
    'f4.t': 'Automatic performance mods',
    'f4.d': 'On Fabric it installs Sodium, Lithium, FerriteCore and Krypton by itself, so framerates are better with no fuss.',
    'f5.t': 'Focus mode',
    'f5.d': 'Closes the heavy apps you pick before you play, and reopens them once the game closes.',
    'f6.t': 'Profiles',
    'f6.d': 'Each profile has its version, loader and memory. If none exists when you download something, one is created and the download carries on.',
    'f7.t': 'Self-update',
    'f7.d': 'Checks an update manifest, downloads the new build and installs it itself — profiles, mods and worlds stay as they are.',
    'f8.t': 'Arabic and English',
    'f8.d': 'The whole interface in Arabic with correct letter joining and RTL layout, or English — one button. Microsoft sign-in uses the device-code flow, so your password never passes through the app.',
    'shots.title': 'How it looks',
    'shots.sub': 'Screenshots from the build itself, not a mockup.',
    's1': 'Main screen in Arabic: pick the version, loader and RAM, then press play.',
    's2': 'Mod library: search, filters and real download numbers from Modrinth.',
    's3': 'Version list: releases and snapshots, each with its date.',
    's4': 'Fabric versions for every Minecraft release, download and play from the same place.',
    's5': 'And the same screen in English.',
    'warn.title': 'Why Windows warns',
    'warn.lead': 'The file is not code-signed. A signing certificate costs money every year, and until one is bought, Windows SmartScreen and browsers warn about any new unsigned exe. The warning means "we don\'t know who built this" — it is not evidence that the file is safe, and not evidence that it is harmful.',
    'warn.rule': "Don't run a file you are not sure about — this one included. Check first:",
    'warn.s1': 'Compare the hash: the SHA-256 for {v} is <code>{hash}</code>',
    'warn.s2': 'In PowerShell run: <code>Get-FileHash .\\{file} -Algorithm SHA256</code>',
    'warn.s3': "If the hash matches, the file you have is the same one published on GitHub. If it doesn't, don't run it.",
    'warn.s4': "You can also upload it to VirusTotal and read every engine's result yourself.",
    'warn.s5': 'The project is MIT licensed, and the code is not published on GitHub yet — so checking means the hash, and uploading the file to VirusTotal yourself.',
    'warn.limits': 'What is established: the build is not code-signed, the hash proves the file you have is the same one published, and the project is MIT licensed. What is not established yet: real execution on Windows — the launcher was developed and run on Linux, the Windows installer, shortcuts and Java download are verified from the code and the PE headers, and running it on Windows still needs someone with Windows to try it. The source code is not published yet, so there is no source to read today.',
    'manifest.fail': 'Version numbers are not available right now — the update file on GitHub could not be read. Open github.com/ahmohu123-ctrl/ApexLauncher/releases and read the official hash yourself before running anything.',
    'manifest.ziplink': 'Releases page',
    'preview.note': 'This is a preview copy. The official site is on GitHub Pages: <a href="https://ahmohu123-ctrl.github.io/ApexLauncher/" style="color:#d9ffcc">ahmohu123-ctrl.github.io/ApexLauncher</a>',
    'src.title': 'License and repo',
    'src.sub': 'The project is MIT licensed. What is on GitHub today: the licence, the README and the update manifest — the code is not published yet.',
    'src.repo.t': 'The repository',
    'src.repo.d': 'The public repo on GitHub — it holds the licence, the README and the update manifest the page reads the version and hash from.',
    'src.lic.t': 'MIT licence',
    'src.lic.d': 'Read, change, build and redistribute — keep the licence text.',
    'src.rel.t': 'Releases',
    'src.rel.d': 'Every version and its notes on the releases page.',
    'src.tree.t': 'Inside the repo',
    'src.tree.1': 'the MIT licence text',
    'src.tree.2': 'project description and install steps',
    'src.tree.3': 'latest version, hash and download link',
    'src.note': 'Note: the launcher is not affiliated with Mojang or Microsoft, and it ships no game files — it downloads them from Minecraft\u2019s official servers onto your machine.',
    'end.title': 'Ready to try it?',
    'end.sub': 'Download it, compare the hash, and run.',
    'end.btn': 'Download Apex Launcher',
    'foot.note': 'A personal open-source project under the MIT licence. Not affiliated with Mojang or Microsoft.',
    'foot.releases': 'Releases'
  }
};

const HTML_KEYS = new Set(['warn.s1', 'warn.s2', 'preview.note']);

/* ================= release manifest ================= */
/* Version, hash and download link come from update.json on main at load time,
   so the page can never show a hash that does not match releases/latest. */
const REPO = 'https://github.com/ahmohu123-ctrl/ApexLauncher';
const MANIFEST_URL = 'https://raw.githubusercontent.com/ahmohu123-ctrl/ApexLauncher/main/update.json';
let MANIFEST = null;

function manifestFileName() {
  if (!MANIFEST || !MANIFEST.url) return '';
  try {
    const parts = new URL(MANIFEST.url).pathname.split('/');
    return decodeURIComponent(parts[parts.length - 1] || '');
  } catch (e) {
    return '';
  }
}

function fmt(str) {
  if (str == null) return '';
  const v = MANIFEST && MANIFEST.version ? MANIFEST.version : '…';
  const h = MANIFEST && MANIFEST.sha256 ? MANIFEST.sha256 : '…';
  const f = manifestFileName() || '…';
  return str.replace(/\{v\}/g, v).replace(/\{hash\}/g, h).replace(/\{file\}/g, f);
}

function applyManifest() {
  const dict = I18N[document.documentElement.lang] || I18N.ar;
  const have = !!(MANIFEST && MANIFEST.version && MANIFEST.sha256);
  document.querySelectorAll('[data-manifest="ver"]').forEach((el) => {
    el.textContent = have ? 'v' + MANIFEST.version : '—';
  });
  const dlUrl = have && MANIFEST.url ? MANIFEST.url : REPO + '/releases/latest';
  ['downloadBtn', 'downloadBtn2'].forEach((id) => {
    const a = document.getElementById(id);
    if (a) a.href = dlUrl;
  });
  const step = document.getElementById('warnStep1');
  if (step) step.innerHTML = have ? fmt(dict['warn.s1']) : dict['manifest.fail'];
  /* the PowerShell line names the real release asset, so it comes from the manifest
     URL rather than being typed in; with no manifest there is no honest command to show */
  const step2 = document.getElementById('warnStep2');
  if (step2) {
    step2.hidden = !have || !manifestFileName();
    if (have && manifestFileName()) step2.innerHTML = fmt(dict['warn.s2']);
  }
  const ld = document.getElementById('ldjson');
  if (ld && have) {
    try {
      const data = JSON.parse(ld.textContent);
      data.softwareVersion = MANIFEST.version;
      if (MANIFEST.url) data.downloadUrl = MANIFEST.url;
      ld.textContent = JSON.stringify(data, null, 2);
    } catch (e) { /* leave the static copy alone */ }
  }
  const warn = document.getElementById('verWarn');
  if (warn) {
    warn.hidden = have;
    warn.textContent = have ? '' : dict['manifest.fail'];
  }
}

async function loadManifest() {
  try {
    const res = await fetch(MANIFEST_URL, { cache: 'no-store' });
    if (!res.ok) throw new Error('http ' + res.status);
    const data = await res.json();
    if (!data || !data.version || !data.sha256) throw new Error('bad manifest');
    MANIFEST = data;
  } catch (e) {
    MANIFEST = null;
  }
  applyManifest();
}
const langBtn = document.getElementById('langBtn');

function applyLang(lang) {
  const dict = I18N[lang];
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = dict.title;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', dict.desc);
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = dict[key];
    if (value == null) return;
    if (HTML_KEYS.has(key)) el.innerHTML = fmt(value);
    else el.textContent = fmt(value);
  });
  langBtn.textContent = lang === 'ar' ? 'EN' : 'عربي';
  langBtn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  try { localStorage.setItem('apex-lang', lang); } catch (e) { /* private mode */ }
  applyManifest();
}

let current = 'ar';
try {
  const saved = localStorage.getItem('apex-lang');
  if (saved === 'en' || saved === 'ar') current = saved;
} catch (e) { /* ignore */ }
applyLang(current);
loadManifest();

langBtn.addEventListener('click', () => {
  current = current === 'ar' ? 'en' : 'ar';
  applyLang(current);
});

/* ================= lightbox ================= */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
document.querySelectorAll('.gallery img').forEach((img) => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
  });
});
lightbox.addEventListener('click', () => lightbox.close());

/* ================= 3D block ================= */
const canvas = document.getElementById('cube');
const fallback = document.getElementById('cubeFallback');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function noiseTexture(base, spots, size = 16) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < spots; i++) {
    const x = Math.floor(Math.random() * size);
    const y = Math.floor(Math.random() * size);
    const shade = Math.random();
    ctx.fillStyle = shade < 0.33
      ? 'rgba(0,0,0,0.18)'
      : shade < 0.66
        ? 'rgba(255,255,255,0.12)'
        : 'rgba(0,0,0,0.08)';
    ctx.fillRect(x, y, 1, 1);
  }
  return c;
}

function grassSideTexture() {
  const size = 16;
  const c = noiseTexture('#8b6b45', 90, size);
  const ctx = c.getContext('2d');
  const greens = ['#6aa83c', '#5d9b3a', '#79b64a', '#4f8a30'];
  for (let x = 0; x < size; x++) {
    const depth = 3 + Math.floor(Math.random() * 3);
    for (let y = 0; y < depth; y++) {
      ctx.fillStyle = greens[Math.floor(Math.random() * greens.length)];
      ctx.fillRect(x, y, 1, 1);
    }
  }
  return c;
}

function toTexture(sourceCanvas) {
  const t = new THREE.CanvasTexture(sourceCanvas);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

let started = false;

function startCube() {
  if (started) return;
  started = true;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'low-power' });
  } catch (err) {
    canvas.style.display = 'none';
    fallback.hidden = false;
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 1.95, 5.9);
  camera.lookAt(0, 0, 0);

  const top = toTexture(noiseTexture('#5f9c3a', 110));
  const bottom = toTexture(noiseTexture('#8b6b45', 90));
  const sideA = toTexture(grassSideTexture());
  const sideB = toTexture(grassSideTexture());
  const sideC = toTexture(grassSideTexture());
  const sideD = toTexture(grassSideTexture());

  const materials = [
    new THREE.MeshLambertMaterial({ map: sideA }),
    new THREE.MeshLambertMaterial({ map: sideB }),
    new THREE.MeshLambertMaterial({ map: top }),
    new THREE.MeshLambertMaterial({ map: bottom }),
    new THREE.MeshLambertMaterial({ map: sideC }),
    new THREE.MeshLambertMaterial({ map: sideD })
  ];

  const block = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.7, 1.7), materials);
  const pivot = new THREE.Group();
  pivot.add(block);
  scene.add(pivot);

  scene.add(new THREE.AmbientLight(0xa9c58c, 1.15));
  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(3.2, 4.5, 3.4);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x6f9c4a, 0.55);
  fill.position.set(-3.5, -1.5, -2.5);
  scene.add(fill);

  // ground shadow patch (flat, subtle) so the block does not float in nothing
  const shadowGeo = new THREE.PlaneGeometry(3.0, 3.0);
  const shadowMat = new THREE.MeshBasicMaterial({ color: 0x0a0f09, transparent: true, opacity: 0.35 });
  const shadow = new THREE.Mesh(shadowGeo, shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.05;
  scene.add(shadow);

  let rotY = 0.68;
  let rotX = -0.06;
  let velY = reduceMotion ? 0 : 0.006;
  let velX = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let idle = 0;
  let visible = true;
  let pointerX = 0;
  let pointerY = 0;

  function resize() {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);

  const io = ('IntersectionObserver' in window)
    ? new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }, { threshold: 0.01 })
    : null;
  if (io) io.observe(canvas);

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    idle = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    rotY += dx * 0.011;
    rotX += dy * 0.008;
    rotX = Math.max(-1.1, Math.min(1.1, rotX));
    velY = dx * 0.011 * 0.7;
    velX = dy * 0.008 * 0.5;
    idle = 0;
  });

  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    if (e && e.pointerId != null && canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
  }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', endDrag);

  const clock = new THREE.Clock();

  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const step = dt * 60;

    if (!dragging) {
      idle += dt;
      rotY += velY * step;
      rotX += velX * step;
      velY *= Math.pow(0.94, step);
      velX *= Math.pow(0.90, step);
      if (!reduceMotion) {
        rotY += 0.0022 * step;                    // gentle constant drift
        const targetX = -0.06 + pointerY * 0.14;  // soft parallax with the pointer
        rotX += (targetX - rotX) * 0.02 * step;
      }
    }

    pivot.rotation.y = rotY;
    pivot.rotation.x = rotX;
    pivot.position.y = reduceMotion ? 0 : Math.sin(clock.elapsedTime * 0.9) * 0.06;

    renderer.render(scene, camera);
  }
  frame();
}

// only build the WebGL scene when the hero is on screen (and skip it entirely on data-saver)
const reduceData = navigator.connection && navigator.connection.saveData;
if (reduceData) {
  canvas.style.display = 'none';
  fallback.hidden = false;
} else if ('IntersectionObserver' in window) {
  const starter = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      starter.disconnect();
      startCube();
    }
  }, { rootMargin: '150px' });
  starter.observe(canvas);
} else {
  startCube();
}
