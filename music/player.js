(() => {
  const root = document.getElementById('music');
  if (!root) return;
  const $ = selector => root.querySelector(selector);
  const tracks = [...root.querySelectorAll('.track')];
  if (!tracks.length) return;
  const audio = $('audio'), seek = $('#seek'), status = $('#status');
  const en = document.documentElement.lang.startsWith('en');
  const play = en ? 'Play' : '播放', pause = en ? 'Pause' : '暂停';
  const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const local = location.protocol === 'file:';
  const initial = tracks.findIndex(t => t.dataset.id === root.dataset.current);
  const siteName = document.title.split(' | ').at(-1);
  let index = -1, pendingSeek = null, hideTimer, statusTimer;

  // 播放时让画面慢慢安静下来。鼠标、触摸和键盘都能唤回操作区。
  function reveal() {
    document.body.classList.remove('quiet');
    clearTimeout(hideTimer);
    if (audio.paused || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    hideTimer = setTimeout(() => {
      if (audio.paused || document.querySelector('dialog[open], .theme-menu:not([hidden]), :focus-visible')) return;
      document.body.classList.add('quiet');
    }, 6500);
  }
  for (const event of ['pointermove', 'pointerdown', 'keydown', 'focusin', 'fullscreenchange']) {
    document.addEventListener(event, reveal, { passive:true });
  }
  document.addEventListener('keydown', e => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
    if (e.code === 'Space' && !e.target.closest('a,button,input,textarea,select,[contenteditable]')) {
      e.preventDefault();
      toggle(index);
    }
  });

  function panel(button, id) {
    const dialog = $(id);
    $(button).addEventListener('click', () => dialog.showModal());
    dialog.querySelector('.sheet-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', reveal);
  }
  panel('#playlist', '#queue');
  panel('#journal', '#notes');
  const full = $('#fullscreen');
  full.hidden = !document.fullscreenEnabled;
  function describeFull() {
    const label = document.fullscreenElement ? (en ? 'Exit full screen' : '退出全屏') : (en ? 'Full screen' : '全屏');
    full.setAttribute('aria-label', label);
    full.title = label;
  }
  describeFull();
  document.addEventListener('fullscreenchange', describeFull);
  full.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch { full.hidden = true; }
  });

  function progress() {
    const duration = audio.duration || Number(tracks[index].dataset.seconds);
    const ratio = pendingSeek ?? (audio.ended ? 1 : Math.min(1, audio.currentTime / duration));
    const total = clock(Math.round(duration));
    const elapsed = ratio === 1 ? total : clock(duration * ratio);
    $('#elapsed').textContent = elapsed;
    $('#total').textContent = total;
    seek.value = Math.round(ratio * 1000);
    seek.setAttribute('aria-valuetext', elapsed + ' / ' + total);
    $('#wave').style.setProperty('--played', ratio * 100 + '%');
  }

  function buttons() {
    const playing = !audio.paused && !audio.ended && !audio.error;
    root.classList.toggle('is-playing', playing);
    $('#toggle').setAttribute('aria-label', playing ? pause : play);
    tracks.forEach((row, i) => {
      row.setAttribute('aria-label', (playing && i === index ? pause : play) + ' ' + row.dataset.title);
    });
  }

  function select(i, updateURL = true) {
    audio.pause();
    if (audio.hasAttribute('src')) {
      audio.removeAttribute('src');
      audio.load();
    }
    index = i;
    pendingSeek = null;
    clearTimeout(statusTimer);
    status.textContent = '';
    const song = tracks[i].dataset;
    tracks.forEach(row => row.removeAttribute('aria-current'));
    tracks[i].setAttribute('aria-current', 'true');
    const art = $('#art');
    if (art.getAttribute('src') !== song.cover) {
      const next = $('.landscape img:not(#art)');
      next.dataset.view = song.view;
      next.src = song.cover;
      art.removeAttribute('id');
      next.id = 'art';
    }
    root.dataset.scene = song.view;
    root.dataset.current = song.id;
    $('#order').textContent = [i+1,tracks.length].map(n => String(n).padStart(2,'0')).join(' / ');
    $('#pieceTitle').textContent = $('#noteTitle').textContent = song.title;
    $('#instrument').textContent = song.info.replaceAll('、',' · ');
    $('#noteArt').src = song.cover;
    $('#note').textContent = song.note;
    $('#credit').textContent = song.year + ' · ' + document.querySelector('meta[name="author"]').content + ' × ChatGPT';
    $('#readLink').hidden = !song.href;
    $('#readLink').href = song.href;
    $('#readLink').textContent = song.label;
    const heights = song.wave?.match(/[0-9a-f]{2}/ig) || [];
    $('#bars').setAttribute('d', heights.map((hex, j) => {
      const h = parseInt(hex, 16);
      return 'M' + (4 * j + 2) + ' ' + (30 - h / 2) + 'v' + h;
    }).join('') || 'M0 30H480');
    const url = tracks[i].href;
    if (updateURL) {
      try { history.replaceState(history.state, '', local ? '#' + song.id : url); } catch {}
      document.title = song.title + ' | ' + siteName;
    }
    document.querySelectorAll('a.lang-btn').forEach(a => {
      if (local) a.hash = song.id;
      else a.href = (en ? '' : '/en') + '/music/' + song.id + '/';
    });
    buttons();
    progress();
  }

  // 点击播放或拖动进度后才设置音频地址。整张曲目表共用同一个音频元素。
  function prepare() {
    if (!audio.hasAttribute('src') || audio.error) {
      audio.preload = 'metadata';
      audio.src = tracks[index].dataset.src;
    }
  }
  function failed() {
    status.textContent = en ? 'Playback failed. Press play to retry.' : '播放失败，请点播放重试。';
    buttons();
  }
  function start(i) {
    if (i !== index) select(i);
    clearTimeout(statusTimer);
    status.textContent = '';
    prepare();
    audio.play().catch(e => { if (e.name !== 'AbortError') failed(); });
  }
  function toggle(i) {
    if (i === index && !audio.paused) audio.pause();
    else start(i);
  }
  tracks.forEach((row, i) => row.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    $('#queue').close();
    toggle(i);
  }));
  $('#toggle').addEventListener('click', () => toggle(index));
  $('#prev').addEventListener('click', () => start((index + tracks.length - 1) % tracks.length));
  $('#next').addEventListener('click', () => start((index + 1) % tracks.length));
  audio.addEventListener('ended', () => { if (index + 1 < tracks.length) start(index + 1); });
  audio.addEventListener('error', failed);
  audio.addEventListener('play', () => {
    buttons();
    reveal();
    const song = tracks[index].dataset;
    if ('mediaSession' in navigator && 'MediaMetadata' in window) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: song.title, artist: document.querySelector('meta[name="author"]').content,
        artwork: [{src:song.cover}],
      });
    }
  });
  audio.addEventListener('pause', reveal);
  audio.addEventListener('pause', buttons);
  audio.addEventListener('timeupdate', progress);
  function applySeek() {
    if (pendingSeek !== null && Number.isFinite(audio.duration)) {
      audio.currentTime = audio.duration * pendingSeek;
      pendingSeek = null;
    }
    progress();
  }
  audio.addEventListener('loadedmetadata', applySeek);
  seek.addEventListener('input', () => {
    pendingSeek = Number(seek.value) / 1000;
    prepare();
    applySeek();
  });

  $('#permalink').hidden = local;
  $('#permalink').addEventListener('click', async () => {
    const url = tracks[index].href;
    try {
      await navigator.clipboard.writeText(url);
      status.textContent = en ? 'Link copied' : '链接已复制';
      clearTimeout(statusTimer);
      statusTimer = setTimeout(() => {status.textContent = '';}, 2400);
    } catch {
      status.textContent = url;
      window.getSelection()?.selectAllChildren(status);
    }
  });
  function fromHash() {
    const i = tracks.findIndex(row => '#' + row.dataset.id === location.hash);
    select(i < 0 ? Math.max(0, initial) : i, i >= 0);
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
