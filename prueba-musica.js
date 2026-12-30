/**
 * MUSICALIZAR: bajo, acordes, sinte y percusión sobre el ritmo del creador.
 *
 * Va aparte a propósito: no cambia nada de la app. Se engancha en cuatro de sus funciones (las llama igual que siempre
 * y suma lo suyo), pone un botón al lado del nombre del ritmo y, al tocarlo, despliega su pantallita. Si este archivo
 * no carga, la app anda como si no existiera. Los sonidos se bajan recién al tocar el botón.
 */
(() => {
  'use strict';
  if (typeof state === 'undefined' || typeof triggerStepSound !== 'function') return;

  const SOUNDS_FILE = 'prueba-sonidos.js?2';

  /* ---------- 1. LO QUE SUENA ---------- */

  // Un acorde es [semitonos desde la tónica, tipo, grado de la escala]. El grado sirve para escribir bien su nombre
  const TYPES = { M: [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11] };
  const TYPE_NAMES = { M: '', m: ' m', 7: '7', m7: ' m7', maj7: ' maj7' };
  const IDEAS = [
    { minor: [[0, 'm', 1], [8, 'M', 6], [3, 'M', 3], [10, 'M', 7]], major: [[0, 'M', 1], [7, 'M', 5], [9, 'm', 6], [5, 'M', 4]], bass: 'raiz', keys: 'largo', synth: 'arpegio', perc: 'shaker', pad: 1 },
    { minor: [[0, 'm', 1], [10, 'M', 7], [8, 'M', 6], [10, 'M', 7]], major: [[0, 'M', 1], [10, 'M', 7], [5, 'M', 4], [0, 'M', 1]], bass: 'octavas', keys: 'contra', synth: 'riff', perc: 'palmas', pad: .5 },
    { minor: [[0, 'm7', 1], [5, '7', 4], [0, 'm7', 1], [5, '7', 4]], major: [[0, '7', 1], [5, '7', 4], [0, '7', 1], [5, '7', 4]], bass: 'melodia', keys: 'corte', synth: 'riff', perc: 'palmas', pad: 0 },
    { minor: [[0, 'm', 1], [5, 'm', 4], [10, 'M', 7], [3, 'M', 3]], major: [[0, 'M', 1], [9, 'm', 6], [5, 'M', 4], [7, 'M', 5]], bass: 'quintas', keys: 'largo', synth: 'campanas', perc: 'pandereta', pad: 1 },
    { minor: [[0, 'm7', 1], [5, 'm7', 4], [0, 'm7', 1], [7, '7', 5]], major: [[0, '7', 1], [5, '7', 4], [0, '7', 1], [7, '7', 5]], bass: 'negras', keys: 'charleston', synth: 'campanas', perc: 'shaker', pad: 0 },
    { minor: [[0, 'm', 1], [0, 'm', 1], [8, 'M', 6], [10, 'M', 7]], major: [[0, 'M', 1], [0, 'M', 1], [5, 'M', 4], [7, 'M', 5]], bass: 'raiz', keys: 'tambor', synth: 'arpegio', perc: 'pandereta', pad: .6 }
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
  const LAYERS = [['bajo', 'Bajo'], ['acordes', 'Acordes'], ['sinte', 'Sinte'], ['perc', 'Percusión']];

  const music = {
    open: false, ready: false, loading: null,
    on: { bajo: true, acordes: true, sinte: false, perc: false },   // lo elegido
    live: {},                                                        // lo que ya entró: cada uno entra en el 1
    idea: 0, nextIdea: null, pc: 9, mode: 'minor', mute: false,
    bar: 0, fresh: true, shown: [], view: 0, edits: {}, picking: null, panel: ''
  };

  const mod = (n, m) => ((n % m) + m) % m;
  const near = (a, b) => Math.abs(a - b) < 1e-4;
  const getBars = () => state.creator.bars;
  const getIdea = () => IDEAS[music.idea];
  // Una vuelta son cuatro acordes; con un ritmo de 3 compases, tres, para que terminen juntos
  const getTurn = () => { const turn = getIdea()[music.mode]; return getBars().length === 3 ? [turn[0], turn[2], turn[3]] : turn; };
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
      const place = { i, at, len: s.dur / 4, n: s.slots, slot: s.place, beat: s.beat, kick: !!s.kick, snare: !!s.snare && !s.drum && !s.ghost, cymbal: !!(s.cymbal || s.crash), hit: !!(s.snare || s.kick || s.cymbal || s.crash) };
      at += s.dur / 4;
      return place;
    });
  }

  const bassRoot = semis => 28 + mod(music.pc + semis - 28, 12);          // del Mi grave al Mi bemol de arriba
  const inBassRange = midi => { while (midi < 28) midi += 12; while (midi > 48) midi -= 12; return midi; };
  const inScale = midi => SCALES[music.mode].includes(mod(midi - music.pc, 12));
  const getEditKey = turnBar => `${music.idea}|${music.mode}|${turnBar}`;

  /**
   * El bajo de un compás: [{ i, at, midi }]. Va pegado al bombo.
   *   - en el 1, la nota del acorde; en los otros bombos, según la idea: la misma, la quinta, la octava o una frase corta
   *   - dos bombos en semicorcheas seguidas llevan la misma nota, para que no quede enredado
   *   - el último bombo, si cae en el pulso 4, va una nota al lado del acorde que viene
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
    const isOfChord = m => tones.includes(mod(m - root, 12));
    const clashes = m => [1, 11].includes(mod(m - root - tones[1], 12));
    const step = nextRoot === root ? null : [-1, -2, 1, 2].map(d => nextRoot + (nextRoot > root ? d : -d)).find(m => m >= 28 && m !== root && (isOfChord(m) || (inScale(m) && !clashes(m))));
    let notes = [];
    if (style === 'negras') {   // el bajo que camina: una nota por pulso
      const walk = [root, root + tones[1], fifth, step ?? root + 12 - (root > 36 ? 12 : 0)];
      notes = places.filter(p => p.slot === 0).map(p => ({ i: p.i, at: p.at, midi: walk[p.beat] }));
    } else {
      let hits = places.filter(p => p.kick);
      if (hits.length < 2) {    // con muy pocos bombos, además, el 1 y el final
        const last = places[places.length - 1];
        hits = places.filter(p => p.kick || p.at === 0 || (hits.length && p === last));
      }
      let before = null, order = 0;
      hits.forEach((p, k) => {
        const isGlued = before && p.at - before.at < 0.3;
        const isLast = k === hits.length - 1;
        let midi = root;
        if (p.at === 0) midi = root;
        else if (isGlued) midi = before.midi;
        else if (isLast && p.at >= 3 && step) midi = step;
        else {
          order += 1;
          if (style === 'octavas') midi = p.slot ? root + 12 : root;
          else if (style === 'quintas') midi = order % 2 ? fifth : root;
          else if (style === 'melodia') midi = [root, inBassRange(root + 10), root + 12, fifth][order % 4];
          else midi = isLast && k > 1 && turnBar % 2 ? fifth : root;
        }
        before = { i: p.i, at: p.at, midi };
        notes.push(before);
      });
    }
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
    const style = getIdea().bass;
    const gap = (notes[k + 1]?.at ?? 4) - notes[k].at;
    if (gap < 0.6) return gap * 0.9;
    if (style === 'octavas') return Math.min(gap * 0.8, 0.45);
    if (style === 'negras') return gap * 0.88;
    const snare = places.find(p => p.snare && p.at > notes[k].at + 0.4);
    const upTo = snare ? snare.at - notes[k].at : gap;      // deja aire para que se escuche el tambor
    return style === 'quintas' ? Math.min(gap * 0.95, 2) : Math.min(gap * 0.92, Math.max(0.5, upTo * 0.95));
  }

  // Las notas de un acorde, siempre en el mismo registro: así, de uno a otro casi no se mueven
  const getVoicing = chord => TYPES[chord[1]].map(t => 55 + mod(music.pc + chord[0] + t - 55, 12)).sort((a, b) => a - b);

  // Todo lo de un compás de la vuelta, menos el bajo: [{ layer, at, … }]
  function getParts(turnBar) {
    const idea = getIdea();
    const chord = getTurn()[turnBar];
    const voicing = getVoicing(chord);
    const places = readPlaces(turnBar % getBars().length);
    const out = [];
    const add = (layer, at, more) => out.push({ layer, at, ...more });
    const offbeat = beat => { const { n } = places.find(p => p.beat === beat); return n === 3 ? 2 / 3 : 0.5; };
    // Un shuffle no toca el golpe del medio de cada tresillo: lo demás tampoco
    const isShuffle = places.some(p => p.n === 3) && !places.some(p => p.n === 3 && p.slot === 1 && p.hit);
    const grid = places.filter(p => !(isShuffle && p.n === 3 && p.slot === 1));

    // Acordes: el teclado, y abajo un colchón
    const chordAt = (at, len, gain = 1) => add('acordes', at, { type: 'keys', midis: voicing, len, gain });
    if (idea.keys === 'largo') { chordAt(0, 2.4); chordAt(2 + offbeat(2), 1.4, 0.72); }
    if (idea.keys === 'contra') for (let b = 0; b < 4; b++) chordAt(b + offbeat(b), 0.28, 0.85);
    if (idea.keys === 'corte') { chordAt(0, 0.3); chordAt(1 + offbeat(1), 0.22, 0.8); chordAt(3 + offbeat(3), 0.22, 0.75); }
    if (idea.keys === 'charleston') { chordAt(0, 0.9); chordAt(1 + offbeat(1), 0.5, 0.8); }
    if (idea.keys === 'tambor') { chordAt(0, 0.9, 0.9); places.filter(p => p.snare && p.at > 0).slice(0, 4).forEach(p => chordAt(p.at, 0.4, 0.75)); }
    if (idea.pad) add('acordes', 0, { type: 'pad', midis: voicing, len: 4, gain: idea.pad });

    // Sinte: en la misma figura que el ritmo
    const high = [...voicing.slice(0, 3), voicing[0] + 12, voicing[1] + 12].map(m => m + 12);
    if (idea.synth === 'arpegio') {
      const path = music.idea ? [4, 3, 2, 1, 2, 3] : [0, 1, 2, 3, 4, 3, 2, 1];
      grid.forEach((p, k) => add('sinte', p.at, { type: 'pluck', midi: high[path[k % path.length]], len: p.len * 0.9, gain: p.slot ? 0.62 : 0.9 }));
    }
    if (idea.synth === 'riff') {   // pregunta y respuesta, en los lugares que deja libres el bombo
      const penta = [0, 1, 2, 3, 4, 5, 6, 7].map(k => 69 + mod(music.pc - 69, 12) + PENTA[music.mode][k % 5] + 12 * Math.floor(k / 5) - (mod(music.pc - 69, 12) > 6 ? 12 : 0));
      const free = grid.filter(p => !p.kick && p.at > (turnBar % 2 ? 0.9 : 1.9));
      const shape = turnBar % 2 ? [5, 4, 3, 2, 3, 0] : [2, 3, 4];
      const every = Math.max(1, Math.floor(free.length / shape.length));
      shape.forEach((note, k) => { const p = free[k * every]; if (p) add('sinte', p.at, { type: 'pluck', midi: penta[note], len: 0.45, gain: 0.95 }); });
    }
    if (idea.synth === 'campanas') [[0, 3], [1 + offbeat(1), 2], [3, 4]].forEach(([at, k]) => add('sinte', at, { type: 'bell', midi: high[k], len: 1.6, gain: 0.8 }));

    // Percusión
    grid.forEach((p, k) => add('perc', p.at, { type: k % 2 ? 'sh2' : 'sh1', gain: p.slot === 0 ? 0.8 : p.slot * 2 === p.n ? 0.6 : 0.38, early: 0.034 }));
    const back = places.filter(p => p.snare && p.slot === 0).map(p => p.at);
    if (idea.perc !== 'shaker') (back.length ? back : [1, 3]).forEach(at => add('perc', at, { type: idea.perc === 'palmas' ? 'clap' : 'tamb', gain: idea.perc === 'palmas' ? 0.75 : 0.7 }));
    return out;
  }

  /* ---------- 2. EL SONIDO ---------- */

  // A qué altura está grabada cada nota, medida. El bajo, un pelo corrida en algunas: se corrige al tocarla
  const BASS = [[28, 28.20], [30, 30.0], [33, 32.97], [36, 35.96], [39, 39.0], [42, 41.95], [45, 44.96], [48, 48.07]];
  const KEYBOARD = [48, 52, 56, 60, 64, 68, 72].map(m => [m, m + 0.01]);
  const LEVELS = { bajo: 0.62, acordes: 0.38, sinte: 0.62, perc: 0.85, bateria: 0.6 };
  const buffers = {};
  const voices = new Set();
  let rack = null;

  function loadSounds() {
    if (music.loading) return music.loading;
    music.loading = new Promise((resolve, reject) => {
      if (window.MUSICA_SONIDOS) return resolve();
      const tag = document.createElement('script');
      tag.src = SOUNDS_FILE;
      tag.onload = resolve;
      tag.onerror = () => { tag.remove(); reject(new Error('sin sonidos')); };
      document.head.appendChild(tag);
    }).then(() => initAudio()).then(() => Promise.all(Object.entries(window.MUSICA_SONIDOS).map(async ([name, mp3]) => {
      const bytes = Uint8Array.from(atob(mp3), c => c.charCodeAt(0));
      const decoded = await new Promise((ok, bad) => audioCtx.decodeAudioData(bytes.buffer, ok, bad));
      const data = decoded.getChannelData(0);
      const peak = data.reduce((most, v) => Math.max(most, Math.abs(v)), 0);
      const start = Math.max(0, data.findIndex(v => Math.abs(v) > peak * 0.12) - 60);   // el silencio que agrega el MP3: el ataque tiene que caer justo
      const buf = audioCtx.createBuffer(1, data.length - start, decoded.sampleRate);
      buf.getChannelData(0).set(data.subarray(start));
      buffers[name] = buf;
    }))).then(() => { music.ready = true; render(); }).catch(e => { music.loading = null; throw e; });
    return music.loading;
  }

  // La mesa: un volumen por parte, un poco de sala, y un limitador para que nunca sature
  function getRack() {
    if (rack) return rack;
    const gain = v => { const g = audioCtx.createGain(); g.gain.value = v; return g; };
    const out = gain(1);
    const glue = audioCtx.createDynamicsCompressor();
    glue.threshold.value = -12; glue.knee.value = 8; glue.ratio.value = 3; glue.attack.value = 0.006; glue.release.value = 0.14;
    const top = audioCtx.createWaveShaper();   // el tope: hasta 0,7 no toca nada, y de ahí en más redondea en vez de cortar
    top.curve = Float32Array.from({ length: 4097 }, (_, i) => { const x = (i / 2048 - 1) * 3, a = Math.abs(x); return Math.sign(x) * (a < 0.7 ? a : 0.7 + 0.27 * Math.tanh((a - 0.7) / 0.27)); });
    const toTop = gain(1.12 / 3);
    out.connect(glue); glue.connect(toTop); toTop.connect(top); top.connect(audioCtx.destination);
    const room = audioCtx.createConvolver();
    const len = Math.floor(audioCtx.sampleRate * 1.3);
    const wave = audioCtx.createBuffer(2, len, audioCtx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = wave.getChannelData(c); let soft = 0; for (let i = 0; i < len; i++) { soft += ((Math.random() * 2 - 1) - soft) * 0.35; d[i] = soft * Math.pow(1 - i / len, 3.2); } }
    room.buffer = wave;
    const roomIn = gain(0.32); roomIn.connect(room); room.connect(out);
    const echo = audioCtx.createDelay(2), again = gain(0.3), echoTone = audioCtx.createBiquadFilter(), echoIn = gain(0.34);
    echoTone.type = 'lowpass'; echoTone.frequency.value = 2400;
    echoIn.connect(echo); echo.connect(echoTone); echoTone.connect(again); again.connect(echo); echoTone.connect(out);
    const buses = {};
    Object.keys(LEVELS).forEach(id => { buses[id] = gain(LEVELS[id]); buses[id].connect(out); });
    buses.acordes.connect(roomIn); buses.sinte.connect(roomIn); buses.sinte.connect(echoIn);
    rack = { out, buses, echo };
    return rack;
  }

  function keep(node, time, end, gain) {
    const voice = { node, time, end, gain };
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
    keep(src, time, end, g);
  }

  function playPitched(table, prefix, layer, midi, time, gain, len, release) {
    const [name, real] = table.reduce((best, t) => (Math.abs(t[1] - midi) < Math.abs(best[1] - midi) ? t : best));
    playSample(prefix + name, layer, time, gain, Math.pow(2, (midi - real) / 12), len, release);
  }

  const toHz = midi => 440 * Math.pow(2, (midi - 69) / 12);

  // Los sonidos de sinte se fabrican: dos ondas apenas desafinadas por un filtro que se cierra
  function playSynth(kind, layer, midi, time, gain, len) {
    const SET = {
      pluck: { wave: 'sawtooth', spread: 7, attack: 0.004, decay: 0.28, level: 0.17, top: 3600, low: 520, fall: 0.2, tail: 0.12 },
      bell: { wave: 'triangle', spread: 4, attack: 0.004, decay: 0.9, level: 0.3, top: 4200, low: 1400, fall: 0.6, tail: 0.4 },
      pad: { wave: 'sawtooth', spread: 9, attack: 0.25, decay: 0, level: 0.05, top: 1050, low: 800, fall: 1.5, tail: 0.45 }
    }[kind];
    const g = audioCtx.createGain(), tone = audioCtx.createBiquadFilter();
    const peak = gain * SET.level, off = time + len, end = off + SET.tail;
    tone.type = 'lowpass'; tone.Q.value = kind === 'pluck' ? 2.5 : 0.7;
    tone.frequency.setValueAtTime(SET.top, time);
    tone.frequency.exponentialRampToValueAtTime(SET.low, time + SET.fall);
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(peak, time + SET.attack);
    if (SET.decay) g.gain.setTargetAtTime(peak * 0.12, time + SET.attack, SET.decay / 3);
    else g.gain.setValueAtTime(peak, Math.max(time + SET.attack, off));
    if (SET.decay) g.gain.setTargetAtTime(0, off, SET.tail / 4); else g.gain.linearRampToValueAtTime(0, end);
    tone.connect(g); g.connect(getRack().buses[layer]);
    [-SET.spread, SET.spread].forEach(cents => {
      const osc = audioCtx.createOscillator();
      osc.type = SET.wave; osc.frequency.value = toHz(midi); osc.detune.value = cents;
      osc.connect(tone); osc.start(time); osc.stop(end + 0.02);
      keep(osc, time, end, g);
    });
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
    const swing = p => time + (p - at) * beatSecs;
    const barIdx = state.seqActiveMeasure;
    if (stepIdx === 0) {
      music.bar = music.fresh ? 0 : (music.bar + 1) % getTurnLength();
      music.fresh = false;
      if (music.nextIdea !== null) { music.idea = music.nextIdea; music.nextIdea = null; }
      LAYERS.forEach(([id]) => { music.live[id] = music.on[id]; });
      if (music.bar % getBars().length !== barIdx) music.bar = barIdx;
      music.shown.push({ bar: music.bar, idea: music.idea });
      getRack().echo.delayTime.setValueAtTime(Math.min(1.9, beatSecs * (step.slots === 3 ? 2 / 3 : 0.75)), time);
    }
    const places = readPlaces(barIdx);
    const place = places[stepIdx];
    if (!place) return;
    const { at, len } = place;
    const before = new Set(voices);
    const tag = layer => voices.forEach(v => { if (!before.has(v) && !v.layer) v.layer = layer; });
    if (music.live.bajo) {
      const notes = getBass(music.bar);
      const k = notes.findIndex(n => n.i === stepIdx);
      if (k >= 0) playPitched(BASS, 'b_', 'bajo', notes[k].midi, time, at === 0 ? 1 : 0.88, getBassLength(notes, k, places) * beatSecs, 0.05);
      tag('bajo');
    }
    getParts(music.bar).forEach(part => {
      if (!music.live[part.layer] || part.at < at - 1e-4 || part.at >= at + len - 1e-4) return;
      const t = Math.max(audioCtx.currentTime + 0.002, swing(part.at) - (part.early || 0));
      if (part.type === 'keys') part.midis.forEach((m, i) => playPitched(KEYBOARD, 'k_', 'acordes', m, t + i * 0.006, part.gain * 0.9, part.len * beatSecs, 0.16));
      else if (part.type === 'pad') part.midis.forEach(m => playSynth('pad', 'acordes', m, t, part.gain, part.len * beatSecs - 0.1));
      else if (part.layer === 'sinte') playSynth(part.type, 'sinte', part.midi, t, part.gain, part.len * beatSecs);
      else playSample(part.type, 'perc', t, part.gain);
      tag(part.layer);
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
    .mz-pad { flex: 1 1 0; min-width: 104px; min-height: 52px; border-radius: 14px; border: 1px solid rgba(167, 139, 250, .4); background: #1f1b3d; color: #b8b2dc; font-size: 15px; font-weight: 900; display: flex; align-items: center; justify-content: center; gap: 8px; }
    .mz-pad:hover { border-color: #c4b5fd; color: #fff; }
    .mz-pad i { width: 9px; height: 9px; border-radius: 50%; border: 2px solid currentColor; flex-shrink: 0; }
    .mz-pad.is-on { background: #7c3aed; border-color: #c4b5fd; color: #fff; }
    .mz-pad.is-on i { background: #fff; }
    .mz-pad.is-waiting { animation: mz-wait .5s steps(2, jump-none) infinite alternate; }
    @keyframes mz-wait { from { opacity: 1; } to { opacity: .45; } }
    @media (prefers-reduced-motion: reduce) { .mz-pad.is-waiting { animation: none; opacity: .6; } }
    .mz-box { display: flex; align-items: center; border-radius: 14px; border: 1px solid rgba(167, 139, 250, .4); background: #1f1b3d; min-height: 44px; overflow: hidden; font-size: 13.5px; font-weight: 800; color: #ede9fe; }
    .mz-box button { align-self: stretch; padding: 0 12px; font-weight: 800; color: inherit; min-width: 40px; white-space: nowrap; }
    .mz-box button:hover { background: rgba(255, 255, 255, .09); }
    .mz-box button.is-sel { background: #ede9fe; color: #2e1065; }
    #mz-idea span { min-width: 56px; text-align: center; white-space: nowrap; }
    #mz-chords { gap: 3px; padding: 0 3px; flex: 1 1 auto; justify-content: center; }
    #mz-chords button { padding: 0 7px; margin: 4px 0; border-radius: 10px; min-width: 44px; flex: 1 1 0; }
    #mz-chords button.is-sel { background: #ede9fe; color: #2e1065; }
    #mz-more { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
    #mz-more:empty { display: none; }
    #mz-more p { font-size: 12.5px; font-weight: 700; color: #c4b5fd; margin-right: 4px; }
    #mz-more button { min-width: 44px; height: 38px; padding: 0 10px; border-radius: 10px; border: 1px solid rgba(167, 139, 250, .5); background: #241f47; font-size: 14px; font-weight: 800; color: #fff; }
    #mz-more button:hover { background: #3b2f78; }
    #mz-more button.is-sel { background: #ede9fe; color: #2e1065; }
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
      #mz-strip .mz-cell b { font-size: 11px; border-radius: 6px; letter-spacing: -.5px; overflow: visible; }
    }
    @media (min-width: 1000px) { .mz-row { flex-wrap: nowrap; } #mz-chords { flex: 0 1 auto; } }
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
    playPitched(BASS, 'b_', 'bajo', midi, audioCtx.currentTime + 0.01, 1, 0.7, 0.08);
  }

  const elStripCells = () => document.getElementById('mz-strip');

  function drawPanel() {
    elPanel.innerHTML = `
      <div id="mz-strip" role="group" aria-label="Notas del bajo"></div>
      <div id="mz-more"></div>
      <div class="mz-row">
        ${LAYERS.map(([id, name]) => `<button type="button" class="mz-pad" data-act="pad" data-val="${id}"><i></i>${name}</button>`).join('')}
        <div class="mz-box" id="mz-chords" role="group" aria-label="Acordes"></div>
        <div class="mz-box" id="mz-idea"><button type="button" data-act="idea" data-val="-1" aria-label="Idea anterior">◀</button><span aria-live="polite"></span><button type="button" data-act="idea" data-val="1" aria-label="Otra idea">▶</button></div>
        <div class="mz-box" id="mz-key"><button type="button" data-act="open-key"></button></div>
        <div class="mz-box" id="mz-drums" role="group" aria-label="Batería"><button type="button" data-act="drums" data-val="app">Con batería</button><button type="button" data-act="drums" data-val="yo">La toco yo</button></div>
      </div>`;
    render();
    fitScore();
  }

  function render() {
    if (!elPanel || !elPanel.firstElementChild) return;
    const turn = getTurn();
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
  window.MUSICA = { music, getBass, getParts, getTurn, getChordName, getKeyName, getNoteName, getBassLength, readPlaces, IDEAS, LEVELS, newRack() { rack = null; } };   // para las pruebas
})();
