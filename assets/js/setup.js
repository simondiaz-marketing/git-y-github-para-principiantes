(() => {
  'use strict';

  const NOT_FOUND = /not recognized|no se reconoce|command not found|comando no encontrado|no se encontr|not found/i;
  const EMAIL_FULL = /^[\w.+-]+@[\w-]+(?:\.[\w-]+)+$/;
  const clean = (value) => String(value || '').replace(/\r/g, '').trim();
  const EMPTY = { ok: false, msg: 'Pegá primero lo que mostró la terminal.' };

  const checks = {
    git(raw) {
      const text = clean(raw);
      if (!text) return EMPTY;
      const match = text.match(/git version\s+(\d+(?:\.\d+)+)/i);
      if (match) return { ok: true, msg: 'Perfecto: Git ' + match[1] + ' está instalado.', data: { git: match[1] } };
      if (/gh version/i.test(text)) return { ok: false, msg: 'Eso es GitHub CLI. Acá hace falta el resultado de git --version.' };
      if (NOT_FOUND.test(text)) return { ok: false, msg: 'La terminal no encuentra Git. Cerrá todas las terminales, abrí una nueva y probá de nuevo. Si sigue igual, mirá «Me aparece un error».' };
      return { ok: false, msg: 'No veo la versión de Git. Ejecutá git --version y pegá el resultado completo.' };
    },

    config(raw) {
      const text = clean(raw);
      if (!text) return EMPTY;
      if (NOT_FOUND.test(text)) return { ok: false, msg: 'La terminal no reconoce Git. Volvé al paso 1.' };
      const lines = text.split('\n').map((line) => line.trim()).filter(Boolean)
        .filter((line) => !/^[$>%#]?\s*git\s+config\b/i.test(line))
        .filter((line) => !/\b(MINGW\d*|MSYS\d*)\b/.test(line))
        .filter((line) => !/[%$#]\s*$/.test(line));
      let name = '';
      let email = '';
      const listMode = lines.some((line) => /^user\.(name|email)\s*=/i.test(line));
      if (listMode) {
        lines.forEach((line) => {
          const n = line.match(/^user\.name\s*=\s*(.+)$/i);
          const e = line.match(/^user\.email\s*=\s*(.+)$/i);
          if (n && !name) name = n[1].trim();
          if (e && !email) email = e[1].trim();
        });
      } else {
        lines.forEach((line) => {
          const value = line.replace(/^["']|["']$/g, '').trim();
          if (EMAIL_FULL.test(value)) { if (!email) email = value; } else if (!name && value) name = value;
        });
      }
      if (name && email && EMAIL_FULL.test(email)) {
        const tip = /@users\.noreply\.github\.com$/i.test(email) ? ' Usás el correo privado de GitHub: buena elección.' : '';
        return { ok: true, msg: 'Detectado: ' + name + ' · ' + email + '.' + tip, data: { name: name, email: email } };
      }
      if (name && !email) return { ok: false, msg: 'Veo un nombre («' + name + '») pero no el correo. Ejecutá también el segundo comando y pegá las dos líneas.' };
      if (email && !name) return { ok: false, msg: 'Veo el correo pero no el nombre. Ejecutá también el primer comando y pegá las dos líneas.' };
      return { ok: false, msg: 'No veo tu nombre ni tu correo. Si la terminal no mostró nada, esos datos no están registrados: volvé a ejecutar los comandos de arriba.' };
    },

    ghv(raw) {
      const text = clean(raw);
      if (!text) return EMPTY;
      const match = text.match(/gh version\s+(\d+(?:\.\d+)+)/i);
      if (match) return { ok: true, msg: 'Perfecto: GitHub CLI ' + match[1] + ' está instalado.', data: { gh: match[1] } };
      if (/git version/i.test(text)) return { ok: false, msg: 'Eso es Git. Acá hace falta el resultado de gh --version.' };
      if (NOT_FOUND.test(text)) return { ok: false, msg: 'La terminal no encuentra gh. Cerrá todas las terminales, abrí una nueva y probá de nuevo. Si sigue igual, reiniciá la computadora.' };
      return { ok: false, msg: 'No veo la versión de GitHub CLI. Ejecutá gh --version y pegá el resultado completo.' };
    },

    auth(raw) {
      const text = clean(raw);
      if (!text) return EMPTY;
      const accounts = [];
      const re = /Logged in to github\.com\s+(?:account|as)\s+([A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)/gi;
      let found;
      while ((found = re.exec(text)) !== null) {
        if (accounts.indexOf(found[1]) === -1) accounts.push(found[1]);
      }
      if (accounts.length === 1) return { ok: true, msg: 'Sesión iniciada como ' + accounts[0] + '. Confirmá que sea la cuenta que querés usar.', data: { account: accounts[0] } };
      if (accounts.length > 1) return { ok: true, msg: 'Hay ' + accounts.length + ' cuentas iniciadas (' + accounts.join(', ') + '). Revisá cuál figura como activa antes de seguir.', data: { account: accounts.join(', ') } };
      if (/invalid|expired|failed to log in/i.test(text)) return { ok: false, msg: 'Hay una sesión, pero venció o no es válida. Ejecutá gh auth login para iniciarla de nuevo.' };
      if (/not logged in|you are not logged|no accounts|gh auth login/i.test(text)) return { ok: false, msg: 'GitHub CLI no tiene ninguna sesión iniciada. Ejecutá gh auth login y seguí los pasos.' };
      if (NOT_FOUND.test(text)) return { ok: false, msg: 'La terminal no encuentra gh. Volvé al paso 3.' };
      return { ok: false, msg: 'No veo una sesión iniciada. Ejecutá gh auth status y pegá el resultado completo.' };
    },
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = { checks: checks };
  if (typeof document === 'undefined') return;

  const root = document.getElementById('wizard');
  if (!root) return;

  const STORE = 'ggp-setup-v1';
  const steps = Array.from(root.querySelectorAll('.stp'));
  const order = steps.map((step) => step.dataset.step);
  const details = {};
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let state = { done: {}, os: null };

  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || 'null');
    if (saved && typeof saved === 'object') {
      order.forEach((id) => { if (saved.done && saved.done[id] === true) state.done[id] = true; });
      if (['win', 'mac', 'lin'].indexOf(saved.os) !== -1) state.os = saved.os;
    }
  } catch (error) { /* sin almacenamiento: el progreso dura solo esta visita */ }

  const save = () => {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (error) { /* se ignora */ }
  };

  const guessOs = () => {
    const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || '';
    if (/mac|iphone|ipad/i.test(platform)) return 'mac';
    if (/linux|x11|android/i.test(platform)) return 'lin';
    return 'win';
  };

  const setOs = (os, persist) => {
    root.dataset.os = os;
    root.querySelectorAll('.os-btn').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.os === os));
    });
    if (persist) { state.os = os; save(); }
  };

  const setOpen = (step, open) => {
    if (!step) return;
    step.classList.toggle('is-open', open);
    const body = step.querySelector('.stp-body');
    if (body) body.hidden = !open;
    const head = step.querySelector('.stp-head');
    if (head) head.setAttribute('aria-expanded', String(open));
  };

  const summaryText = {
    git: () => (details.git ? 'Git ' + details.git : null),
    config: () => (details.name ? details.name + ' · ' + details.email : null),
    gh: () => (details.gh ? 'gh ' + details.gh : null),
    login: () => (details.account ? details.account : null),
  };

  const update = () => {
    const total = steps.length;
    let count = 0;
    steps.forEach((step) => {
      const done = state.done[step.dataset.step] === true;
      if (done) count += 1;
      step.classList.toggle('is-done', done);
      const label = step.querySelector('.stp-state');
      if (label) label.textContent = done ? 'Listo' : 'Pendiente';
    });
    const bar = root.querySelector('#wizBar');
    if (bar) bar.style.width = Math.round((count / total) * 100) + '%';
    const counter = root.querySelector('#wizCount');
    if (counter) counter.textContent = count + ' de ' + total;
    const progress = root.querySelector('.wiz-bar');
    if (progress) { progress.setAttribute('aria-valuenow', String(count)); progress.setAttribute('aria-valuemax', String(total)); }
    root.classList.toggle('wiz-done', count === total);
    root.querySelectorAll('#wizSummary li').forEach((item) => {
      const key = item.dataset.k;
      const done = state.done[key] === true;
      const value = summaryText[key] ? summaryText[key]() : null;
      item.classList.toggle('is-done', done);
      item.querySelector('b').textContent = done ? (value || 'Verificado') : 'Pendiente';
    });
  };

  const firstPending = () => steps.find((step) => state.done[step.dataset.step] !== true);

  const complete = (id, data) => {
    state.done[id] = true;
    Object.assign(details, data || {});
    save();
    update();
    const index = order.indexOf(id);
    const next = steps.find((step, i) => i > index && state.done[step.dataset.step] !== true) || firstPending();
    setOpen(steps[index], false);
    if (next) {
      setOpen(next, true);
      next.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  const showMessage = (box, text, ok) => {
    const message = box.querySelector('.chk-msg');
    if (!message) return;
    message.textContent = text;
    message.classList.toggle('is-ok', ok === true);
    message.classList.toggle('is-err', ok === false);
  };

  const nameInput = root.querySelector('#f-name');
  const emailInput = root.querySelector('#f-email');
  const command = root.querySelector('#cfg-cmd');
  const hint = root.querySelector('#f-hint');
  const quote = (value) => "'" + value.replace(/'/g, "'\\''") + "'";

  const renderCommand = () => {
    if (!nameInput || !emailInput || !command || !hint) return;
    const name = nameInput.value.trim().replace(/\s+/g, ' ');
    const email = emailInput.value.trim();
    const box = command.parentElement;
    let ready = false;
    if (!name && !email) hint.textContent = 'Completá los dos datos y vas a ver tus comandos listos para copiar.';
    else if (name.length < 2) hint.textContent = 'Escribí tu nombre (al menos 2 letras).';
    else if (!EMAIL_FULL.test(email)) hint.textContent = 'Revisá el correo: tiene que ser algo como ana@ejemplo.com.';
    else { hint.textContent = 'Listo: copiá los comandos, pegalos en la terminal y apretá Enter.'; ready = true; }
    box.classList.toggle('is-empty', !ready);
    command.textContent = ready
      ? 'git config --global user.name ' + quote(name) + '\ngit config --global user.email ' + quote(email)
      : 'Completá tu nombre y tu correo para ver los comandos.';
  };

  if (nameInput) nameInput.addEventListener('input', renderCommand);
  if (emailInput) emailInput.addEventListener('input', renderCommand);

  const resetQuiz = () => {
    root.querySelectorAll('.q').forEach((q) => {
      q.classList.remove('is-solved');
      q.querySelectorAll('.opt').forEach((button) => { button.disabled = false; button.classList.remove('is-right', 'is-wrong'); });
      const fb = q.querySelector('.fb');
      if (fb) { fb.textContent = ''; fb.className = 'fb'; }
    });
  };

  root.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const head = target.closest('.stp-head');
    if (head) {
      const step = head.closest('.stp');
      setOpen(step, !step.classList.contains('is-open'));
      return;
    }

    const osButton = target.closest('.os-btn');
    if (osButton) { setOs(osButton.dataset.os, true); return; }

    const check = target.closest('.chk-btn');
    if (check) {
      const box = check.closest('.chk');
      const step = check.closest('.stp');
      const field = box.querySelector('textarea');
      const run = checks[box.dataset.check];
      if (!run || !field) return;
      const result = run(field.value);
      showMessage(box, result.msg, result.ok);
      if (result.ok) complete(step.dataset.step, result.data);
      return;
    }

    const skip = target.closest('.skip-btn');
    if (skip) {
      const box = skip.closest('.chk');
      const step = skip.closest('.stp');
      showMessage(box, 'Marcado como hecho. Si algo falla más adelante, volvé acá y verificalo.', true);
      complete(step.dataset.step, {});
      return;
    }

    const option = target.closest('.opt');
    if (option) {
      const q = option.closest('.q');
      if (q.classList.contains('is-solved')) return;
      const fb = q.querySelector('.fb');
      if (option.dataset.ok === 'true') {
        option.classList.add('is-right');
        q.classList.add('is-solved');
        q.querySelectorAll('.opt').forEach((button) => { button.disabled = true; });
        fb.textContent = '✓ ' + (q.dataset.explain || '¡Correcto!');
        fb.className = 'fb is-ok';
        if (Array.from(root.querySelectorAll('.q')).every((item) => item.classList.contains('is-solved'))) complete('repaso', {});
      } else {
        option.classList.add('is-wrong');
        option.disabled = true;
        fb.textContent = option.dataset.why || 'No es esa. Probá con otra opción.';
        fb.className = 'fb is-err';
      }
      return;
    }

    if (target.closest('.reset-btn')) {
      state = { done: {}, os: state.os };
      Object.keys(details).forEach((key) => { delete details[key]; });
      save();
      root.querySelectorAll('textarea, input').forEach((field) => { field.value = ''; });
      root.querySelectorAll('.chk-msg').forEach((message) => { message.textContent = ''; message.className = 'chk-msg'; });
      resetQuiz();
      renderCommand();
      steps.forEach((step) => setOpen(step, false));
      update();
      setOpen(steps[0], true);
    }
  });

  setOs(state.os || guessOs(), false);
  renderCommand();
  update();
  setOpen(firstPending() || steps[steps.length - 1], true);
})();
