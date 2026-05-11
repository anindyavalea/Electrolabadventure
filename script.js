/* ═══════════════════════════════════════════════════════════
   ELECTROLAB ADVENTURE — script.js
   SMA Kelas XI IPA | Larutan Elektrolit & Non Elektrolit
═══════════════════════════════════════════════════════════ */

'use strict';

// ══════════════════════════════════════════════════════════
// QUESTION BANK — 25 soal terstruktur per level
// ══════════════════════════════════════════════════════════
const QUESTION_BANK = {
  1: [ // LEVEL 1: PENGENALAN
    {
      text: 'Larutan manakah yang dapat menghantarkan arus listrik?',
      options: ['NaCl (garam dapur)', 'Gula (sukrosa)', 'Alkohol (etanol)', 'Minyak goreng'],
      answer: 0, type: 'kuat',
      substance: 'NaCl',
      explanation: '✅ NaCl (garam dapur) adalah elektrolit kuat yang terionisasi sempurna: NaCl → Na⁺ + Cl⁻. Ion-ion ini dapat menghantarkan arus listrik.'
    },
    {
      text: 'Zat berikut yang bukan elektrolit adalah...',
      options: ['HCl', 'NaOH', 'C₆H₁₂O₆ (glukosa)', 'MgCl₂'],
      answer: 2, type: 'non',
      substance: 'C₆H₁₂O₆',
      explanation: '✅ Glukosa (C₆H₁₂O₆) adalah non elektrolit. Ia tidak terionisasi dalam air sehingga tidak dapat menghantarkan listrik.'
    },
    {
      text: 'Lampu pada rangkaian uji elektrolit menyala TERANG jika dicelup ke larutan...',
      options: ['Larutan gula', 'Larutan asam klorida (HCl)', 'Air murni', 'Larutan alkohol'],
      answer: 1, type: 'kuat',
      substance: 'HCl',
      explanation: '✅ HCl adalah elektrolit kuat. Dalam air, HCl terionisasi sempurna: HCl → H⁺ + Cl⁻, menghasilkan banyak ion sehingga lampu terang.'
    },
    {
      text: 'Syarat suatu larutan dapat menghantarkan listrik adalah...',
      options: ['Mengandung ion bebas', 'Berwarna jernih', 'Terasa asin', 'Memiliki pH 7'],
      answer: 0, type: 'kuat',
      substance: '?',
      explanation: '✅ Larutan dapat menghantarkan listrik karena mengandung ion-ion bebas yang bergerak membawa muatan listrik.'
    },
    {
      text: 'Air murni (H₂O) termasuk...',
      options: ['Elektrolit kuat', 'Elektrolit lemah', 'Non elektrolit', 'Elektrolit sangat kuat'],
      answer: 2, type: 'non',
      substance: 'H₂O',
      explanation: '✅ Air murni termasuk non elektrolit karena hanya sedikit sekali yang terionisasi (Kw sangat kecil), sehingga praktis tidak menghantarkan listrik.'
    },
  ],
  2: [ // LEVEL 2: KLASIFIKASI
    {
      text: 'H₂SO₄ (asam sulfat) termasuk...',
      options: ['Non elektrolit', 'Elektrolit lemah', 'Elektrolit kuat', 'Bukan larutan'],
      answer: 2, type: 'kuat',
      substance: 'H₂SO₄',
      explanation: '✅ H₂SO₄ adalah elektrolit kuat (asam kuat diprotic). Terionisasi hampir sempurna: H₂SO₄ → 2H⁺ + SO₄²⁻'
    },
    {
      text: 'CH₃COOH (asam asetat/cuka) termasuk...',
      options: ['Elektrolit kuat', 'Non elektrolit', 'Elektrolit lemah', 'Bukan asam'],
      answer: 2, type: 'lemah',
      substance: 'CH₃COOH',
      explanation: '✅ CH₃COOH adalah elektrolit lemah (asam lemah). Hanya sebagian kecil yang terionisasi: CH₃COOH ⇌ CH₃COO⁻ + H⁺'
    },
    {
      text: 'Pasangan elektrolit kuat yang tepat adalah...',
      options: ['HCN dan NH₃', 'NaCl dan KOH', 'CH₃COOH dan HF', 'Glukosa dan urea'],
      answer: 1, type: 'kuat',
      substance: 'NaCl & KOH',
      explanation: '✅ NaCl dan KOH keduanya terionisasi sempurna dalam air. NaCl → Na⁺ + Cl⁻; KOH → K⁺ + OH⁻'
    },
    {
      text: 'NH₃ (amonia) dalam air tergolong...',
      options: ['Non elektrolit', 'Elektrolit kuat', 'Elektrolit lemah', 'Asam kuat'],
      answer: 2, type: 'lemah',
      substance: 'NH₃',
      explanation: '✅ NH₃ adalah basa lemah (elektrolit lemah). Sebagian kecil bereaksi: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻'
    },
    {
      text: 'Urea (CO(NH₂)₂) dalam air bersifat...',
      options: ['Elektrolit kuat', 'Elektrolit lemah', 'Non elektrolit', 'Basa kuat'],
      answer: 2, type: 'non',
      substance: 'CO(NH₂)₂',
      explanation: '✅ Urea adalah non elektrolit. Meskipun mengandung N, urea tidak terionisasi dalam air sehingga tidak menghantarkan listrik.'
    },
    {
      text: 'NaOH (natrium hidroksida) termasuk...',
      options: ['Elektrolit lemah', 'Non elektrolit', 'Elektrolit kuat', 'Asam lemah'],
      answer: 2, type: 'kuat',
      substance: 'NaOH',
      explanation: '✅ NaOH adalah basa kuat (elektrolit kuat). Terionisasi sempurna: NaOH → Na⁺ + OH⁻'
    },
    {
      text: 'HF (asam fluorida) tergolong...',
      options: ['Elektrolit kuat', 'Elektrolit lemah', 'Non elektrolit', 'Basa kuat'],
      answer: 1, type: 'lemah',
      substance: 'HF',
      explanation: '✅ HF adalah asam lemah (elektrolit lemah) meski F adalah halogen paling elektronegatif. HF ⇌ H⁺ + F⁻ dengan derajat ionisasi rendah.'
    },
  ],
  3: [ // LEVEL 3: DAYA HANTAR LISTRIK
    {
      text: 'Semakin banyak ion dalam larutan, maka daya hantar listrik...',
      options: ['Semakin lemah', 'Tidak berpengaruh', 'Semakin kuat', 'Tetap sama'],
      answer: 2, type: 'kuat',
      substance: '⚡',
      explanation: '✅ Semakin banyak ion bebas → semakin banyak pembawa muatan → arus listrik semakin besar → daya hantar listrik semakin kuat.'
    },
    {
      text: 'Derajat ionisasi (α) elektrolit kuat adalah...',
      options: ['α = 0', '0 < α < 1', 'α = 1', 'α > 1'],
      answer: 2, type: 'kuat',
      substance: 'α = 1',
      explanation: '✅ Elektrolit kuat memiliki α = 1, artinya terionisasi 100% dalam air. Semua molekul berubah menjadi ion.'
    },
    {
      text: 'Lampu menyala REDUP pada uji elektrolit menandakan larutan tersebut...',
      options: ['Elektrolit kuat', 'Non elektrolit', 'Elektrolit lemah', 'Air murni'],
      answer: 2, type: 'lemah',
      substance: '💡 redup',
      explanation: '✅ Lampu redup → ion sedikit → terionisasi sebagian → ciri khas elektrolit lemah. Contoh: CH₃COOH, HF, NH₃.'
    },
    {
      text: 'Berikut yang merupakan elektrolit lemah adalah...',
      options: ['HCl', 'NaCl', 'HCN', 'KOH'],
      answer: 2, type: 'lemah',
      substance: 'HCN',
      explanation: '✅ HCN (asam sianida) adalah asam lemah dengan derajat ionisasi kecil: HCN ⇌ H⁺ + CN⁻. Tergolong elektrolit lemah.'
    },
    {
      text: 'Pernyataan berikut yang BENAR tentang non elektrolit adalah...',
      options: [
        'Terionisasi sempurna dalam air',
        'Dapat menghantarkan listrik',
        'Tidak menghasilkan ion dalam larutan',
        'Memiliki α = 1'
      ],
      answer: 2, type: 'non',
      substance: '🚫',
      explanation: '✅ Non elektrolit tidak menghasilkan ion dalam larutan, sehingga tidak dapat menghantarkan arus listrik. Contoh: gula, urea, etanol.'
    },
    {
      text: 'H₃PO₄ (asam fosfat) dalam air tergolong...',
      options: ['Non elektrolit', 'Elektrolit kuat', 'Elektrolit lemah', 'Basa kuat'],
      answer: 2, type: 'lemah',
      substance: 'H₃PO₄',
      explanation: '✅ H₃PO₄ adalah asam lemah (elektrolit lemah). Terionisasi sebagian: H₃PO₄ ⇌ H⁺ + H₂PO₄⁻ dengan Ka kecil.'
    },
  ],
  4: [ // LEVEL 4: SPEED CHALLENGE (lebih cepat = lebih baik)
    {
      text: '⚡ HNO₃ (asam nitrat)?',
      options: ['Kuat ⚡', 'Lemah 💡', 'Non ❌', 'Netral 💧'],
      answer: 0, type: 'kuat',
      substance: 'HNO₃',
      explanation: '✅ HNO₃ adalah asam kuat (elektrolit kuat). Terionisasi sempurna: HNO₃ → H⁺ + NO₃⁻'
    },
    {
      text: '⚡ Etanol (C₂H₅OH)?',
      options: ['Kuat ⚡', 'Lemah 💡', 'Non ❌', 'Basa 🔵'],
      answer: 2, type: 'non',
      substance: 'C₂H₅OH',
      explanation: '✅ Etanol adalah non elektrolit. Tidak terionisasi dalam air, lampu tidak menyala.'
    },
    {
      text: '⚡ KCl (kalium klorida)?',
      options: ['Non ❌', 'Lemah 💡', 'Kuat ⚡', 'Asam 🔴'],
      answer: 2, type: 'kuat',
      substance: 'KCl',
      explanation: '✅ KCl adalah garam kuat (elektrolit kuat). KCl → K⁺ + Cl⁻ sempurna.'
    },
    {
      text: '⚡ HCOOH (asam format)?',
      options: ['Kuat ⚡', 'Non ❌', 'Lemah 💡', 'Basa 🔵'],
      answer: 2, type: 'lemah',
      substance: 'HCOOH',
      explanation: '✅ HCOOH (asam format) adalah asam lemah (elektrolit lemah). HCOOH ⇌ H⁺ + HCOO⁻'
    },
    {
      text: '⚡ Al₂(SO₄)₃?',
      options: ['Lemah 💡', 'Non ❌', 'Kuat ⚡', 'Netral 💧'],
      answer: 2, type: 'kuat',
      substance: 'Al₂(SO₄)₃',
      explanation: '✅ Al₂(SO₄)₃ adalah garam kuat (elektrolit kuat). Terionisasi sempurna menghasilkan ion Al³⁺ dan SO₄²⁻.'
    },
    {
      text: '⚡ Larutan gula (sukrosa)?',
      options: ['Kuat ⚡', 'Lemah 💡', 'Non ❌', 'Asam 🔴'],
      answer: 2, type: 'non',
      substance: 'C₁₂H₂₂O₁₁',
      explanation: '✅ Sukrosa (gula) adalah non elektrolit karena tidak terionisasi dalam air. Lampu tidak menyala.'
    },
  ]
};

// Mini Game 1 soal bank
const MG1_QUESTIONS = [
  { zat: 'NaCl',       type: 'kuat',  hint: 'Garam dapur',        expl: 'Garam kuat → terionisasi sempurna → elektrolit kuat' },
  { zat: 'C₆H₁₂O₆',  type: 'non',   hint: 'Glukosa',            expl: 'Senyawa organik non-ionik → non elektrolit' },
  { zat: 'HCl',        type: 'kuat',  hint: 'Asam klorida',       expl: 'Asam kuat → terionisasi sempurna → elektrolit kuat' },
  { zat: 'CH₃COOH',   type: 'lemah', hint: 'Asam asetat/cuka',   expl: 'Asam lemah → terionisasi sebagian → elektrolit lemah' },
  { zat: 'NaOH',       type: 'kuat',  hint: 'Natrium hidroksida', expl: 'Basa kuat → terionisasi sempurna → elektrolit kuat' },
  { zat: 'NH₃',        type: 'lemah', hint: 'Amonia',             expl: 'Basa lemah → terionisasi sebagian → elektrolit lemah' },
  { zat: 'C₂H₅OH',    type: 'non',   hint: 'Etanol/alkohol',     expl: 'Senyawa organik → tidak terionisasi → non elektrolit' },
  { zat: 'H₂SO₄',     type: 'kuat',  hint: 'Asam sulfat',        expl: 'Asam kuat diprotic → elektrolit kuat' },
  { zat: 'HF',         type: 'lemah', hint: 'Asam fluorida',      expl: 'Asam lemah → terionisasi sebagian → elektrolit lemah' },
  { zat: 'CO(NH₂)₂',  type: 'non',   hint: 'Urea',               expl: 'Senyawa organik → tidak terionisasi → non elektrolit' },
  { zat: 'KNO₃',      type: 'kuat',  hint: 'Kalium nitrat',      expl: 'Garam kuat → elektrolit kuat' },
  { zat: 'HCN',        type: 'lemah', hint: 'Asam sianida',       expl: 'Asam lemah → elektrolit lemah' },
];

// Materi detail content
const MATERI_DETAIL = {
  'elektrolit-kuat': `
    <h3 class="materi-detail-title">⚡ Elektrolit Kuat</h3>
    <div class="materi-detail-body">
      <p>Elektrolit kuat adalah zat yang <span class="ek">terionisasi sempurna</span> dalam pelarut air (derajat ionisasi α = 1).</p>
      <div class="formula">NaCl(aq) → Na⁺(aq) + Cl⁻(aq) <br> (→ menunjukkan ionisasi sempurna)</div>
      <p><b>Ciri-ciri:</b></p>
      <ul>
        <li>Lampu menyala <b>terang</b> pada uji elektrolit</li>
        <li>Derajat ionisasi (α) = 1 atau mendekati 1</li>
        <li>Menghasilkan banyak ion bebas</li>
        <li>Daya hantar listrik tinggi</li>
      </ul>
      <p><b>Contoh:</b></p>
      <ul>
        <li><span class="ek">Asam kuat:</span> HCl, HBr, HI, HNO₃, H₂SO₄, HClO₄</li>
        <li><span class="ek">Basa kuat:</span> NaOH, KOH, Ba(OH)₂, Ca(OH)₂</li>
        <li><span class="ek">Garam:</span> NaCl, KCl, KNO₃, Na₂SO₄</li>
      </ul>
    </div>`,
  'elektrolit-lemah': `
    <h3 class="materi-detail-title">💡 Elektrolit Lemah</h3>
    <div class="materi-detail-body">
      <p>Elektrolit lemah adalah zat yang <span class="em">terionisasi sebagian</span> dalam air (0 < α < 1).</p>
      <div class="formula">CH₃COOH(aq) ⇌ CH₃COO⁻(aq) + H⁺(aq) <br> (⇌ menunjukkan kesetimbangan/ionisasi sebagian)</div>
      <p><b>Ciri-ciri:</b></p>
      <ul>
        <li>Lampu menyala <b>redup</b> pada uji elektrolit</li>
        <li>0 &lt; α &lt; 1 (terionisasi sebagian)</li>
        <li>Ada campuran molekul dan ion dalam larutan</li>
        <li>Daya hantar listrik rendah</li>
      </ul>
      <p><b>Contoh:</b></p>
      <ul>
        <li><span class="em">Asam lemah:</span> CH₃COOH, HF, HCN, H₃PO₄, HCOOH</li>
        <li><span class="em">Basa lemah:</span> NH₃(aq), Fe(OH)₂, Al(OH)₃</li>
      </ul>
    </div>`,
  'non-elektrolit': `
    <h3 class="materi-detail-title">🚫 Non Elektrolit</h3>
    <div class="materi-detail-body">
      <p>Non elektrolit adalah zat yang <span class="ne">tidak terionisasi sama sekali</span> dalam air (α = 0).</p>
      <div class="formula">C₆H₁₂O₆(aq) → C₆H₁₂O₆(aq) <br> (tidak menghasilkan ion)</div>
      <p><b>Ciri-ciri:</b></p>
      <ul>
        <li>Lampu <b>tidak menyala</b> pada uji elektrolit</li>
        <li>Derajat ionisasi (α) = 0</li>
        <li>Tidak menghasilkan ion dalam larutan</li>
        <li>Tidak dapat menghantarkan listrik</li>
      </ul>
      <p><b>Contoh:</b></p>
      <ul>
        <li><span class="ne">Senyawa organik:</span> Gula (C₁₂H₂₂O₁₁), glukosa, urea, etanol (C₂H₅OH)</li>
        <li><span class="ne">Senyawa polar non-ionik:</span> Air murni</li>
      </ul>
    </div>`,
  'uji-daya': `
    <h3 class="materi-detail-title">🔬 Uji Daya Hantar Listrik</h3>
    <div class="materi-detail-body">
      <p>Uji daya hantar listrik dilakukan untuk menentukan jenis larutan elektrolit.</p>
      <p><b>Alat yang digunakan:</b></p>
      <ul>
        <li>Baterai atau sumber arus listrik</li>
        <li>Kabel penghubung</li>
        <li>Lampu indikator</li>
        <li>Elektroda (batang karbon/platina)</li>
        <li>Gelas kimia berisi larutan uji</li>
      </ul>
      <p><b>Cara kerja:</b></p>
      <ul>
        <li>Celupkan elektroda ke dalam larutan</li>
        <li>Hubungkan dengan sumber listrik dan lampu</li>
        <li>Amati nyala lampu dan gelembung gas pada elektroda</li>
      </ul>
      <p><b>Interpretasi hasil:</b></p>
      <ul>
        <li>⚡ <span class="ek">Lampu terang + gelembung banyak</span> = Elektrolit kuat</li>
        <li>💡 <span class="em">Lampu redup + sedikit gelembung</span> = Elektrolit lemah</li>
        <li>🚫 <span class="ne">Lampu mati + tidak ada gelembung</span> = Non elektrolit</li>
      </ul>
    </div>`
};

// ══════════════════════════════════════════════════════════
// AUDIO ENGINE (Web Audio API)
// ══════════════════════════════════════════════════════════
const Audio = (() => {
  let ctx = null;

  function getCtx() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    return ctx;
  }

  function beep(freq = 440, dur = 0.15, type = 'sine', vol = 0.3) {
    try {
      const c = getCtx();
      const osc  = c.createOscillator();
      const gain = c.createGain();
      osc.connect(gain); gain.connect(c.destination);
      osc.type = type; osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
      osc.start(); osc.stop(c.currentTime + dur);
    } catch(e) {}
  }

  return {
    click:   () => beep(800, 0.08, 'sine', 0.2),
    correct: () => { beep(523, 0.1); setTimeout(() => beep(659, 0.1), 120); setTimeout(() => beep(784, 0.15), 240); },
    wrong:   () => { beep(300, 0.1, 'sawtooth', 0.3); setTimeout(() => beep(250, 0.15, 'sawtooth', 0.3), 150); },
    levelUp: () => {
      [523,659,784,1047].forEach((f,i) => setTimeout(() => beep(f, 0.15), i*150));
    },
    tick:    () => beep(1000, 0.05, 'square', 0.1),
    badge:   () => [784,880,1047,1175,1568].forEach((f,i) => setTimeout(() => beep(f, 0.2), i*100)),
  };
})();

// ══════════════════════════════════════════════════════════
// BACKGROUND PARTICLE CANVAS
// ══════════════════════════════════════════════════════════
const BgCanvas = (() => {
  const canvas = document.getElementById('bgCanvas');
  const ctx    = canvas.getContext('2d');
  let   particles = [];
  let   animId;

  const COLORS = ['#00c8ff', '#a855f7', '#06b6d4', '#7c3aed'];

  function Particle() {
    this.x    = Math.random() * canvas.width;
    this.y    = Math.random() * canvas.height;
    this.r    = Math.random() * 1.8 + 0.3;
    this.vx   = (Math.random() - 0.5) * 0.4;
    this.vy   = (Math.random() - 0.5) * 0.4;
    this.col  = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.life = Math.random();
    this.dLife= Math.random() * 0.005 + 0.002;
  }
  Particle.prototype.update = function() {
    this.x += this.vx; this.y += this.vy;
    this.life += this.dLife;
    if (this.life > 1) { this.life = 0; this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height; }
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  };

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function init() {
    resize();
    particles = Array.from({ length: 80 }, () => new Particle());
    window.addEventListener('resize', resize);
    render();
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      const alpha = Math.sin(p.life * Math.PI) * 0.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.col + Math.floor(alpha * 255).toString(16).padStart(2,'0');
      ctx.fill();
    });
    // Draw faint connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx*dx + dy*dy);
        if (d < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,200,255,${(1 - d/100) * 0.08})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    animId = requestAnimationFrame(render);
  }

  return { init };
})();

// ══════════════════════════════════════════════════════════
// LOCAL STORAGE HELPERS
// ══════════════════════════════════════════════════════════
const Store = {
  get: (k, def = null) => {
    try { const v = localStorage.getItem('electrolab_' + k); return v !== null ? JSON.parse(v) : def; }
    catch(e) { return def; }
  },
  set: (k, v) => {
    try { localStorage.setItem('electrolab_' + k, JSON.stringify(v)); } catch(e) {}
  },
  save() {
    const data = {
      playerName:   Game.state.playerName,
      totalScore:   Game.state.totalScore,
      levelStars:   Game.state.levelStars,
      badges:       Game.state.badges,
      savedAt:      Date.now()
    };
    Store.set('progress', data);
  },
  load() {
    return Store.get('progress', null);
  }
};

// ══════════════════════════════════════════════════════════
// TOAST
// ══════════════════════════════════════════════════════════
function showToast(msg, duration = 2500) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.add('hidden'), duration);
}

// ══════════════════════════════════════════════════════════
// MAIN GAME CONTROLLER
// ══════════════════════════════════════════════════════════
const Game = (() => {
  const state = {
    playerName:   'Ilmuwan',
    totalScore:   0,
    levelStars:   { 1: 0, 2: 0, 3: 0, 4: 0 },
    badges:       [],
    currentLevel: 1,
    score:        0,
    hearts:       3,
    currentQ:     0,
    questions:    [],
    timer:        30,
    timerInterval: null,
    paused:       false,
    maxTime:      30,
  };

  // ─── SCREEN MANAGEMENT ───────────────────────
  function showScreen(id) {
    Audio.click();
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const scr = document.getElementById(id);
    if (scr) scr.classList.add('active');
    if (id === 'screen-levelselect') refreshLevelSelect();
    if (id === 'screen-leaderboard') Leaderboard.render('all');
  }

  function refreshLevelSelect() {
    document.getElementById('player-name-display').textContent = state.playerName;
    document.getElementById('total-score-display').textContent = state.totalScore;
    // Update stars per level
    [1,2,3,4].forEach(lv => {
      const stars = state.levelStars[lv] || 0;
      const el = document.getElementById(`stars-lv${lv}`);
      if (el) el.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    });
    // Unlock logic
    [2,3,4].forEach(lv => {
      const card = document.getElementById(`lv${lv}-card`);
      if (!card) return;
      const prevStars = state.levelStars[lv-1] || 0;
      if (prevStars === 0) {
        card.style.opacity = '0.45';
        card.style.pointerEvents = 'none';
        card.title = `Selesaikan Level ${lv-1} untuk membuka level ini`;
      } else {
        card.style.opacity = '1';
        card.style.pointerEvents = 'auto';
        card.title = '';
      }
    });
  }

  // ─── GAME START ──────────────────────────────
  function startGame() {
    Audio.click();
    // Check if first time
    const saved = Store.load();
    if (saved) {
      Object.assign(state, {
        playerName: saved.playerName,
        totalScore: saved.totalScore,
        levelStars: saved.levelStars,
        badges:     saved.badges || []
      });
      showScreen('screen-levelselect');
    } else {
      showScreen('screen-nameInput');
    }
  }

  function confirmName() {
    Audio.click();
    const input = document.getElementById('player-name-input');
    const name  = input.value.trim() || 'Ilmuwan';
    state.playerName = name;
    Store.save();
    showScreen('screen-levelselect');
  }

  // ─── LEVEL SELECT ─────────────────────────────
  function selectLevel(lv) {
    Audio.click();
    if ([2,3,4].includes(lv) && (state.levelStars[lv-1] || 0) === 0) {
      showToast(`⚠️ Selesaikan Level ${lv-1} dulu!`);
      return;
    }
    state.currentLevel = lv;
    state.maxTime = lv === 4 ? 15 : (lv === 3 ? 25 : 30);
    initQuiz(lv);
  }

  // ─── QUIZ INIT ───────────────────────────────
  function initQuiz(lv) {
    const pool = [...QUESTION_BANK[lv]];
    // Shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    state.questions  = pool.slice(0, Math.min(5, pool.length));
    state.currentQ   = 0;
    state.score      = 0;
    state.hearts     = 3;
    state.paused     = false;

    showScreen('screen-gameplay');
    document.getElementById('hud-level').textContent = lv;
    renderHearts();
    renderQuestion();
    startTimer();
  }

  // ─── QUESTION RENDER ─────────────────────────
  function renderQuestion() {
    const q  = state.questions[state.currentQ];
    const qi = state.currentQ + 1;
    const qt = state.questions.length;

    document.getElementById('q-number').textContent  = `Soal ${qi} dari ${qt}`;
    document.getElementById('q-text').textContent    = q.text;
    document.getElementById('hud-score').textContent = state.score;
    document.getElementById('progress-fill').style.width = `${(qi / qt) * 100}%`;
    document.getElementById('progress-label').textContent = `${qi}/${qt}`;
    document.getElementById('beaker-label').textContent  = q.substance;

    // Bulb
    const bulbEl = document.getElementById('bulb').parentElement;
    bulbEl.className = 'bulb-container';

    // Answer buttons
    const grid = document.getElementById('answer-grid');
    grid.innerHTML = '';
    grid.className = 'answer-grid';
    if (q.options.length === 3) grid.classList.add('cols-3');

    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className   = 'answer-btn';
      btn.textContent = opt;
      btn.onclick = () => handleAnswer(idx, btn, q);
      grid.appendChild(btn);
    });

    // Timer reset
    resetTimer();
  }

  // ─── ANSWER HANDLING ──────────────────────────
  function handleAnswer(idx, btn, q) {
    if (state.paused) return;
    clearInterval(state.timerInterval);
    Audio.click();

    const allBtns = document.querySelectorAll('.answer-btn');
    allBtns.forEach(b => { b.disabled = true; });

    const isCorrect = idx === q.answer;

    if (isCorrect) {
      btn.classList.add('correct');
      const timeBonus = Math.max(0, Math.floor(state.timer / 3));
      state.score += 10 + timeBonus;
      state.totalScore += 10 + timeBonus;
      Audio.correct();
      showBulbState(q.type);
      showFeedback(true, q.explanation, `+${10 + timeBonus} poin!`);
    } else {
      btn.classList.add('wrong');
      allBtns[q.answer].classList.add('correct');
      state.hearts = Math.max(0, state.hearts - 1);
      state.score  = Math.max(0, state.score - 5);
      Audio.wrong();
      showBulbState('off');
      renderHearts();
      showFeedback(false, q.explanation, 'Jawaban salah!');
    }

    document.getElementById('hud-score').textContent = state.score;
  }

  function showBulbState(type) {
    const bulb = document.getElementById('bulb').parentElement;
    bulb.className = 'bulb-container';
    if (type === 'kuat')  bulb.classList.add('on');
    if (type === 'lemah') bulb.classList.add('dim');
    if (type === 'non' || type === 'off') bulb.classList.add('off');
  }

  // ─── FEEDBACK POPUP ───────────────────────────
  function showFeedback(correct, explanation, scoreText) {
    const popup = document.getElementById('feedback-popup');
    const box   = document.getElementById('feedback-box');
    document.getElementById('fb-icon').textContent  = correct ? '✅' : '❌';
    document.getElementById('fb-title').textContent = correct ? `Benar! ${scoreText}` : scoreText;
    document.getElementById('fb-explanation').textContent = explanation;
    box.style.borderColor = correct ? 'rgba(34,197,94,0.5)' : 'rgba(239,68,68,0.5)';
    popup.classList.remove('hidden');
  }

  function nextQuestion() {
    Audio.click();
    document.getElementById('feedback-popup').classList.add('hidden');

    if (state.hearts <= 0) { endLevel(false); return; }

    state.currentQ++;
    if (state.currentQ >= state.questions.length) {
      endLevel(true);
    } else {
      renderQuestion();
      startTimer();
    }
  }

  // ─── TIMER ────────────────────────────────────
  function startTimer() {
    state.timer = state.maxTime;
    updateTimerUI();
    state.timerInterval = setInterval(() => {
      if (state.paused) return;
      state.timer--;
      updateTimerUI();
      if (state.timer <= 5) Audio.tick();
      if (state.timer <= 0) {
        clearInterval(state.timerInterval);
        onTimeUp();
      }
    }, 1000);
  }

  function resetTimer() {
    clearInterval(state.timerInterval);
    state.timer = state.maxTime;
    updateTimerUI();
  }

  function updateTimerUI() {
    const t    = state.timer;
    const max  = state.maxTime;
    const circ = document.getElementById('timer-circle');
    const text = document.getElementById('timer-text');
    const pct  = t / max;
    const dash = 163.36;
    circ.style.strokeDashoffset = dash * (1 - pct);
    circ.style.stroke = t <= 5 ? '#ef4444' : (t <= 10 ? '#eab308' : '#00c8ff');
    text.textContent  = t;
    text.style.color  = t <= 5 ? '#ef4444' : (t <= 10 ? '#eab308' : '#00c8ff');
  }

  function onTimeUp() {
    Audio.wrong();
    state.hearts = Math.max(0, state.hearts - 1);
    renderHearts();
    if (state.hearts <= 0) { endLevel(false); return; }
    const q = state.questions[state.currentQ];
    showFeedback(false, `⏱ Waktu habis! ${q.explanation}`, 'Waktu Habis!');
    document.querySelectorAll('.answer-btn').forEach(b => b.disabled = true);
    document.querySelectorAll('.answer-btn')[q.answer].classList.add('correct');
  }

  // ─── HEARTS ─────────────────────────────────
  function renderHearts() {
    const h  = state.hearts;
    const el = document.getElementById('hud-hearts');
    el.textContent = '❤️'.repeat(h) + '🖤'.repeat(3 - h);
  }

  // ─── PAUSE ───────────────────────────────────
  function pauseGame() {
    Audio.click();
    state.paused = true;
    document.getElementById('pause-popup').classList.remove('hidden');
  }
  function resumeGame() {
    Audio.click();
    state.paused = false;
    document.getElementById('pause-popup').classList.add('hidden');
  }

  // ─── END LEVEL ───────────────────────────────
  function endLevel(won) {
    clearInterval(state.timerInterval);
    setTimeout(() => {
      const stars = calcStars(won);
      if (stars > (state.levelStars[state.currentLevel] || 0)) {
        state.levelStars[state.currentLevel] = stars;
      }

      // Badge check
      const earned = checkBadges();

      Store.save();
      Leaderboard.addEntry(state.playerName, state.totalScore);

      showResultScreen(won, stars, earned);
    }, 400);
  }

  function calcStars(won) {
    if (!won) return 0;
    if (state.hearts === 3 && state.score >= state.questions.length * 12) return 3;
    if (state.hearts >= 2) return 2;
    return 1;
  }

  function checkBadges() {
    const newBadges = [];
    if (state.totalScore >= 50  && !state.badges.includes('Ion Master'))    { state.badges.push('Ion Master');    newBadges.push('Ion Master 🏅'); }
    if (state.totalScore >= 120 && !state.badges.includes('Electro Genius'))  { state.badges.push('Electro Genius'); newBadges.push('Electro Genius ⭐'); }
    if (state.levelStars[1] > 0 && state.levelStars[2] > 0 && state.levelStars[3] > 0 && !state.badges.includes('Lab Expert')) {
      state.badges.push('Lab Expert'); newBadges.push('Lab Expert 🔬');
    }
    return newBadges;
  }

  function showResultScreen(won, stars, newBadges) {
    document.getElementById('screen-gameplay').classList.remove('active');
    showScreen('screen-result');

    document.getElementById('result-emoji').textContent    = won ? (stars === 3 ? '🏆' : '🎉') : '😢';
    document.getElementById('result-title').textContent    = won ? 'Selamat!' : 'Coba Lagi!';
    document.getElementById('result-subtitle').textContent = won
      ? `Level ${state.currentLevel} berhasil diselesaikan!`
      : 'Nyawamu habis. Jangan menyerah!';
    document.getElementById('res-score').textContent  = state.score;
    document.getElementById('res-hearts').textContent = state.hearts;
    document.getElementById('res-time').textContent   = state.timer;
    document.getElementById('res-stars').textContent  = '★'.repeat(stars) + '☆'.repeat(3 - stars);

    const badgeEl = document.getElementById('badge-earned');
    if (newBadges.length > 0) {
      badgeEl.textContent = '🎖 Badge Baru: ' + newBadges.join(', ');
      badgeEl.style.display = 'block';
      setTimeout(() => { Audio.badge(); showBadgePopup(newBadges[0]); }, 800);
    } else {
      badgeEl.style.display = 'none';
    }

    if (won) setTimeout(() => Audio.levelUp(), 200);
  }

  // ─── BADGE POPUP ─────────────────────────────
  function showBadgePopup(badgeName) {
    const icons = { 'Ion Master': '🏅', 'Electro Genius': '⭐', 'Lab Expert': '🔬' };
    const clean = badgeName.replace(/ [^\s]+$/, '').trim();
    document.getElementById('badge-anim-icon').textContent = icons[clean] || '🏆';
    document.getElementById('badge-name-popup').textContent = badgeName;
    document.getElementById('badge-popup').classList.remove('hidden');
  }
  function closeBadge() {
    Audio.click();
    document.getElementById('badge-popup').classList.add('hidden');
  }

  // ─── RETRY / NEXT ─────────────────────────────
  function retryLevel()  { Audio.click(); initQuiz(state.currentLevel); }
  function nextLevel()   {
    Audio.click();
    const next = state.currentLevel + 1;
    if (next <= 4) selectLevel(next);
    else showScreen('screen-levelselect');
  }

  // ─── MATERI ──────────────────────────────────
  function showMateriDetail(key) {
    Audio.click();
    const content = MATERI_DETAIL[key];
    if (!content) return;
    document.getElementById('materi-detail-content').innerHTML = content;
    document.getElementById('materi-detail-popup').classList.remove('hidden');
  }
  function closeMateriDetail() {
    Audio.click();
    document.getElementById('materi-detail-popup').classList.add('hidden');
  }

  // ─── MINI GAME ROUTER ─────────────────────────
  function startMiniGame(n) {
    Audio.click();
    if (n === 1) MiniGame1.start();
    if (n === 2) MiniGame2.start();
    if (n === 3) MiniGame3.start();
  }

  function exitGame() {
    Audio.click();
    if (confirm('Keluar dari game? Progress akan disimpan.')) {
      Store.save();
      showToast('Progress tersimpan! 👋');
    }
  }

  return {
    state,
    showScreen, startGame, confirmName, selectLevel,
    pauseGame, resumeGame, nextQuestion, retryLevel, nextLevel,
    showMateriDetail, closeMateriDetail, closeBadge,
    startMiniGame, exitGame,
  };
})();

// ══════════════════════════════════════════════════════════
// MINI GAME 1: TEBAK LARUTAN
// ══════════════════════════════════════════════════════════
const MiniGame1 = (() => {
  let questions, qIdx, score, timerVal, timerInt;

  function start() {
    questions = shuffle([...MG1_QUESTIONS]).slice(0, 10);
    qIdx  = 0; score = 0; timerVal = 60;
    document.getElementById('mg1-score').textContent = 0;
    document.getElementById('mg1-timer').textContent = 60;
    Game.showScreen('screen-mg1');
    renderQ();
    timerInt = setInterval(() => {
      timerVal--;
      document.getElementById('mg1-timer').textContent = timerVal;
      if (timerVal <= 0) { clearInterval(timerInt); endGame(); }
    }, 1000);
  }

  function renderQ() {
    const q = questions[qIdx];
    document.getElementById('mg1-zat').textContent    = q.zat;
    document.getElementById('mg1-hint').textContent   = q.hint;
    document.getElementById('mg1-qnum').textContent   = qIdx + 1;
    document.getElementById('mg1-feedback').className = 'mg1-feedback hidden';
    document.getElementById('mg1-feedback').textContent = '';
    document.querySelectorAll('.choice-btn').forEach(b => b.disabled = false);
  }

  function answer(type) {
    const q = questions[qIdx];
    const fb = document.getElementById('mg1-feedback');
    document.querySelectorAll('.choice-btn').forEach(b => b.disabled = true);

    if (type === q.type) {
      score += 10; Audio.correct();
      fb.textContent = '✅ Benar! ' + q.expl;
      fb.className   = 'mg1-feedback show-correct';
    } else {
      Audio.wrong();
      fb.textContent = `❌ Salah! ${q.zat} adalah ${q.type}. ${q.expl}`;
      fb.className   = 'mg1-feedback show-wrong';
    }
    document.getElementById('mg1-score').textContent = score;

    setTimeout(() => {
      qIdx++;
      if (qIdx >= questions.length) { clearInterval(timerInt); endGame(); }
      else renderQ();
    }, 1600);
  }

  function endGame() {
    Game.state.totalScore += Math.floor(score / 2);
    Leaderboard.addEntry(Game.state.playerName, Game.state.totalScore);
    Store.save();
    showToast(`🎉 Mini Game selesai! Skor: ${score}`);
    setTimeout(() => Game.showScreen('screen-levelselect'), 1000);
  }

  return { start, answer };
})();

// ══════════════════════════════════════════════════════════
// MINI GAME 2: RAKIT RANGKAIAN
// ══════════════════════════════════════════════════════════
const MiniGame2 = (() => {
  const correct = { battery:'battery', wire:'wire', bulb:'bulb', wire2:'wire2', solution:'solution' };
  const placed  = {};
  let score = 0;

  function start() {
    Object.keys(placed).forEach(k => delete placed[k]);
    score = 0;
    document.getElementById('mg2-score').textContent = 0;
    document.getElementById('mg2-result').className  = 'mg2-result hidden';
    document.getElementById('mg2-result').textContent = '';
    // Reset slots
    document.querySelectorAll('.slot').forEach(s => {
      s.classList.remove('filled', 'drag-over');
      s.innerHTML = `<span>${s.dataset.label || ''}</span>`;
    });
    // Reset parts
    document.querySelectorAll('.part').forEach(p => {
      p.classList.remove('dragging');
      p.style.display = 'flex';
    });
    Game.showScreen('screen-mg2');
    // Set slot labels
    const labels = { 'slot-battery':'Baterai','slot-wire1':'Kabel','slot-bulb':'Lampu','slot-wire2':'Kabel','slot-solution':'Larutan' };
    Object.entries(labels).forEach(([id, lbl]) => {
      const el = document.getElementById(id);
      if (el) { el.innerHTML = `<span>${lbl}</span>`; el.dataset.label = lbl; }
    });
  }

  function drag(e, type) {
    e.dataTransfer.setData('text', type);
    e.target.classList.add('dragging');
    setTimeout(() => e.target.classList.remove('dragging'), 0);
  }
  function allowDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
  }
  function drop(e, slotName) {
    e.preventDefault();
    const type = e.dataTransfer.getData('text');
    const slot = e.currentTarget;
    slot.classList.remove('drag-over');

    const emojis = { battery:'🔋 Baterai', wire:'〰️ Kabel', bulb:'💡 Lampu', wire2:'〰️ Kabel 2', solution:'🧪 Larutan' };
    placed[slotName] = type;
    slot.innerHTML   = emojis[type] || type;
    slot.classList.add('filled');
    Audio.click();

    // Hide placed part
    const partId = { battery:'part-battery', wire:'part-wire', bulb:'part-bulb', wire2:'part-wire2', solution:'part-solution' };
    const pEl = document.getElementById(partId[type]);
    if (pEl) pEl.style.display = 'none';
  }

  function checkCircuit() {
    Audio.click();
    const result = document.getElementById('mg2-result');
    let allCorrect = true;
    Object.entries(correct).forEach(([slot, needed]) => {
      if (placed[slot] !== needed) allCorrect = false;
    });

    if (allCorrect) {
      score = 50;
      Game.state.totalScore += 25;
      Store.save();
      Audio.levelUp();
      result.textContent = '⚡ Rangkaian BENAR! Lampu menyala! Kamu mendapat +50 poin!';
      result.className   = 'mg2-result success';
      showToast('🎉 Rangkaian berhasil dirakit!');
    } else {
      result.textContent = '❌ Ada komponen yang salah posisi. Coba lagi dan perhatikan urutan rangkaian!';
      result.className   = 'mg2-result fail';
      Audio.wrong();
    }
    result.classList.remove('hidden');
  }

  return { start, drag, allowDrop, drop, checkCircuit };
})();

// ══════════════════════════════════════════════════════════
// MINI GAME 3: CATCH THE ION
// ══════════════════════════════════════════════════════════
const MiniGame3 = (() => {
  let canvas, ctx, objects = [], score = 0, lives = 3, timerVal = 30, timerInt, animId, running = false;

  const ION_TYPES = [
    { label: 'Na⁺', color: '#00c8ff', good: true },
    { label: 'Cl⁻', color: '#a855f7', good: true },
    { label: 'K⁺',  color: '#06b6d4', good: true },
    { label: 'H₂O', color: '#ef4444', good: false },
    { label: 'C₆H₁₂O₆', color: '#f97316', good: false },
  ];

  function spawnObject() {
    const type = ION_TYPES[Math.floor(Math.random() * ION_TYPES.length)];
    return {
      x:    Math.random() * (canvas.width - 60) + 30,
      y:    -30,
      vy:   Math.random() * 1.5 + 0.8,
      r:    22,
      label: type.label,
      color: type.color,
      good:  type.good,
      alive: true,
    };
  }

  function start() {
    Game.showScreen('screen-mg3');
    canvas = document.getElementById('mg3-canvas');
    ctx    = canvas.getContext('2d');
    score = 0; lives = 3; timerVal = 30; objects = []; running = true;

    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    document.getElementById('mg3-score').textContent = 0;
    document.getElementById('mg3-timer').textContent = 30;
    document.getElementById('mg3-lives').textContent = '❤️❤️❤️';

    // Spawn interval
    const spawnInt = setInterval(() => {
      if (!running) { clearInterval(spawnInt); return; }
      if (objects.length < 8) objects.push(spawnObject());
    }, 900);

    // Timer
    timerInt = setInterval(() => {
      timerVal--;
      document.getElementById('mg3-timer').textContent = timerVal;
      if (timerVal <= 0) { clearInterval(timerInt); clearInterval(spawnInt); endGame(); }
    }, 1000);

    // Touch / click
    function handleTap(e) {
      if (!running) return;
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width  / rect.width;
      const scaleY = canvas.height / rect.height;
      let cx, cy;
      if (e.touches) {
        cx = (e.touches[0].clientX - rect.left) * scaleX;
        cy = (e.touches[0].clientY - rect.top)  * scaleY;
      } else {
        cx = (e.clientX - rect.left) * scaleX;
        cy = (e.clientY - rect.top)  * scaleY;
      }
      objects.forEach(obj => {
        if (!obj.alive) return;
        const d = Math.hypot(cx - obj.x, cy - obj.y);
        if (d <= obj.r + 10) {
          obj.alive = false;
          if (obj.good) {
            score += 5;
            Audio.correct();
            document.getElementById('mg3-score').textContent = score;
          } else {
            lives = Math.max(0, lives - 1);
            Audio.wrong();
            document.getElementById('mg3-lives').textContent = '❤️'.repeat(lives) + '🖤'.repeat(3 - lives);
            if (lives <= 0) { clearInterval(timerInt); clearInterval(spawnInt); endGame(); }
          }
        }
      });
    }
    canvas.addEventListener('click',      handleTap);
    canvas.addEventListener('touchstart', handleTap, { passive: false });
    canvas._handleTap = handleTap;

    gameLoop();
  }

  function gameLoop() {
    if (!running) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Grid lines
    ctx.strokeStyle = 'rgba(0,200,255,0.04)';
    for (let x = 0; x < canvas.width; x += 40)  { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
    for (let y = 0; y < canvas.height; y += 40)  { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(canvas.width, y);  ctx.stroke(); }

    objects = objects.filter(o => o.alive && o.y - o.r < canvas.height);

    objects.forEach(obj => {
      obj.y += obj.vy;

      // Glow
      const grad = ctx.createRadialGradient(obj.x, obj.y, 0, obj.x, obj.y, obj.r * 2);
      grad.addColorStop(0, obj.color + '44');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.arc(obj.x, obj.y, obj.r * 2, 0, Math.PI * 2); ctx.fill();

      // Circle
      ctx.beginPath(); ctx.arc(obj.x, obj.y, obj.r, 0, Math.PI * 2);
      ctx.fillStyle = obj.color + '22';
      ctx.fill();
      ctx.strokeStyle = obj.color;
      ctx.lineWidth   = 2;
      ctx.stroke();

      // Label
      ctx.fillStyle   = obj.good ? '#ffffff' : '#ffaaaa';
      ctx.font        = `bold ${obj.label.length > 3 ? 9 : 12}px 'Exo 2', sans-serif`;
      ctx.textAlign   = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(obj.label, obj.x, obj.y);
    });

    animId = requestAnimationFrame(gameLoop);
  }

  function endGame() {
    running = false;
    cancelAnimationFrame(animId);
    canvas.removeEventListener('click',      canvas._handleTap);
    canvas.removeEventListener('touchstart', canvas._handleTap);
    Game.state.totalScore += Math.floor(score / 2);
    Store.save();
    showToast(`🎮 Mini Game 3 selesai! Skor ion: ${score}`);
    setTimeout(() => Game.showScreen('screen-levelselect'), 1200);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(animId);
    clearInterval(timerInt);
    Game.showScreen('screen-levelselect');
  }

  return { start, stop };
})();

// ══════════════════════════════════════════════════════════
// LEADERBOARD
// ══════════════════════════════════════════════════════════
const Leaderboard = (() => {
  const KEY = 'leaderboard';

  function getEntries() {
    return Store.get(KEY, []);
  }

  function addEntry(name, score) {
    const entries = getEntries();
    entries.push({ name, score, date: new Date().toLocaleDateString('id-ID'), ts: Date.now() });
    entries.sort((a, b) => b.score - a.score);
    Store.set(KEY, entries.slice(0, 20));
  }

  function render(filter = 'all') {
    const entries  = getEntries();
    const list     = document.getElementById('lb-list');
    const today    = new Date().toLocaleDateString('id-ID');
    const filtered = filter === 'today' ? entries.filter(e => e.date === today) : entries;

    document.querySelectorAll('.lb-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`.lb-tab[onclick*="${filter}"]`)?.classList.add('active');

    if (filtered.length === 0) {
      list.innerHTML = '<div class="lb-empty">Belum ada skor. Mulai bermain! 🎮</div>';
      return;
    }

    list.innerHTML = filtered.slice(0, 10).map((e, i) => {
      const rankClass = i === 0 ? 'r1' : i === 1 ? 'r2' : i === 2 ? 'r3' : '';
      const medal     = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i+1}`;
      return `
        <div class="lb-item">
          <div class="lb-rank ${rankClass}">${medal}</div>
          <div class="lb-info">
            <div class="lb-name">👨‍🔬 ${e.name}</div>
            <div class="lb-meta">${e.date}</div>
          </div>
          <div class="lb-score">⭐ ${e.score}</div>
        </div>`;
    }).join('');
  }

  function show(filter) { render(filter); }

  function clear() {
    if (confirm('Hapus semua data leaderboard?')) {
      Store.set(KEY, []);
      render('all');
      showToast('Data leaderboard dihapus.');
    }
  }

  return { addEntry, render, show, clear };
})();

// ══════════════════════════════════════════════════════════
// UTILITIES
// ══════════════════════════════════════════════════════════
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ══════════════════════════════════════════════════════════
// BOOT
// ══════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  BgCanvas.init();

  // Restore any saved progress silently
  const saved = Store.load();
  if (saved) {
    Object.assign(Game.state, {
      playerName:  saved.playerName  || 'Ilmuwan',
      totalScore:  saved.totalScore  || 0,
      levelStars:  saved.levelStars  || { 1:0, 2:0, 3:0, 4:0 },
      badges:      saved.badges      || []
    });
  }

  // Expose globals that HTML inline handlers need
  window.Game        = Game;
  window.MiniGame1   = MiniGame1;
  window.MiniGame2   = MiniGame2;
  window.MiniGame3   = MiniGame3;
  window.Leaderboard = Leaderboard;

  // Enter key on name input
  document.getElementById('player-name-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') Game.confirmName();
  });

  // Show menu
  document.getElementById('screen-menu').classList.add('active');
});
