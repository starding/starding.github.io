(() => {
  const en = document.documentElement.lang.startsWith('en');
  const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  let active;

  for (const ref of document.querySelectorAll('figure.music-ref')) {
    const button = ref.querySelector('button'), audio = ref.querySelector('audio');
    const seek = ref.querySelector('input'), time = ref.querySelector('.music-ref-timeline span');
    const title = ref.querySelector('a').textContent, status = ref.querySelector('[role=status]');
    const length = Number(seek.max);
    let pending = null;

    function update() {
      const duration = audio.duration || length;
      const ratio = pending ?? (audio.ended ? 1 : Math.min(1, audio.currentTime / duration));
      const total = clock(Math.round(duration));
      const elapsed = ratio === 1 ? total : clock(ratio * duration);
      seek.value = ratio * length;
      seek.style.setProperty('--position', (ratio * 100) + '%');
      seek.setAttribute('aria-valuetext', elapsed + ' / ' + total);
      time.dataset.elapsed = elapsed;
      time.textContent = total;
    }
    function seekToPosition() {
      if (pending !== null && Number.isFinite(audio.duration)) {
        audio.currentTime = pending * audio.duration;
        pending = null;
      }
      update();
    }
    function state() {
      const playing = !audio.paused && !audio.ended && !audio.error;
      ref.classList.toggle('music-ref-playing', playing);
      const action = playing ? (en ? 'Pause' : '暂停') : (en ? 'Play' : '播放');
      button.setAttribute('aria-label', action + ' ' + title);
    }
    function failed() {
      status.textContent = en ? 'Playback failed. Press play to retry.' : '播放失败，请点播放重试。';
      state();
    }
    seek.addEventListener('input', () => {
      pending = Number(seek.value) / length;
      seekToPosition();
    });
    button.addEventListener('click', () => {
      if (!audio.paused && !audio.error) return audio.pause();
      if (active !== audio) active?.pause();
      active = audio;
      status.textContent = '';
      if (!audio.hasAttribute('src') || audio.error) audio.src = audio.dataset.src;
      audio.play().catch(e => { if (e.name !== 'AbortError') failed(); });
    });
    audio.addEventListener('loadedmetadata', seekToPosition);
    audio.addEventListener('timeupdate', update);
    audio.addEventListener('error', failed);
    for (const event of ['play', 'pause', 'ended']) audio.addEventListener(event, state);
    button.hidden = seek.hidden = false;
    update();
  }
})();
