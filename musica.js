/**
 * MUSICALIZAR: bajo, órgano, sinte y percusión sobre el ritmo del creador.
 *
 * Va aparte a propósito: no cambia nada de la app. Se engancha en unas pocas de sus funciones (las llama igual que siempre
 * y suma lo suyo), pone un botón al lado del nombre del ritmo y, al tocarlo, despliega su pantallita. Si este archivo
 * no carga, la app anda como si no existiera. Los sonidos se bajan recién al tocar el botón.
 */
(() => {
  'use strict';
  if (typeof state === 'undefined' || typeof triggerStepSound !== 'function') return;

  const VERSION = '1';

  /* ---------- 1. LO QUE SUENA ---------- */

  // Un acorde es [semitonos desde la tónica, tipo, grado de la escala]. El grado sirve para escribir bien su nombre
  const TYPES = { M: [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10] };
  const TYPE_NAMES = { M: '', m: ' m', 7: '7', m7: ' m7' };
  /**
   * Cada idea es una banda distinta:
   *   bass   la forma del bajo. Siempre va golpe por golpe con el bombo: lo que cambia son las notas, y si son largas o cortas
   *   organ  cómo toca el órgano; bars, los registros del Hammond; drive, cuánto satura; leslie, el parlante que gira: lento, rápido o que acelera
   *   synth  el sinte
   *   trim   el volumen del órgano y del sinte, medidos: así, al cambiar de idea, ninguno salta
   */
  const IDEAS = [
    { minor: [[0, 'm', 1], [10, 'M', 7], [8, 'M', 6], [10, 'M', 7]], major: [[0, 'M', 1], [10, 'M', 7], [5, 'M', 4], [0, 'M', 1]],
      bass: 'raiz', short: 0, organ: 'largo', bars: '888600000', drive: 2.6, leslie: 'acelera', synth: 'solo', perc: 'pandereta', trim: [0.34, 0.5] },
    { minor: [[0, 'm7', 1], [5, '7', 4], [0, 'm7', 1], [5, '7', 4]], major: [[0, '7', 1], [5, '7', 4], [0, '7', 1], [5, '7', 4]],
      bass: 'frase', short: 1, organ: 'golpes', bars: '888000000', click: 1, drive: 1.5, leslie: 'lento', synth: 'burbujas', perc: 'palmas', trim: [0.72, 0.62] },
    { minor: [[0, 'm', 1], [5, 'm', 4], [0, 'm', 1], [7, 'm', 5]], major: [[0, 'M', 1], [5, 'M', 4], [0, 'M', 1], [7, 'M', 5]],
      bass: 'quintas', short: 0, organ: 'burbuja', bars: '808000000', click: 1, drive: 1.2, leslie: 'lento', synth: 'eco', perc: 'shaker', trim: [0.85, 1.5] },
    { minor: [[0, 'm7', 1], [5, 'm7', 4], [0, 'm7', 1], [7, '7', 5]], major: [[0, '7', 1], [5, '7', 4], [0, '7', 1], [7, '7', 5]],
      bass: 'boogie', short: 0, organ: 'llamada', bars: '888400004', click: 1, drive: 2, leslie: 'rapido', synth: 'solo', perc: 'shaker', trim: [0.46, 0.5] },
    { minor: [[0, 'm', 1], [0, 'm', 1], [3, 'M', 3], [5, 'M', 4]], major: [[0, 'M', 1], [0, 'M', 1], [10, 'M', 7], [5, 'M', 4]],
      bass: 'octavas', short: 1, organ: 'oleada', bars: '880000008', drive: 1.8, leslie: 'rapido', synth: 'barrido', perc: 'pandereta', trim: [0.42, 1.1] },
    { minor: [[0, 'm', 1], [8, 'M', 6], [3, 'M', 3], [10, 'M', 7]], major: [[0, 'M', 1], [7, 'M', 5], [9, 'm', 6], [5, 'M', 4]],
      bass: 'raiz', short: 0, organ: 'empuje', bars: '888888888', drive: 1.6, leslie: 'acelera', synth: 'arpegio', perc: 'palmas', trim: [0.43, 1.2] }
  ];
  const SCALES = { minor: [0, 2, 3, 5, 7, 8, 10], major: [0, 2, 4, 5, 7, 9, 11] };
  const PENTA = { minor: [0, 3, 5, 7, 10], major: [0, 2, 4, 7, 9] };
  const LETTERS = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  const LETTER_PC = [0, 2, 4, 5, 7, 9, 11];
  // Las 12 tonalidades con su nombre de siempre: [letra, alteración]
  const KEYS = {
    minor: [[0, 0], [0, 1], [1, 0], [2, -1], [2, 0], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [6, -1], [6, 0]],
    major: [[0, 0], [1, -1], [1, 0], [2, -1], [2, 0], [3, 0], [3, 1], [4, 0], [5, -1], [5, 0], [6, -1], [6, 0]]
  };
  const LAYERS = [['bajo', 'Bajo'], ['acordes', 'Hammond'], ['sinte', 'Sinte'], ['perc', 'Percusión']];
  const BASSES = [['pua', 'Con púa', 'p'], ['contrabajo', 'Contrabajo', 'c'], ['sintetizador', 'De sintetizador', '']];   // [archivo, nombre, letra de sus grabaciones]

  const music = {
    open: false, ready: false, loading: null,
    on: { bajo: true, acordes: true, sinte: false, perc: false },   // lo elegido
    live: {},                                                        // lo que ya entró: cada uno entra en el 1
    idea: 0, nextIdea: null, pc: 9, mode: 'minor', mute: false, bass: 'pua', volume: 70,
    bar: 0, fresh: true, shown: [], view: 0, edits: {}, picking: null, panel: '', takes: 0
  };

  const mod = (n, m) => ((n % m) + m) % m;
  const getBars = () => state.creator.bars;
  const getIdea = () => IDEAS[music.idea];
  // Una vuelta son cuatro acordes; con un ritmo de 3 compases, tres, para que terminen juntos
  const getTurn = () => { const turn = getIdea()[music.mode]; return getBars().length === 3 ? [turn[0], turn[2] === turn[0] ? turn[1] : turn[2], turn[3]] : turn; };
  const getTurnLength = () => getTurn().length;

  function spell(letter, pc) {
    const l = mod(letter, 7);
    const d = mod(pc - LETTER_PC[l] + 6, 12) - 6;
    const plain = LETTER_PC.indexOf(mod(pc, 12));
    if (d && plain >= 0) return LETTERS[plain];   // Do♭ es Si, y Mi♯ es Fa: más fácil de leer
    return LETTERS[l] + (d > 0 ? '♯'.repeat(d) : '♭'.repeat(-d));
  }
  const getKey = () => KEYS[music.mode][music.pc];
  const getKeyName = () => { const [l] = getKey(); return `${spell(l, music.pc)} ${music.mode === 'minor' ? 'menor' : 'mayor'}`; };
  const getChordName = ([semis, type, degree]) => spell(getKey()[0] + degree - 1, mod(music.pc + semis, 12)) + TYPE_NAMES[type];
  // El nombre de una nota: la letra que le toca en la escala y, si no es de la escala, la del acorde
  function getNoteName(midi, chord) {
    const semis = mod(midi - music.pc, 12);
    const degree = SCALES[music.mode].indexOf(semis);
    if (degree >= 0) return spell(getKey()[0] + degree, mod(midi, 12));
    if (chord) {
      const inside = TYPES[chord[1]].indexOf(mod(semis - chord[0], 12));
      if (inside >= 0) return spell(getKey()[0] + chord[2] - 1 + inside * 2, mod(midi, 12));
    }
    return spell(getKey()[0] + SCALES[music.mode].findIndex(s => s > semis || s === 10 || s === 11), mod(midi, 12));
  }

  // Los lugares de un compás del ritmo, en pulsos: { at, len, n, kick, snare }
  function readPlaces(barIdx) {
    let at = 0;
    return getCreatorPattern(barIdx).steps.map((s, i) => {
      const place = { i, at, len: s.dur / 4, n: s.slots, slot: s.place, beat: s.beat, kick: !!s.kick, snare: !!s.snare && !s.drum && !s.ghost, hit: !!(s.snare || s.kick || s.cymbal || s.crash) };
      at += s.dur / 4;
      return place;
    });
  }

  const bassRoot = semis => 28 + mod(music.pc + semis - 28, 12);          // del Mi grave al Mi bemol de arriba
  const inBassRange = midi => { while (midi < 28) midi += 12; while (midi > 50) midi -= 12; return midi; };
  const inScale = midi => SCALES[music.mode].includes(mod(midi - music.pc, 12));
  const getEditKey = turnBar => `${music.idea}|${music.mode}|${turnBar}`;

  /**
   * El bajo de un compás: [{ i, at, midi }]. Va pegado al bombo: una nota en cada bombo, ni una más ni una menos,
   * sea en corcheas, en semicorcheas o en tresillos. Las notas cambian de un pulso a otro, y adentro del pulso se repiten:
   * así, con el bombo lleno, se escucha una línea de bajo y no un enredo.
   */
  function getBass(turnBar) {
    const turn = getTurn();
    const chord = turn[turnBar];
    const next = turn[(turnBar + 1) % turn.length];
    const style = getIdea().bass;
    const places = readPlaces(turnBar % getBars().length);
    const root = bassRoot(chord[0]);
    const tones = TYPES[chord[1]];
    const fifth = root + 7 > 43 ? root - 5 : root + 7;
    const nextRoot = bassRoot(next[0]);
    // La nota de paso, del último pulso al acorde que viene: del acorde o de la escala, pero nunca pegada a la tercera del acorde
    const isOfChord = m => tones.includes(mod(m - root, 12));
    const clashes = m => [1, 11].includes(mod(m - root - tones[1], 12));
    const step = nextRoot === root ? null : [-1, -2, 1, 2].map(d => nextRoot + (nextRoot > root ? d : -d)).find(m => m >= 28 && m !== root && (isOfChord(m) || (inScale(m) && !clashes(m))));
    const seventh = inBassRange(root + (tones[3] || 10));
    const sixth = inBassRange(root + 9);
    const kicks = places.filter(p => p.kick);
    const byBeat = {
      raiz: [root, root, root, step ?? root],
      quintas: [root, root, fifth, fifth],
      boogie: [root, inBassRange(root + tones[1]), root + 7, isOfChord(sixth) || inScale(sixth) ? sixth : seventh],   // la línea de siempre del rock and roll
      frase: [root, seventh, root, fifth],
      octavas: [root, root, root, root]
    }[style];
    let notes = kicks.map(p => {
      let midi = byBeat[p.beat];
      if (style === 'octavas' && p.slot && (p.n < 4 || p.slot > 1)) midi = root + 12;
      if (style === 'frase' && p.slot && p.beat === 1) midi = root + 12;
      return { i: p.i, at: p.at, midi };
    });
    // Lo que cambió cada uno a mano va guardado desde la tónica: si se cambia el tono, se mueve con todo lo demás
    const edits = music.edits[getEditKey(turnBar)] || {};
    places.forEach(p => {
      const change = edits[p.at.toFixed(3)];
      if (change === undefined) return;
      notes = notes.filter(n => n.i !== p.i);
      if (change !== null) notes.push({ i: p.i, at: p.at, midi: bassRoot(0) + change, isMine: true });
    });
    return notes.sort((a, b) => a.at - b.at);
  }

  function getBassLength(notes, k, places) {
    const gap = (notes[k + 1]?.at ?? 4) - notes[k].at;
    if (gap < 0.6) return gap * 0.92;                         // con el bombo seguido, una nota pegada a la otra
    if (getIdea().short) return Math.min(gap * 0.7, 0.42);
    const snare = places.find(p => p.snare && p.at > notes[k].at + 0.4);
    const upTo = snare ? snare.at - notes[k].at : gap;        // deja aire para que se escuche el tambor
    return Math.min(gap * 0.95, Math.max(0.5, upTo * 0.97), 2);
  }

  // Las notas de un acorde, siempre en el mismo registro: así, de uno a otro casi no se mueven
  const getVoicing = chord => TYPES[chord[1]].map(t => 57 + mod(music.pc + chord[0] + t - 57, 12)).sort((a, b) => a - b);

  // Todo lo de un compás de la vuelta, menos el bajo: [{ layer, at, … }]
  function getParts(turnBar) {
    const idea = getIdea();
    const chord = getTurn()[turnBar];
    const voicing = getVoicing(chord);
    const places = readPlaces(turnBar % getBars().length);
    const isLastBar = turnBar === getTurnLength() - 1;
    const out = [];
    const add = (layer, at, more) => out.push({ layer, at, ...more });
    const offbeat = beat => { const { n } = places.find(p => p.beat === beat); return n === 3 ? 2 / 3 : 0.5; };
    // Un shuffle no toca el golpe del medio de cada tresillo: lo demás tampoco
    const isShuffle = places.some(p => p.n === 3) && !places.some(p => p.n === 3 && p.slot === 1 && p.hit);
    const grid = places.filter(p => !(isShuffle && p.n === 3 && p.slot === 1));
    const snares = places.filter(p => p.snare && p.slot === 0).map(p => p.at);
    const back = snares.length ? snares : [1, 3];

    // HAMMOND
    const organ = (at, len, gain = 1, more = {}) => add('acordes', at, { type: 'organ', midis: voicing, len, gain, ...more });
    if (idea.organ === 'largo') organ(0, 3.96);
    if (idea.organ === 'empuje') { organ(0, 2.4 + offbeat(2) - 0.5); organ(2 + offbeat(2), 1.94 - offbeat(2), 0.92); }
    if (idea.organ === 'golpes') { organ(0, 0.3); organ(1 + offbeat(1), 0.24, 0.9); organ(2 + offbeat(2), 0.24, 0.85); if (turnBar % 2) organ(3 + offbeat(3), 0.24, 0.95); }
    if (idea.organ === 'burbuja') for (let b = 0; b < 4; b++) organ(b + offbeat(b), 0.2, b % 2 ? 1 : 0.9);
    if (idea.organ === 'llamada') { organ(0, 0.9); organ(1 + offbeat(1), 0.35, 0.9); organ(2 + offbeat(2), 1.4 - offbeat(2) + 0.5, 0.95, { midis: [...voicing.slice(1), voicing[0] + 12] }); }
    if (idea.organ === 'oleada') organ(0, 3.98, 1, { swell: true, midis: [voicing[0], ...voicing.slice(1), voicing[0] + 12] });
    add('acordes', 0, { type: 'leslie', speed: idea.leslie === 'acelera' ? (isLastBar ? 'rapido' : 'lento') : idea.leslie });

    // SINTE: lejos del órgano, bien arriba, con eco de un lado al otro
    const high = [...voicing.slice(0, 3), voicing[0] + 12, voicing[1] + 12].map(m => m + 12);
    const top = 69 + mod(music.pc - 69, 12) - (mod(music.pc - 69, 12) > 6 ? 12 : 0);
    const penta = k => top + PENTA[music.mode][mod(k, 5)] + 12 * Math.floor(k / 5);
    if (idea.synth === 'solo') {   // una voz que se desliza de nota en nota: dos compases habla, uno contesta y uno descansa
      const line = [[[0.5, 2], [1.5, 4], [2, 3], [3, 2]], [[0, 0], [2.5, -1], [3, 0]], [[0.5, 4], [1.5, 5], [2, 7], [3, 5]], [[0, 4]]][turnBar % 4];
      add('sinte', 0, { type: 'solo', line: line.map(([at, k]) => [at % 1 === 0.5 ? Math.floor(at) + offbeat(Math.floor(at)) : at, penta(k)]), len: turnBar % 4 === 3 ? 2.5 : 3.9, gain: 1 });
    }
    if (idea.synth === 'burbujas') {   // resuena distinto en cada nota, y salta de un parlante al otro
      const path = [0, 5, 2, 7, 3, 6, 1, 8, 4, 5, 2, 9, 0, 7, 3, 6];
      grid.forEach((p, k) => add('sinte', p.at, { type: 'bubble', midi: penta(path[(k + turnBar * 3) % 16]), len: p.len * 0.8, gain: p.slot ? 0.75 : 1, color: path[(k * 5 + turnBar) % 16] / 9, side: k % 2 ? 0.75 : -0.75 }));
    }
    if (idea.synth === 'eco') {   // un golpe solo, y el eco hace el resto
      add('sinte', turnBar % 2 ? 1 + offbeat(1) : offbeat(0), { type: 'stab', midis: high.slice(0, 3), len: 0.18, gain: 1 });
      if (isLastBar) add('sinte', 2, { type: 'fall', midi: top + 24, len: 1.9, gain: 0.8 });
    }
    if (idea.synth === 'barrido') add('sinte', 0, { type: 'sweep', midis: [high[0] - 12, high[2] - 12, high[0], high[1]], len: 4, gain: 1, isUp: turnBar % 2 === 0, wobble: places.some(p => p.n === 3) ? 3 : 2 });
    if (idea.synth === 'arpegio') {
      const path = [0, 2, 4, 3, 1, 2, 4, 2];
      grid.forEach((p, k) => add('sinte', p.at, { type: 'space', midi: high[path[k % 8]] + (k % 8 === 2 && high[4] < 86 ? 12 : 0), len: p.len * 1.4, gain: p.slot ? 0.7 : 1, side: Math.sin(k * 1.9) * 0.8 }));
    }

    // PERCUSIÓN
    grid.forEach((p, k) => add('perc', p.at, { type: k % 2 ? 'sh2' : 'sh1', gain: p.slot === 0 ? 0.8 : p.slot * 2 === p.n ? 0.6 : 0.38, early: 0.034 }));
    if (idea.perc !== 'shaker') back.forEach(at => add('perc', at, { type: idea.perc === 'palmas' ? 'clap' : 'tamb', gain: idea.perc === 'palmas' ? 0.75 : 0.7 }));
    return out;
  }

  /* ---------- 2. EL SONIDO ---------- */

  const LEVELS = { bajo: 1.0, acordes: 0.43, sinte: 0.42, perc: 0.85, bateria: 0.72 };
  /**
   * Un solo volumen para toda la música, de 0 a 100. En 70 está como se midió. Para abajo, baja la música y la batería queda igual.
   * Para arriba, la música sube un poco y la batería baja otro tanto: así se despega sin que todo junto sature.
   */
  const VOLUME_START = 70;
  function getMix(volume) {
    if (volume <= VOLUME_START) return [Math.pow(volume / VOLUME_START, 1.6), 1];
    const extra = Math.pow(10, 3.5 * (volume - VOLUME_START) / (100 - VOLUME_START) / 20);
    return [extra, 1 / extra];
  }
  function setVolume(volume) {
    music.volume = volume;
    if (!rack) return;
    getMix(volume).forEach((gain, i) => rack.mix[i].gain.setTargetAtTime(gain, audioCtx.currentTime, 0.02));
  }
  const buffers = {};
  const files = {};
  const voices = new Set();
  let rack = null;

  // Los sonidos van en archivos aparte: la percusión en uno y cada bajo en el suyo
  function loadFile(file, key) {
    return files[file] ||= new Promise((resolve, reject) => {
      if (window.MUSICA_SONIDOS?.[key]) return resolve();
      const tag = document.createElement('script');
      tag.src = `${file}?${VERSION}`;
      tag.onload = resolve;
      tag.onerror = () => { tag.remove(); reject(new Error('sin sonidos')); };
      document.head.appendChild(tag);
    }).then(() => initAudio()).then(() => Promise.all(Object.entries(window.MUSICA_SONIDOS[key]).map(async ([name, mp3]) => {
      const bytes = Uint8Array.from(atob(mp3), c => c.charCodeAt(0));
      const decoded = await new Promise((ok, bad) => audioCtx.decodeAudioData(bytes.buffer, ok, bad));
      const data = decoded.getChannelData(0);
      const peak = data.reduce((most, v) => Math.max(most, Math.abs(v)), 0);
      const start = Math.max(0, data.findIndex(v => Math.abs(v) > peak * 0.12) - 60);   // el silencio que agrega el MP3: el ataque tiene que caer justo
      const buf = audioCtx.createBuffer(1, data.length - start, decoded.sampleRate);
      buf.getChannelData(0).set(data.subarray(start));
      buffers[name] = buf;
    }))).then(() => { window.MUSICA_SONIDOS[key] = {}; }).catch(e => { delete files[file]; throw e; });
  }
  const loadBass = id => id === 'sintetizador' ? Promise.resolve() : loadFile(`musica-bajo-${id}.js`, id);
  function loadSounds() {
    return music.loading ||= Promise.all([loadFile('musica-percusion.js', 'perc'), loadBass(music.bass)])
      .then(() => { music.ready = true; render(); }).catch(e => { music.loading = null; throw e; });
  }

  const makeGain = v => { const g = audioCtx.createGain(); g.gain.value = v; return g; };
  function makeFilter(type, freq, q = 0.7, gain = 0) {
    const f = audioCtx.createBiquadFilter();
    f.type = type; f.frequency.value = freq; f.Q.value = q; f.gain.value = gain;
    return f;
  }
  const chain = (...nodes) => { nodes.reduce((a, b) => { a.connect(b); return b; }); return nodes[nodes.length - 1]; };
  // Un vaivén: `phase` es dónde arranca, en vueltas. Así, el parlante izquierdo y el derecho van corridos
  function makeSwing(freq, phase = 0) {
    const osc = audioCtx.createOscillator();
    osc.setPeriodicWave(audioCtx.createPeriodicWave(new Float32Array([0, Math.sin(phase * 2 * Math.PI)]), new Float32Array([0, Math.cos(phase * 2 * Math.PI)]), { disableNormalization: true }));
    osc.frequency.value = freq;
    osc.start();
    return osc;
  }
  const swing = (osc, amount, param) => { const g = makeGain(amount); osc.connect(g); g.connect(param); };
  // Lo mismo para los filtros, calculado de a tramos: suena igual y no carga la máquina
  const swingFilter = (osc, amount, param) => { try { param.automationRate = 'k-rate'; } catch (_) {} swing(osc, amount, param); };
  // Saturación de válvulas: redondea, y un lado un poco más que el otro
  function makeDrive(amount) {
    const shaper = audioCtx.createWaveShaper();
    const bias = 0.12, zero = Math.tanh(bias * amount), norm = Math.tanh((1 + bias) * amount) - zero;
    shaper.curve = Float32Array.from({ length: 2049 }, (_, i) => (Math.tanh((i / 1024 - 1 + bias) * amount) - zero) / norm);
    shaper.oversample = '2x';
    return shaper;
  }

  /**
   * El gabinete Leslie: el sonido se parte en agudos (una corneta que gira) y graves (un tambor que gira). Al girar,
   * se acerca y se aleja: sube y baja de volumen, de brillo y apenas de afinación, distinto a cada lado.
   */
  const SPEEDS = { lento: [0.8, 0.68], rapido: [6.6, 5.7] };
  function makeLeslie(out) {
    const input = makeGain(1);
    const merge = audioCtx.createChannelMerger(2);
    const rotors = [[1, 'highpass', 0.00042, 0.34, 1], [0, 'lowpass', 0.0002, 0.2, 0.9]].map(([isHorn, type, drift, beat, level], r) => {
      const half = chain(input, makeFilter(type, 800, 0.71), makeFilter(type, 800, 0.71));
      const tone = isHorn ? chain(half, makeFilter('peaking', 2200, 1.1, 5), makeFilter('lowpass', 6200, 0.6)) : half;
      return [0, 1].map(side => {
        const osc = makeSwing(SPEEDS.lento[r], side * 0.36 + r * 0.2);
        const delay = audioCtx.createDelay(0.02), near = makeGain(level * (1 - beat / 2)), shine = makeFilter('highshelf', 1800, 0.7, -2);
        delay.delayTime.value = 0.0022 + side * 0.0004;
        swing(osc, drift, delay.delayTime);
        swing(osc, -level * beat / 2, near.gain);
        if (isHorn) swingFilter(osc, -3.5, shine.gain);
        chain(tone, delay, shine, near).connect(merge, 0, side);
        return osc;
      });
    });
    merge.connect(out);
    return { input, turn(speed, time) { rotors.forEach((pair, r) => pair.forEach(osc => { osc.frequency.cancelScheduledValues(time); osc.frequency.setTargetAtTime(SPEEDS[speed][r], time, r ? 1.1 : 0.45); })); } };
  }

  // La mesa: un volumen por parte, los efectos de cada una, un poco de sala y un tope para que nunca sature
  function getRack() {
    if (rack) return rack;
    const out = makeGain(1);
    const glue = audioCtx.createDynamicsCompressor();
    glue.threshold.value = -14; glue.knee.value = 12; glue.ratio.value = 2; glue.attack.value = 0.012; glue.release.value = 0.18;
    const topper = audioCtx.createWaveShaper();   // hasta 0,8 no toca nada, y de ahí en más redondea en vez de cortar
    topper.curve = Float32Array.from({ length: 8193 }, (_, i) => { const x = (i / 4096 - 1) * 3, a = Math.abs(x); return Math.sign(x) * (a < 0.8 ? a : 0.8 + 0.18 * Math.tanh((a - 0.8) / 0.18)); });
    chain(out, glue, makeGain(0.7 / 3), topper).connect(audioCtx.destination);

    const buses = {};
    Object.keys(LEVELS).forEach(id => { buses[id] = makeGain(LEVELS[id]); });
    const mix = getMix(music.volume).map(makeGain), [band, drums] = mix;   // toda la música por un lado, la batería por el otro
    band.connect(out); drums.connect(out);
    buses.bateria.connect(drums); buses.perc.connect(band);
    chain(buses.bajo, makeFilter('highpass', 30), band);

    // Sala
    const room = audioCtx.createConvolver();
    const len = Math.floor(audioCtx.sampleRate * 1.7);
    const wave = audioCtx.createBuffer(2, len, audioCtx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = wave.getChannelData(c); let soft = 0; for (let i = 0; i < len; i++) { soft += ((Math.random() * 2 - 1) - soft) * (0.5 - 0.35 * i / len); d[i] = soft * Math.pow(1 - i / len, 3); } }
    room.buffer = wave;
    const roomIn = makeGain(0.2);
    chain(roomIn, makeFilter('highpass', 250), room).connect(band);

    // Hammond: previo con vibrato (el «coro» del órgano), válvulas y Leslie. Sin graves de más, para dejarle ese lugar al bajo
    const organIn = makeGain(1), drives = {};
    const wet = audioCtx.createDelay(0.02), organSum = makeGain(1);
    wet.delayTime.value = 0.0011;
    swing(makeSwing(6.9), 0.00032, wet.delayTime);
    organIn.connect(organSum); chain(organIn, wet, makeGain(0.65), organSum);
    const toLeslie = makeLeslie(buses.acordes);
    const organPre = chain(organSum, makeFilter('highpass', 130, 0.6), makeGain(0.62));
    IDEAS.forEach(({ drive, trim }) => {
      if (drives[drive]) return;
      const open = drives[drive] = makeGain(0);
      chain(organPre, open, makeDrive(drive), makeFilter('lowpass', 5600, 0.5), makeGain(trim[0]), toLeslie.input);
    });
    buses.acordes.connect(band); buses.acordes.connect(roomIn);

    // Sinte: un phaser a cada lado, girando al revés, y un eco que va y viene de un parlante al otro
    const synthOut = makeGain(1), split = audioCtx.createChannelSplitter(2), merge = audioCtx.createChannelMerger(2);
    buses.sinte.channelCount = 2; buses.sinte.channelCountMode = 'explicit';
    buses.sinte.connect(synthOut); buses.sinte.connect(split);
    [0, 1].forEach(side => {
      const turn = makeSwing(0.19 + side * 0.05, side * 0.5);
      const stages = [320, 520, 860, 1400, 2300, 3600].map(freq => { const f = makeFilter('allpass', freq, 0.6); swingFilter(turn, freq * 0.62, f.frequency); return f; });
      const last = stages.reduce((a, b) => { a.connect(b); return b; });
      split.connect(stages[0], side);
      last.connect(merge, 0, side);
    });
    merge.connect(synthOut);
    synthOut.connect(band);
    const echoIn = makeGain(0.42), echoes = [0, 1].map(() => audioCtx.createDelay(2.5)), cross = [0, 1].map(() => makeGain(0.52)), pans = audioCtx.createChannelMerger(2);
    chain(synthOut, echoIn, makeFilter('highpass', 350), echoes[0]);
    echoes.forEach((d, side) => { chain(d, makeFilter('lowpass', 2900, 0.5), cross[side], echoes[1 - side]); d.connect(pans, 0, side); });
    pans.connect(band); pans.connect(roomIn); synthOut.connect(roomIn);
    rack = { out, mix, buses, echoes, organIn, drives, turnLeslie: toLeslie.turn, drive: null, speed: '' };
    return rack;
  }

  function keep(node, layer, end, gain) {
    const voice = { node, layer, gain };
    voices.add(voice);
    node.onended = () => voices.delete(voice);
  }

  function playSample(name, layer, time, gain, rate = 1, len = 0, release = 0.06) {
    const buf = buffers[name];
    if (!buf) return;
    const src = audioCtx.createBufferSource(), g = audioCtx.createGain();
    src.buffer = buf; src.playbackRate.value = rate;
    g.gain.setValueAtTime(gain, time);
    let end = time + buf.duration / rate;
    if (len && time + len + release < end) {
      g.gain.setValueAtTime(gain, time + len);
      g.gain.linearRampToValueAtTime(0, time + len + release);
      end = time + len + release;
    }
    src.connect(g); g.connect(getRack().buses[layer]);
    src.start(time); src.stop(end + 0.01);
    keep(src, layer, end, g);
  }

  // Cada nota del bajo está grabada. Cuando se repite, se alterna con la de al lado, llevada a su altura:
  // como un bajista, que no da dos veces el mismo golpe exacto
  const NEARBY = [0, 1, 0, -1];
  function playBass(midi, time, gain, len) {
    if (music.bass === 'sintetizador') { playSynthBass(midi, time, gain, len); return; }
    const letter = BASSES.find(([id]) => id === music.bass)[2];
    let from = midi + NEARBY[music.takes++ % 4];
    if (!buffers[letter + from]) from = midi;
    playSample(letter + from, 'bajo', time, gain, Math.pow(2, (midi - from) / 12 - (window.MUSICA_AFINACION[music.bass][letter + from] || 0) / 1200), len, 0.045);
  }

  const toHz = midi => 440 * Math.pow(2, (midi - 69) / 12);

  /**
   * Bajo de sintetizador, como los de los setenta: tres osciladores apenas desafinados, un filtro que se abre con cada golpe
   * y se cierra enseguida, y un poco de saturación. La nota se sostiene pareja hasta que termina.
   */
  let synthDrive = null;
  function playSynthBass(midi, time, gain, len) {
    const bus = getRack().buses.bajo;
    if (!synthDrive || synthDrive.context !== audioCtx) { synthDrive = makeDrive(1.6); chain(synthDrive, makeGain(0.4), bus); }
    const hz = toHz(midi), off = time + len, stop = off + 0.2;
    const g = makeGain(0), one = makeFilter('lowpass', 200, 0.9), two = makeFilter('lowpass', 200, 2.6);
    [one, two].forEach(f => {
      f.frequency.setValueAtTime(Math.min(2400, 700 + hz * 14), time - 0.002);
      f.frequency.setTargetAtTime(hz * 4.2, time + 0.01, 0.11);
      f.frequency.setTargetAtTime(hz * 2, off, 0.04);
    });
    g.gain.setValueAtTime(0, time - 0.001);
    g.gain.linearRampToValueAtTime(0.5 * gain, time + 0.001);
    g.gain.setTargetAtTime(0.36 * gain, time + 0.02, 0.12);
    g.gain.setTargetAtTime(0, off, 0.018);
    chain(one, two, g, synthDrive);
    [['sawtooth', 1, -5, 0.5], ['sawtooth', 1, 6, 0.5], ['square', 1, 0, 0.32]].forEach(([type, ratio, cents, level]) => {
      const osc = audioCtx.createOscillator();
      osc.type = type; osc.frequency.value = hz * ratio; osc.detune.value = cents;
      chain(osc, makeGain(level), one);
      osc.start(Math.max(audioCtx.currentTime, time - 0.5 / hz)); osc.stop(stop);   // un poco antes, para que el golpe de la onda caiga justo
      keep(osc, 'bajo', stop, g);
    });
  }

  /**
   * Un Hammond suma nueve sonidos puros por tecla, y cada registro dice cuánto entra de cada uno, de 0 a 8.
   * Acá es igual: una onda por tecla, armada con esos nueve, más el «clic» del contacto y, si va, la percusión del ataque.
   */
  const DRAWBARS = [1, 3, 2, 4, 6, 8, 10, 12, 16];   // 16', 5⅓', 8', 4', 2⅔', 2', 1⅗', 1⅓', 1', contados desde una octava abajo
  const organWaves = {};
  function getOrganWave(bars) {
    const saved = organWaves[bars];
    if (saved && saved.ctx === audioCtx) return saved.wave;
    const imag = new Float32Array(17);
    [...bars].forEach((d, i) => { if (d !== '0') imag[DRAWBARS[i]] = Math.pow(10, (Number(d) - 8) * 3 / 20) * (i ? 1 : 0.6); });
    const size = Math.sqrt(imag.reduce((sum, v) => sum + v * v, 0));
    const wave = audioCtx.createPeriodicWave(new Float32Array(17), imag.map(v => v / size), { disableNormalization: true });
    organWaves[bars] = { ctx: audioCtx, wave };
    return wave;
  }
  let noise = null;
  function getNoise() {
    if (noise) return noise;
    noise = audioCtx.createBuffer(1, Math.floor(audioCtx.sampleRate * 0.5), audioCtx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return noise;
  }

  function playOrgan({ midis, len, gain, swell }, time, beatSecs) {
    const { organIn, drives } = getRack();
    const idea = getIdea();
    if (rack.drive !== idea.drive) { Object.entries(drives).forEach(([d, g]) => g.gain.setTargetAtTime(Number(d) === idea.drive ? 1 : 0, time, 0.01)); rack.drive = idea.drive; }
    const end = time + len * beatSecs;
    const pedal = makeGain(1);   // el pedal de expresión
    if (swell) { pedal.gain.setValueAtTime(0.35, time); pedal.gain.linearRampToValueAtTime(1.15, time + (end - time) * 0.75); pedal.gain.linearRampToValueAtTime(0.7, end); }
    pedal.connect(organIn);
    midis.forEach((midi, i) => {
      const t = time + i * 0.0025;   // los dedos no bajan todos juntos
      const osc = audioCtx.createOscillator(), g = makeGain(0);
      osc.setPeriodicWave(getOrganWave(idea.bars));
      osc.frequency.value = toHz(midi) / 2;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(gain * 0.3, t + 0.004);
      g.gain.setValueAtTime(gain * 0.3, Math.max(t + 0.005, end));
      g.gain.linearRampToValueAtTime(0, Math.max(t + 0.005, end) + 0.018);
      osc.connect(g); g.connect(pedal);
      osc.start(t); osc.stop(end + 0.05);
      keep(osc, 'acordes', end, g);
      if (idea.click) {
        const perc = audioCtx.createOscillator(), pg = makeGain(0);
        perc.frequency.value = toHz(midi) * 3;
        pg.gain.setValueAtTime(0, t); pg.gain.linearRampToValueAtTime(gain * 0.26, t + 0.002); pg.gain.setTargetAtTime(0, t + 0.004, 0.09);
        perc.connect(pg); pg.connect(pedal); perc.start(t); perc.stop(t + 0.6);
        keep(perc, 'acordes', t + 0.6, pg);
      }
    });
    const tick = audioCtx.createBufferSource(), tg = makeGain(0);
    tick.buffer = getNoise();
    tg.gain.setValueAtTime(gain * 0.11, time); tg.gain.setTargetAtTime(0, time + 0.002, 0.0035);
    chain(tick, makeFilter('bandpass', 2600, 0.7), tg, pedal);
    tick.start(time, 0.1); tick.stop(time + 0.04);
    keep(tick, 'acordes', time + 0.04, tg);
  }

  // Los sonidos de sinte
  function playSynth(part, time, beatSecs) {
    const { sinte } = getRack().buses;
    const len = part.len * beatSecs, end = time + len;
    const at = makeGain(getIdea().trim[1]);
    if (part.side && audioCtx.createStereoPanner) { const pan = audioCtx.createStereoPanner(); pan.pan.value = part.side; chain(at, pan, sinte); } else at.connect(sinte);
    const osc = (type, freq, cents, to, until, g) => { const o = audioCtx.createOscillator(); o.type = type; o.frequency.value = freq; o.detune.value = cents; o.connect(to); o.start(time); o.stop(until); keep(o, 'sinte', until, g); return o; };

    if (part.type === 'solo') {   // una sola voz, que se desliza entre las notas y vibra
      const tone = makeFilter('lowpass', 900, 7), g = makeGain(0), stop = end + 0.6;
      g.gain.setValueAtTime(0, time);
      part.line.forEach(([beat, midi], i) => {
        const t = time + beat * beatSecs, off = time + (part.line[i + 1]?.[0] ?? part.len) * beatSecs;
        g.gain.setTargetAtTime(0.3 * part.gain, t, 0.02);
        g.gain.setTargetAtTime(0.13 * part.gain, t + 0.12, 0.25);
        tone.frequency.setTargetAtTime(3200, t, 0.03);
        tone.frequency.setTargetAtTime(1100, t + 0.09, 0.22);
        if (i === part.line.length - 1) g.gain.setTargetAtTime(0, off, 0.09);
      });
      chain(tone, g, at);
      const shake = makeSwing(5.4), depth = makeGain(0);
      depth.gain.setValueAtTime(0, time); depth.gain.linearRampToValueAtTime(16, time + 1.5 * beatSecs);
      shake.connect(depth); shake.stop(stop);
      [['sawtooth', -8, 1], ['square', 7, 1], ['sawtooth', 0, 0.5]].forEach(([type, cents, ratio]) => {
        const o = osc(type, toHz(part.line[0][1]) * ratio, cents, tone, stop, g);
        depth.connect(o.detune);
        part.line.forEach(([beat, midi], i) => { if (i) o.frequency.setTargetAtTime(toHz(midi) * ratio, time + beat * beatSecs, 0.045); });
      });
    } else if (part.type === 'bubble') {
      const tone = makeFilter('lowpass', 400, 17), g = makeGain(0), stop = end + 0.25, peak = 700 + 3600 * part.color;
      tone.frequency.setValueAtTime(peak * 0.35, time); tone.frequency.exponentialRampToValueAtTime(peak, time + 0.025); tone.frequency.exponentialRampToValueAtTime(260, time + 0.24);
      g.gain.setValueAtTime(0, time); g.gain.linearRampToValueAtTime(0.2 * part.gain, time + 0.004); g.gain.setTargetAtTime(0, time + Math.min(len, 0.16), 0.045);
      chain(tone, g, at);
      osc('sawtooth', toHz(part.midi - 12), -5, tone, stop, g); osc('square', toHz(part.midi - 12), 6, tone, stop, g);
    } else if (part.type === 'stab') {
      const tone = makeFilter('bandpass', 1500, 1.4), g = makeGain(0), stop = end + 0.3;
      tone.frequency.setValueAtTime(2600, time); tone.frequency.exponentialRampToValueAtTime(700, time + 0.25);
      g.gain.setValueAtTime(0, time); g.gain.linearRampToValueAtTime(0.34 * part.gain, time + 0.004); g.gain.setTargetAtTime(0, end, 0.04);
      chain(tone, g, at);
      part.midis.forEach(m => { osc('sawtooth', toHz(m), -9, tone, stop, g); osc('sawtooth', toHz(m), 9, tone, stop, g); });
    } else if (part.type === 'fall') {   // una sirena que cae
      const g = makeGain(0), stop = end + 0.2;
      g.gain.setValueAtTime(0, time); g.gain.linearRampToValueAtTime(0.13 * part.gain, time + 0.03); g.gain.setTargetAtTime(0, end - 0.25, 0.1);
      g.connect(at);
      const o = osc('triangle', toHz(part.midi), 0, g, stop, g);
      o.frequency.setValueAtTime(toHz(part.midi), time); o.frequency.exponentialRampToValueAtTime(toHz(part.midi - 31), end);
      const shake = makeSwing(9); swing(shake, 70, o.detune); shake.stop(stop);
    } else if (part.type === 'sweep') {   // un acorde que se abre y se cierra, latiendo con el pulso
      const tone = makeFilter('lowpass', 300, 9), g = makeGain(0), chop = makeGain(0.62), stop = end + 0.4;
      const [from, to] = part.isUp ? [260, 3400] : [3400, 260];
      tone.frequency.setValueAtTime(from, time); tone.frequency.exponentialRampToValueAtTime(to, end);
      const beat = makeSwing(part.wobble / beatSecs, 0.25); swing(beat, 0.38, chop.gain); beat.stop(stop);
      g.gain.setValueAtTime(0, time); g.gain.linearRampToValueAtTime(0.075 * part.gain, time + 0.05); g.gain.setValueAtTime(0.075 * part.gain, end - 0.02); g.gain.linearRampToValueAtTime(0, end + 0.25);
      chain(tone, chop, g, at);
      part.midis.forEach(m => { osc('sawtooth', toHz(m), -11, tone, stop, g); osc('sawtooth', toHz(m), 11, tone, stop, g); });
    } else {   // «space»: una campanita que se aleja
      const g = makeGain(0), stop = end + 0.9;
      g.gain.setValueAtTime(0, time); g.gain.linearRampToValueAtTime(0.15 * part.gain, time + 0.006); g.gain.setTargetAtTime(0, time + 0.03, 0.2);
      const tone = makeFilter('lowpass', 5200, 1);
      chain(tone, g, at);
      osc('triangle', toHz(part.midi), -6, tone, stop, g); osc('triangle', toHz(part.midi), 6, tone, stop, g);
      const bend = audioCtx.createOscillator(), bg = makeGain(toHz(part.midi) * 1.6);
      bend.frequency.value = toHz(part.midi) * 3.01; bg.gain.setTargetAtTime(0, time, 0.08);
      const carrier = osc('sine', toHz(part.midi), 0, tone, stop, g);
      bend.connect(bg); bg.connect(carrier.frequency); bend.start(time); bend.stop(stop);
    }
  }

  function hush(layer) {   // saca una parte: baja en un instante, sin clic, y no queda nada programado
    const now = audioCtx.currentTime;
    voices.forEach(v => {
      if (layer && v.layer !== layer) return;
      try {
        v.gain.gain.cancelScheduledValues(now);
        v.gain.gain.setTargetAtTime(0, now, 0.02);
        v.node.stop(now + 0.12);
      } catch (_) {}
    });
  }

  // Lo que cae en este lugar del ritmo. `time` es el mismo que usa la batería: por eso van siempre juntos
  function playPlace(stepIdx, step, time) {
    const beatSecs = 60 / state.bpm;
    const barIdx = state.seqActiveMeasure;
    if (stepIdx === 0) {
      music.bar = music.fresh ? 0 : (music.bar + 1) % getTurnLength();
      music.fresh = false;
      if (music.nextIdea !== null) { music.idea = music.nextIdea; music.nextIdea = null; }
      LAYERS.forEach(([id]) => { music.live[id] = music.on[id]; });
      if (music.bar % getBars().length !== barIdx) music.bar = barIdx;
      music.shown.push({ bar: music.bar });
      getRack().echoes.forEach(d => d.delayTime.setTargetAtTime(Math.min(2.4, beatSecs * (step.slots === 3 ? 2 / 3 : 0.75)), time, 0.01));
    }
    const places = readPlaces(barIdx);
    const place = places[stepIdx];
    if (!place) return;
    const { at, len } = place;
    if (music.live.bajo) {
      const notes = getBass(music.bar);
      const k = notes.findIndex(n => n.i === stepIdx);
      if (k >= 0) playBass(notes[k].midi, time, place.slot === 0 ? 1 : 0.9, getBassLength(notes, k, places) * beatSecs);
    }
    getParts(music.bar).forEach(part => {
      if (!music.live[part.layer] || part.at < at - 1e-4 || part.at >= at + len - 1e-4) return;
      const t = Math.max(audioCtx.currentTime + 0.002, time + (part.at - at) * beatSecs - (part.early || 0));
      if (part.type === 'organ') playOrgan(part, t, beatSecs);
      else if (part.type === 'leslie') { getRack(); if (rack.speed !== part.speed) { rack.speed = part.speed; rack.turnLeslie(part.speed, t); } }
      else if (part.layer === 'sinte') playSynth(part, t, beatSecs);
      else playSample(part.type, 'perc', t, part.gain);
    });
  }

  /* ---------- 3. EL ENGANCHE CON LA APP: cada función hace lo de siempre, y después lo de acá ---------- */

  const isCreatorOpen = () => state.stage === 'crear';
  const isLive = () => music.open && music.ready && isCreatorOpen() && state.isPlaying;

  const appStepSound = triggerStepSound;
  triggerStepSound = function (step, time) {
    if (!isLive()) return appStepSound(step, time);
    if (!music.mute) throughRack(() => appStepSound(step, time));
    try { playPlace(state.stepPointer, step, time); } catch (e) { console.error(e); }
  };

  // Mientras hay música, la batería pasa por la misma mesa: así todo junto no satura y queda exactamente en el mismo lugar.
  // Los golpes de la app van a audioCtx.destination; acá, solo por este golpe, ese lugar es la entrada de la mesa
  function throughRack(play) {
    const { bateria } = getRack().buses;
    Object.defineProperty(audioCtx, 'destination', { value: bateria, configurable: true });
    try { play(); } finally { delete audioCtx.destination; }
  }

  const appStop = stopPlayback;
  stopPlayback = function () {
    appStop();
    music.fresh = true;
    music.shown.length = 0;
    music.live = {};
    if (audioCtx) hush();
    if (music.open) { music.view = 0; if (music.nextIdea !== null) { music.idea = music.nextIdea; music.nextIdea = null; } render(); }
  };

  const appFlash = flashColumn;
  flashColumn = function (idx, isFinal) {
    appFlash(idx, isFinal);
    if (!music.open || !state.isPlaying) return;
    if (idx === 0 && music.shown.length) { music.view = music.shown.shift().bar; render(); }
    lightNote(idx);
  };

  const appRender = renderApp;
  renderApp = function () {
    appRender();
    if (music.open && !isCreatorOpen()) close();
    putButton();
    if (music.open) { syncView(); render(); }
  };

  const appScore = renderSingleLineScore;
  renderSingleLineScore = function (pattern) {
    appScore(pattern);
    if (music.open && isCreatorOpen()) { syncView(); render(); }
  };

  /**
   * Con la pantallita abierta tienen que verse juntos el dibujo, la música y Reproducir. En un monitor entran sin tocar nada.
   * En una notebook o en el celular, la página baja un poco (se va de vista el menú) y, si no alcanza, el dibujo se achica.
   * Cerrada, todo queda como siempre.
   */
  const topOf = id => document.getElementById(id).getBoundingClientRect().top + window.scrollY;
  const getOver = () => elPanel.getBoundingClientRect().bottom + window.scrollY + 8 - (window.innerHeight - 8 - document.getElementById('controls-card').offsetHeight);
  const getMaxScroll = () => topOf(window.innerWidth >= 700 && window.innerHeight >= 700 ? 'creator-name' : 'score-line') - 6;
  const appFit = fitLanes;
  fitLanes = function () {
    appFit();
    const row = elScoreLine.querySelector('.lane-row');
    if (!music.open || !isCreatorOpen() || state.isFullscreen || !elPanel || !row) return;
    for (let pass = 0; pass < 2; pass++) {
      const over = getOver() - getMaxScroll();
      if (over <= 0) return;
      const rowH = row.offsetHeight;
      elScoreLine.style.setProperty('--lane', Math.floor(Math.max(34, rowH - over / 3) * getLaneFactor(rowH)) + 'px');
    }
  };
  function showAll() {
    if (!elPanel || state.isFullscreen) return;
    const top = Math.min(getMaxScroll(), Math.max(0, getOver()));
    if (top > window.scrollY + 2) window.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  const syncView = () => { if (!state.isPlaying) { const n = getBars().length, b = Math.min(state.seqActiveMeasure, n - 1); if (music.view >= getTurnLength() || music.view % n !== b) music.view = b; } };

  /* ---------- 4. LA PANTALLITA ---------- */

  const style = document.createElement('style');
  style.textContent = `
    #btn-musica { display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 12px; border-radius: 10px; border: 1px solid rgba(167, 139, 250, .75); background: rgba(124, 58, 237, .2); color: #ddd6fe; font-size: 13px; font-weight: 900; line-height: 1.3; }
    #btn-musica:hover { background: rgba(124, 58, 237, .38); color: #fff; }
    #btn-musica.is-on { background: #ddd6fe; color: #2e1065; border-color: #ddd6fe; }
    #btn-musica svg { width: 15px; height: 15px; }
    #btn-musica .mz-short { display: none; }
    #mz { border-radius: 24px; background: #171430; border: 1px solid rgba(167, 139, 250, .5); padding: 10px 12px 12px; display: flex; flex-direction: column; gap: 9px; color: #ede9fe; }
    .fullscreen-mode #mz { display: none; }
    #mz-strip { position: relative; height: 44px; }
    #mz-strip .mz-cell { position: absolute; top: 0; height: 44px; display: flex; align-items: center; justify-content: center; padding: 0 1px; }
    #mz-strip .mz-cell i { width: 5px; height: 5px; border-radius: 50%; background: rgba(196, 181, 253, .38); }
    #mz-strip .mz-cell:hover i { background: #c4b5fd; transform: scale(1.8); }
    #mz-strip .mz-cell b { width: 100%; max-width: 74px; height: 28px; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #4c1d95; border: 1px solid #a78bfa; color: #fff; font-size: 14px; font-weight: 800; letter-spacing: -.2px; white-space: nowrap; transform: translateY(var(--up)); }
    #mz-strip .mz-cell.is-mine b { border-style: dashed; border-width: 2px; }
    #mz-strip .mz-cell.is-now b { background: #ede9fe; color: #2e1065; }
    #mz-strip .mz-cell.is-picking b, #mz-strip .mz-cell.is-picking i { outline: 2px solid #fff; outline-offset: 2px; }
    #mz-strip.is-off b { background: transparent; color: #a5a0c8; border-color: rgba(167, 139, 250, .35); }
    .mz-row { display: flex; flex-wrap: wrap; align-items: stretch; gap: 8px; }
    .mz-pad { flex: 1 1 0; min-width: 112px; min-height: 52px; border-radius: 14px; border: 1px solid rgba(167, 139, 250, .4); background: #1f1b3d; color: #b8b2dc; font-size: 15px; font-weight: 900; display: flex; align-items: center; justify-content: center; gap: 8px; }
    .mz-pad:hover { border-color: #c4b5fd; color: #fff; }
    .mz-pad i { width: 9px; height: 9px; border-radius: 50%; border: 2px solid currentColor; flex-shrink: 0; }
    .mz-pad.is-on { background: #7c3aed; border-color: #c4b5fd; color: #fff; }
    .mz-pad.is-on i { background: #fff; }
    .mz-pad.is-waiting { animation: mz-wait .5s steps(2, jump-none) infinite alternate; }
    @keyframes mz-wait { from { opacity: 1; } to { opacity: .45; } }
    @media (prefers-reduced-motion: reduce) { .mz-pad.is-waiting { animation: none; opacity: .6; } }
    .mz-box { flex-shrink: 0; display: flex; align-items: center; border-radius: 14px; border: 1px solid rgba(167, 139, 250, .4); background: #1f1b3d; min-height: 44px; overflow: hidden; font-size: 13.5px; font-weight: 800; color: #ede9fe; }
    .mz-box button { align-self: stretch; padding: 0 12px; font-weight: 800; color: inherit; min-width: 40px; white-space: nowrap; }
    .mz-box button:hover { background: rgba(255, 255, 255, .09); }
    .mz-box button.is-sel { background: #ede9fe; color: #2e1065; }
    #mz-idea span { min-width: 56px; text-align: center; white-space: nowrap; }
    #mz-chords { gap: 3px; padding: 0 3px; flex: 1 1 auto; justify-content: center; }
    #mz-chords button { padding: 0 7px; margin: 4px 0; border-radius: 10px; min-width: 44px; flex: 1 0 auto; }
    #mz-chords button.is-sel { background: #ede9fe; color: #2e1065; }
    #mz-more, #mz-bass { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
    #mz-more:empty { display: none; }
    #mz-volume { margin-left: auto; display: flex; align-items: center; gap: 10px; height: 38px; font-size: 13.5px; font-weight: 800; color: #ede9fe; }
    #mz-volume input { width: 210px; height: 38px; margin: 0; accent-color: #a78bfa; cursor: pointer; }
    #mz-bass p, #mz-more p { font-size: 12.5px; font-weight: 700; color: #c4b5fd; margin-right: 4px; }
    #mz-bass button, #mz-more button { min-width: 44px; height: 38px; padding: 0 10px; border-radius: 10px; border: 1px solid rgba(167, 139, 250, .5); background: #241f47; font-size: 14px; font-weight: 800; color: #fff; }
    #mz-bass button:hover, #mz-more button:hover { background: #3b2f78; }
    #mz-bass button.is-sel, #mz-more button.is-sel { background: #ede9fe; color: #2e1065; }
    #mz-more button.is-plain { background: transparent; color: #c4b5fd; }
    @media (max-width: 999px) { #mz-chords { flex-basis: 100%; } }
    @media (max-width: 639px) {
      #btn-musica { height: 22px; padding: 0 9px; font-size: 12px; }
      #btn-save-creation ~ #btn-musica { gap: 4px; padding: 0 7px; } #btn-save-creation ~ #btn-musica .mz-long { display: none; } #btn-save-creation ~ #btn-musica .mz-short { display: inline; }
      #mz { padding: 8px; border-radius: 20px; }
      .mz-pad { flex: 1 1 calc(50% - 4px); min-height: 46px; }
      #mz-idea, #mz-key, #mz-drums { flex: 1 1 calc(50% - 4px); justify-content: space-between; }
      #mz-drums { flex-basis: 100%; } #mz-drums button { flex: 1; }
      #mz-key button { flex: 1; }
      #mz-volume { margin-left: 0; flex: 1 1 100%; } #mz-volume input { flex: 1; width: auto; min-width: 0; }
      #mz-strip .mz-cell b { font-size: 11px; border-radius: 6px; letter-spacing: -.5px; overflow: visible; }
    }
    @media (max-width: 359px) { .mz-box button { padding: 0 6px; min-width: 32px; } .mz-box { font-size: 12.5px; } }
    @media (min-width: 1000px) { #mz-chords { flex: 0 0 auto; } }
    @media (min-width: 1000px) and (max-height: 800px) { #mz { padding: 6px 12px 8px; gap: 6px; } .mz-pad { min-height: 46px; } }
  `;
  document.head.appendChild(style);

  const NOTE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6.5" cy="18" r="3"/><circle cx="17.5" cy="16" r="3"/><path d="M9.5 18V6l11-2v12"/></svg>';
  let elPanel = null;

  function putButton() {
    if (!isCreatorOpen() || document.getElementById('btn-musica')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btn-musica';
    btn.className = music.open ? 'is-on' : '';
    btn.setAttribute('aria-expanded', String(music.open));
    btn.setAttribute('aria-label', 'Musicalizar');
    btn.innerHTML = `${NOTE_ICON}<span><span class="mz-long">Musicalizar</span><span class="mz-short">Música</span></span>`;
    btn.addEventListener('click', e => { e.stopPropagation(); btn.blur(); if (music.open) { stopMusic(); close(); renderApp(); } else open(true); });
    elCreatorName.appendChild(btn);
  }

  const stopMusic = () => { if (audioCtx) hush(); };

  async function open(withSound) {
    if (music.open) return;
    music.open = true;
    elPanel = document.createElement('section');
    elPanel.id = 'mz';
    elPanel.setAttribute('aria-label', 'Musicalizar el ritmo');
    document.getElementById('score-card').after(elPanel);
    elPanel.addEventListener('click', onClick);
    music.fresh = true;
    music.live = {};
    renderApp();
    drawPanel();
    showAll();
    try {
      await loadSounds();
    } catch (_) {
      showToast('No se pudieron cargar los sonidos. Probá de nuevo');
      close();
      renderApp();
      return;
    }
    if (withSound && music.open && !state.isPlaying) startPlayback();
  }

  function close() {
    music.open = false;
    music.mute = false;
    music.live = {};
    music.picking = null;
    music.panel = '';
    elPanel?.remove();
    elPanel = null;
    document.getElementById('btn-musica')?.remove();
  }

  function onClick(e) {
    const btn = e.target.closest('button');
    if (!btn) return;
    const { act, val } = btn.dataset;
    if (act === 'pad') {
      music.on[val] = !music.on[val];
      if (!music.on[val]) { music.live[val] = false; if (audioCtx) hush(val); }
    } else if (act === 'idea') {
      const now = music.nextIdea ?? music.idea;
      const next = mod(now + Number(val), IDEAS.length);
      if (isLive()) music.nextIdea = next; else music.idea = next;   // sonando, entra en el próximo 1
      music.picking = null;
    } else if (act === 'drums') music.mute = val === 'yo';
    else if (act === 'bass') loadBass(val).then(() => { music.bass = val; render(); preview(33); }).catch(() => showToast('No se pudo cargar ese bajo. Probá de nuevo'));
    else if (act === 'open-key') { music.panel = music.panel === 'key' ? '' : 'key'; music.picking = null; }
    else if (act === 'key') { music.pc = Number(val); }
    else if (act === 'mode') { music.mode = val; music.picking = null; }
    else if (act === 'chord' && !state.isPlaying) {
      music.view = Number(val);
      music.picking = null;
      const bar = music.view % getBars().length;
      if (bar !== state.seqActiveMeasure) { state.seqActiveMeasure = bar; const keepView = music.view; renderApp(); music.view = keepView; }
      preview(getBass(music.view)[0]?.midi);
    } else if (act === 'cell') {
      const i = Number(val);
      const isSame = music.picking && music.picking.i === i && music.picking.bar === music.view;
      music.panel = '';
      music.picking = isSame ? null : { i, bar: music.view };
      if (!isSame && !getBass(music.view).some(n => n.i === i)) setNote(0, true);
    } else if (act === 'note') setNote(val === '' ? null : Number(val));
    else if (act === 'reset') { delete music.edits[getEditKey(music.picking.bar)]; music.picking = null; }
    else if (act === 'done') { music.picking = null; music.panel = ''; }
    render();
    fitScore();
    if (music.picking || music.panel) showAll();
  }

  function setNote(semis, isNew) {
    const { i, bar } = music.picking;
    const place = readPlaces(bar % getBars().length)[i];
    const value = isNew ? bassRoot(getTurn()[bar][0]) - bassRoot(0) : semis;
    (music.edits[getEditKey(bar)] ||= {})[place.at.toFixed(3)] = value;
    if (value === null) music.picking = null;
    else preview(bassRoot(0) + value);
  }

  function preview(midi) {
    if (!midi || state.isPlaying || !music.ready) return;
    hush();
    playBass(midi, audioCtx.currentTime + 0.01, 1, 0.9);
  }

  const elStripCells = () => document.getElementById('mz-strip');

  function drawPanel() {
    elPanel.innerHTML = `
      <div id="mz-strip" role="group" aria-label="Notas del bajo"></div>
      <div id="mz-more"></div>
      <div id="mz-bass" role="group" aria-label="Sonido del bajo"><p>Sonido del bajo</p>${BASSES.map(([id, name]) => `<button type="button" data-act="bass" data-val="${id}">${name}</button>`).join('')}
        <label id="mz-volume"><span>Volumen de la música</span><input type="range" min="0" max="100" step="1" value="${music.volume}"></label></div>
      <div class="mz-row">
        ${LAYERS.map(([id, name]) => `<button type="button" class="mz-pad" data-act="pad" data-val="${id}"><i></i>${name}</button>`).join('')}
        <div class="mz-box" id="mz-chords" role="group" aria-label="Acordes"></div>
        <div class="mz-box" id="mz-idea"><button type="button" data-act="idea" data-val="-1" aria-label="Idea anterior">◀</button><span aria-live="polite"></span><button type="button" data-act="idea" data-val="1" aria-label="Otra idea">▶</button></div>
        <div class="mz-box" id="mz-key"><button type="button" data-act="open-key"></button></div>
        <div class="mz-box" id="mz-drums" role="group" aria-label="Batería"><button type="button" data-act="drums" data-val="app">Con batería</button><button type="button" data-act="drums" data-val="yo">Sin batería</button></div>
      </div>`;
    const slider = elPanel.querySelector('#mz-volume input');
    slider.addEventListener('input', () => setVolume(Number(slider.value)));
    slider.addEventListener('change', () => { if (!slider.matches(':focus-visible')) slider.blur(); });   // para que la barra espaciadora siga siendo Reproducir
    slider.addEventListener('pointerup', () => slider.blur());
    slider.addEventListener('keydown', e => { if (e.code.startsWith('Arrow')) e.stopPropagation(); });
    render();
    fitScore();
  }

  function render() {
    if (!elPanel || !elPanel.firstElementChild) return;
    const turn = getTurn();
    if (music.picking && (!turn[music.picking.bar] || !readPlaces(music.picking.bar % getBars().length)[music.picking.i])) music.picking = null;   // cambió la figura o se sacó el compás
    const view = Math.min(music.view, turn.length - 1);
    elPanel.querySelectorAll('.mz-pad').forEach(b => {
      const id = b.dataset.val, on = music.on[id];
      b.classList.toggle('is-on', on);
      b.classList.toggle('is-waiting', on && isLive() && !music.live[id]);
      b.setAttribute('aria-pressed', String(on));
    });
    elPanel.querySelector('#mz-chords').innerHTML = turn.map((c, i) => `<button type="button" data-act="chord" data-val="${i}" class="${i === view ? 'is-sel' : ''}">${getChordName(c)}</button>`).join('');
    elPanel.querySelector('#mz-idea span').textContent = `Idea ${(music.nextIdea ?? music.idea) + 1} de ${IDEAS.length}`;
    elPanel.querySelector('#mz-key button').textContent = `Tono: ${getKeyName()} ▾`;
    elPanel.querySelectorAll('#mz-drums button').forEach(b => { const sel = (b.dataset.val === 'yo') === music.mute; b.classList.toggle('is-sel', sel); b.setAttribute('aria-pressed', String(sel)); });
    elPanel.querySelectorAll('#mz-bass button').forEach(b => { b.classList.toggle('is-sel', b.dataset.val === music.bass); b.setAttribute('aria-pressed', String(b.dataset.val === music.bass)); });
    renderStrip(turn, view);
    renderMore(turn);
  }

  // El bajo, justo debajo de cada columna del dibujo
  function renderStrip(turn, view) {
    const strip = elStripCells();
    const cols = [...elScoreLine.querySelectorAll('.step-col[data-idx]')];
    const left = strip.getBoundingClientRect().left;
    const notes = getBass(view);
    strip.classList.toggle('is-off', !music.on.bajo);
    strip.innerHTML = cols.map((col, i) => {
      const box = col.getBoundingClientRect();
      const note = notes.find(n => n.i === i);
      const name = note && getNoteName(note.midi, turn[view]);
      const isPicking = music.picking && music.picking.i === i && music.picking.bar === view;
      return `<button type="button" class="mz-cell ${note?.isMine ? 'is-mine' : ''} ${isPicking ? 'is-picking' : ''}" data-act="cell" data-val="${i}" style="left:${(box.left - left).toFixed(1)}px;width:${box.width.toFixed(1)}px" aria-label="${note ? `Bajo: ${name}. Cambiar` : 'Poner una nota de bajo'}">${note ? `<b style="--up:${((38 - note.midi) * 0.75).toFixed(1)}px">${name}</b>` : '<i></i>'}</button>`;
    }).join('');
  }

  function lightNote(idx) {
    elStripCells()?.querySelectorAll('.is-now').forEach(c => c.classList.remove('is-now'));
    const cell = elStripCells()?.children[idx];
    if (cell?.querySelector('b') && music.live.bajo) cell.classList.add('is-now');
  }

  function renderMore(turn) {
    const box = elPanel.querySelector('#mz-more');
    const { picking } = music;
    if (picking && picking.bar === music.view) {
      const note = getBass(picking.bar).find(n => n.i === picking.i);
      const now = note ? note.midi - bassRoot(0) : null;
      const options = [...SCALES[music.mode], 12].map(s => s - (bassRoot(0) + s > 47 ? 12 : 0));
      if (now !== null && !options.includes(now)) options.push(now);
      box.innerHTML = '<p>¿Qué nota?</p>' + options.sort((a, b) => a - b).map(s => `<button type="button" data-act="note" data-val="${s}" class="${s === now ? 'is-sel' : ''}">${getNoteName(bassRoot(0) + s, turn[picking.bar])}</button>`).join('')
        + '<button type="button" class="is-plain" data-act="note" data-val="">Sacarla</button>'
        + (music.edits[getEditKey(picking.bar)] ? '<button type="button" class="is-plain" data-act="reset">Como estaba</button>' : '')
        + '<button type="button" class="is-plain" data-act="done">Listo</button>';
    } else if (music.panel === 'key') {
      box.innerHTML = [['minor', 'Menor'], ['major', 'Mayor']].map(([id, name]) => `<button type="button" data-act="mode" data-val="${id}" class="${music.mode === id ? 'is-sel' : ''}">${name}</button>`).join('') + '<p style="margin:0 2px"></p>'
        + KEYS[music.mode].map(([l], pc) => `<button type="button" data-act="key" data-val="${pc}" class="${music.pc === pc ? 'is-sel' : ''}">${spell(l, pc)}</button>`).join('')
        + '<button type="button" class="is-plain" data-act="done">Listo</button>';
    } else box.innerHTML = music.ready ? '' : '<p>Cargando los sonidos…</p>';
  }

  window.addEventListener('resize', () => { if (music.open) requestAnimationFrame(render); });

  // Para los links de muestra: ?musica=2 abre la pantallita con esa idea, sin sonar hasta tocar Reproducir
  const wanted = new URLSearchParams(location.search).get('musica');
  putButton();
  if (wanted !== null && isCreatorOpen()) {
    music.idea = mod((parseInt(wanted, 10) || 1) - 1, IDEAS.length);
    if (/M$/.test(wanted)) { music.mode = 'major'; music.pc = 0; }
    open(false);
  }
  window.MUSICA = { music, getBass, getParts, getTurn, getChordName, getKeyName, getNoteName, getBassLength, readPlaces, IDEAS, LEVELS, loadBass, setVolume, newRack() { rack = null; synthDrive = null; noise = null; voices.clear(); } };   // para las pruebas
})();
