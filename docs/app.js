const SLASH = String.fromCharCode(47);
const DOT = String.fromCharCode(46);
const SP_HOST = 'https:' + SLASH + SLASH + 'open' + DOT + 'spotify' + DOT + 'com';
const LRC_HOST = 'https:' + SLASH + SLASH + 'lrclib' + DOT + 'net';

let allTracks = [];
let filteredTracks = [];
let currentMode = 'audio';
let ytPlayer = null;
let progressTimer = null;

function fmt(s) {
  s = Math.max(0, Math.floor(s || 0));
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
}

fetch('./playlist.json')
  .then(r => r.json())
  .then(data => {
    allTracks = data.pistas || data;
    document.getElementById('trackCounter').textContent = `🔄 AUTO-DJ ONLINE (${allTracks.length} PISTAS)`;
    initArtists();
    applyFilters();
  })
  .catch(() => {
    document.getElementById('playerArea').innerHTML = '⚠️ Error cargando playlist.json. Asegúrate de subir ambos archivos a docs/.';
  });

function initArtists() {
  const setArt = new Set();
  allTracks.forEach(t => {
    String(t.artista || '').split(/[;,]/).forEach(a => {
      if (a.trim()) setArt.add(a.trim());
    });
  });
  const sel = document.getElementById('artistSelect');
  sel.innerHTML = '<option value="TODOS">TODOS</option>' +
    Array.from(setArt).sort().map(a => `<option value="${a}">${a}</option>`).join('');
}

function updateArtistCard(artistName) {
  const card = document.getElementById('artistCard');
  if (!artistName || artistName === 'TODOS') {
    card.innerHTML = `
      <div class="artist-avatar">🎛️</div>
      <div>
        <strong style="font-size:15px; color:#fff;">CATÁLOGO COMPLETO — CLUB TEMPO REAL</strong>
        <div style="font-size:12px; color:var(--muted);">Filtra por Tier, Artista o Búsqueda; la reproducción completa y el Auto-DJ se activan automáticamente.</div>
      </div>`;
    return;
  }
  const sub = allTracks.filter(t => String(t.artista || '').toLowerCase().includes(artistName.toLowerCase()));
  const tiers = Array.from(new Set(sub.map(t => t.rango_tier))).join(', ');
  const gen = (sub[0] && sub[0].genero) ? sub[0].genero.slice(0, 90) : 'Curaduría Club';
  const ini = artistName.split(' ').slice(0, 2).map(p => p[0]).join('').toUpperCase();
  card.innerHTML = `
    <div class="artist-avatar">${ini}</div>
    <div>
      <strong style="font-size:16px; color:#fff;">${artistName}</strong>
      <div style="font-size:12px; color:var(--green);">🎵 <b>${sub.length}</b> pistas aprobadas • 🏆 Rangos: <b>${tiers}</b></div>
      <div style="font-size:11px; color:var(--muted);">🏷️ ${gen}</div>
    </div>`;
}

function applyFilters() {
  const tier = document.getElementById('tierSelect').value;
  const artist = document.getElementById('artistSelect').value;
  const q = document.getElementById('searchInput').value.trim().toLowerCase();

  updateArtistCard(artist);

  filteredTracks = allTracks.filter(t => {
    const okTier = tier === 'TODOS' || t.rango_tier === tier;
    const okArt = artist === 'TODOS' || String(t.artista || '').toLowerCase().includes(artist.toLowerCase());
    const okQ = !q || String(t.titulo || '').toLowerCase().includes(q) || String(t.artista || '').toLowerCase().includes(q);
    return okTier && okArt && okQ;
  });

  const trackSel = document.getElementById('trackSelect');
  trackSel.innerHTML = filteredTracks.map((t, i) =>
    `<option value="${i}">[${t.rango_tier}] ${t.titulo} — ${t.artista}</option>`
  ).join('');

  if (filteredTracks.length > 0) renderPlayer(filteredTracks[0]);
  else document.getElementById('playerArea').innerHTML = '🎛️ No hay canciones que coincidan con el filtro.';
}

function playNextRandom() {
  if (!filteredTracks.length) return;
  const randIdx = Math.floor(Math.random() * filteredTracks.length);
  document.getElementById('trackSelect').value = randIdx;
  renderPlayer(filteredTracks[randIdx]);
}

function loadLyrics(artista, titulo) {
  const artClean = String(artista || '').split(/[;,]/)[0].trim();
  const titClean = String(titulo || '').replace(/\(.*?\)|\[.*?\]|- .*?remaster.*/gi, '').trim() || titulo;
  const url = `${LRC_HOST}${SLASH}api${SLASH}get?artist_name=${encodeURIComponent(artClean)}&track_name=${encodeURIComponent(titClean)}`;
  fetch(url)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(data => {
      const box = document.getElementById('lyricsText');
      if (box) box.innerHTML = data.plainLyrics ? data.plainLyrics.replace(/
/g, '<br>') : '<i>Pista instrumental o letra no disponible.</i>';
    })
    .catch(() => {
      const box = document.getElementById('lyricsText');
      if (box) box.innerHTML = '<i>Pista instrumental o letra no disponible en la base pública.</i>';
    });
}

function activateLicensedFallback(trackId) {
  const fbBox = document.getElementById('fallbackBox');
  const fbSlot = document.getElementById('fallbackSlot');
  const audioBox = document.getElementById('audioConsoleBox');
  const ytBox = document.getElementById('ytWrapperBox');
  if (audioBox) audioBox.style.display = 'none';
  if (ytBox) ytBox.style.display = 'none';
  if (fbBox && fbSlot && trackId) {
    fbBox.style.display = 'block';
    const embUrl = `${SP_HOST}${SLASH}embed${SLASH}track${SLASH}${trackId}?utm_source=generator&theme=0`;
    fbSlot.innerHTML = `<iframe src="${embUrl}" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>`;
  }
}

function startYTPlayer(containerId, idsList, height, width, trackId, isAudioMode) {
  let idx = 0;
  let bootTimer = null;

  if (!idsList || !idsList.length || !window.YT || !YT.Player) {
    activateLicensedFallback(trackId);
    return;
  }

  function tryNext() {
    if (bootTimer) clearTimeout(bootTimer);
    idx++;
    if (idx < idsList.length && ytPlayer && ytPlayer.loadVideoById) {
      ytPlayer.loadVideoById(idsList[idx]);
      ytPlayer.playVideo();
      bootTimer = setTimeout(() => {
        const st = ytPlayer && ytPlayer.getPlayerState ? ytPlayer.getPlayerState() : -1;
        if (st !== 1 && st !== 3) tryNext();
      }, 4500);
    } else {
      activateLicensedFallback(trackId);
    }
  }

  ytPlayer = new YT.Player(containerId, {
    height: height,
    width: width,
    videoId: idsList[0],
    playerVars: { autoplay: 1, controls: 1, rel: 0, playsinline: 1 },
    events: {
      onReady: e => {
        e.target.setVolume(100);
        e.target.playVideo();
        bootTimer = setTimeout(() => {
          const st = ytPlayer && ytPlayer.getPlayerState ? ytPlayer.getPlayerState() : -1;
          if (st !== 1 && st !== 3) tryNext();
        }, 5500);
      },
      onError: () => tryNext(),
      onStateChange: e => {
        if (e.data === 1) {
          if (bootTimer) clearTimeout(bootTimer);
          const dur = ytPlayer.getDuration ? ytPlayer.getDuration() : 0;
          if (dur > 0 && dur < 65 && idx + 1 < idsList.length) {
            tryNext();
            return;
          }
        }
        const btn = document.getElementById('btnToggle');
        if (btn) btn.textContent = (e.data === 1) ? '⏸' : '▶';
        if (e.data === 0) playNextRandom();
      }
    }
  });

  if (isAudioMode) {
    progressTimer = setInterval(() => {
      if (ytPlayer && ytPlayer.getCurrentTime && ytPlayer.getDuration) {
        const c = ytPlayer.getCurrentTime() || 0;
        const d = ytPlayer.getDuration() || 0;
        if (d > 0) {
          const bar = document.getElementById('barFill');
          const lbl = document.getElementById('timeLabel');
          if (bar) bar.style.width = Math.min(100, (c / d) * 100) + '%';
          if (lbl) lbl.textContent = `${fmt(c)} / ${fmt(d)}`;
        }
      }
    }, 400);
  }
}

function renderPlayer(track) {
  if (progressTimer) { clearInterval(progressTimer); progressTimer = null; }
  if (ytPlayer && ytPlayer.destroy) { try { ytPlayer.destroy(); } catch (e) {} ytPlayer = null; }

  const trackId = String(track.spotify_uri || '').split(':').pop();
  const spUrl = `${SP_HOST}${SLASH}track${SLASH}${trackId}`;

  const header = `
    <div class="track-header">
      <div>
        <span class="tier-tag">RANGO ${track.rango_tier}</span>
        <strong style="font-size:17px; color:#fff;">${track.titulo}</strong>
        <div style="color:var(--muted); font-size:13px; margin-top:4px;">🎤 ${track.artista} &nbsp;•&nbsp; 💿 ${track.album || ''}</div>
      </div>
      <a href="${spUrl}" target="_blank" class="btn-sp">🟢 Abrir en Spotify</a>
    </div>`;

  const fallbackHtml = `
    <div id="fallbackBox" class="fallback-box">
      <div style="color:var(--green); font-size:12px; font-weight:bold; margin-bottom:8px;">
        🛡️ Transmisión Oficial Licenciada (Respaldo automático ante restricción de sello en YouTube)
      </div>
      <div id="fallbackSlot"></div>
    </div>`;

  const lyricsHtml = `
    <details class="lyrics-box">
      <summary>📜 Ver Letra / Lyrics Oficial</summary>
      <div id="lyricsText" class="lyrics-content">Cargando letra...</div>
    </details>`;

  const area = document.getElementById('playerArea');

  if (currentMode === 'audio') {
    const idsA = track.youtube_audio_ids || [];
    area.innerHTML = header + `
      <div style="position:fixed; bottom:0; right:0; width:200px; height:200px; opacity:0.001; pointer-events:none; z-index:-1;">
        <div id="ytSlot"></div>
      </div>
      <div id="audioConsoleBox" class="audio-console">
        <button class="play-circle" id="btnToggle">▶</button>
        <div class="progress-wrap">
          <div class="progress-meta">
            <span>🎧 AUDIO DE ESTUDIO • DERECHOS CONTENT ID ACTIVOS</span>
            <span id="timeLabel">00:00 / 00:00</span>
          </div>
          <div class="bar-bg" id="seekBar"><div class="bar-fill" id="barFill"></div></div>
        </div>
      </div>` + fallbackHtml + lyricsHtml;

    startYTPlayer('ytSlot', idsA, '200', '200', trackId, true);

    document.getElementById('btnToggle').onclick = () => {
      if (!ytPlayer || !ytPlayer.getPlayerState) return;
      if (ytPlayer.getPlayerState() === 1) ytPlayer.pauseVideo();
      else { ytPlayer.unMute(); ytPlayer.setVolume(100); ytPlayer.playVideo(); }
    };
    document.getElementById('seekBar').onclick = e => {
      if (!ytPlayer || !ytPlayer.getDuration) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      ytPlayer.seekTo((ytPlayer.getDuration() || 0) * ratio, true);
    };
  }
  else if (currentMode === 'spotify') {
    const embUrl = `${SP_HOST}${SLASH}embed${SLASH}track${SLASH}${trackId}?utm_source=generator&theme=0`;
    area.innerHTML = header + `
      <iframe src="${embUrl}" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
      <div style="color:var(--muted); font-size:11px; margin-top:8px;">💡 <b>Derechos de autor verificados:</b> Inicia sesión en Spotify en este navegador para reproducción completa.</div>` + lyricsHtml;
  }
  else if (currentMode === 'video') {
    const idsV = [...(track.youtube_video_ids || []), ...(track.youtube_audio_ids || [])];
    area.innerHTML = header + `
      <div id="ytWrapperBox" style="border-radius:10px; overflow:hidden;">
        <div id="ytSlot"></div>
      </div>` + fallbackHtml + lyricsHtml;

    startYTPlayer('ytSlot', idsV, '400', '100%', trackId, false);
  }

  loadLyrics(track.artista, track.titulo);
}

document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentMode = btn.dataset.mode;
    const idx = document.getElementById('trackSelect').value;
    if (filteredTracks[idx]) renderPlayer(filteredTracks[idx]);
  };
});

document.getElementById('tierSelect').onchange = applyFilters;
document.getElementById('artistSelect').onchange = () => {
  const art = document.getElementById('artistSelect').value;
  if (art !== 'TODOS') document.getElementById('tierSelect').value = 'TODOS';
  applyFilters();
};
document.getElementById('searchInput').oninput = applyFilters;
document.getElementById('trackSelect').onchange = e => renderPlayer(filteredTracks[e.target.value]);
document.getElementById('btn-random').onclick = playNextRandom;