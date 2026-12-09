// Site-wide Westworld theme player (plays the official WaterTower Music YouTube upload).
(() => {
  const VIDEO_ID = "3et63xTh2bE"; // "Main Title Theme - Westworld" · Ramin Djawadi
  const KEY = "delos-music";
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem(KEY) || "{}"); } catch (e) {}
  const wantPlay = saved.paused !== true; // play unless the visitor paused it
  const startAt = Math.floor(saved.time || 0);

  const css = document.createElement("style");
  css.textContent = `
.theme-music{position:fixed;left:1rem;bottom:1rem;z-index:50}
.music-toggle,.music-fallback{display:inline-flex;align-items:center;gap:.55rem;padding:.6rem 1rem;background:rgba(20,20,19,.85);color:#f2f2f0;border:1px solid rgba(242,242,240,.45);border-radius:999px;font:600 .8rem/1 "Montserrat","Arial",sans-serif;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;backdrop-filter:blur(4px);text-decoration:none}
.music-toggle:hover,.music-toggle:focus-visible,.music-fallback:hover{border-color:#5fd0ec;color:#5fd0ec}
.music-toggle:disabled{opacity:.5;cursor:wait}
.music-fallback[hidden],.music-toggle[hidden]{display:none}
.music-icon{font-size:.75rem;width:1em;text-align:center}
#music-player{position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;left:-9999px}
@media (max-width:760px){.music-label{display:none}}`;
  document.head.appendChild(css);

  const wrap = document.createElement("div");
  wrap.className = "theme-music";
  wrap.innerHTML = `
    <button type="button" class="music-toggle" aria-pressed="false" aria-label="Play Westworld theme" disabled>
      <span class="music-icon" aria-hidden="true">&#9654;</span><span class="music-label">Play Westworld theme</span>
    </button>
    <a class="music-fallback" href="https://www.youtube.com/watch?v=${VIDEO_ID}" target="_blank" rel="noopener" hidden>Listen to the Westworld theme on YouTube</a>
    <div id="music-player" aria-hidden="true"></div>`;
  document.body.appendChild(wrap);

  const btn = wrap.querySelector(".music-toggle");
  const icon = wrap.querySelector(".music-icon");
  const label = wrap.querySelector(".music-label");
  const fallback = wrap.querySelector(".music-fallback");
  let player, playing = false, userPaused = !wantPlay;

  function show(isPlaying) {
    playing = isPlaying;
    btn.setAttribute("aria-pressed", String(isPlaying));
    icon.innerHTML = isPlaying ? "&#10074;&#10074;" : "&#9654;";
    label.textContent = isPlaying ? "Pause Westworld theme" : "Play Westworld theme";
    btn.setAttribute("aria-label", label.textContent);
  }
  function fail() { btn.hidden = true; fallback.hidden = false; }
  function save() {
    try {
      const t = player && player.getCurrentTime ? player.getCurrentTime() : startAt;
      sessionStorage.setItem(KEY, JSON.stringify({ time: t, paused: userPaused }));
    } catch (e) {}
  }

  window.onYouTubeIframeAPIReady = () => {
    player = new YT.Player("music-player", {
      width: "1", height: "1", videoId: VIDEO_ID,
      playerVars: { autoplay: wantPlay ? 1 : 0, start: startAt, loop: 1, playlist: VIDEO_ID, controls: 0, playsinline: 1 },
      events: {
        onReady: (e) => { btn.disabled = false; e.target.setVolume(45); if (wantPlay) e.target.playVideo(); },
        onStateChange: (e) => show(e.data === YT.PlayerState.PLAYING || e.data === YT.PlayerState.BUFFERING),
        onError: fail
      }
    });
  };

  btn.addEventListener("click", () => {
    if (!player) return;
    if (playing) { player.pauseVideo(); userPaused = true; show(false); }
    else { player.playVideo(); userPaused = false; show(true); }
    save();
  });
  window.addEventListener("pagehide", save);
  setInterval(() => { if (playing) save(); }, 2000);

  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  tag.onerror = fail;
  document.head.appendChild(tag);
})();
