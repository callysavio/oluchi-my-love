import { useEffect, useRef, useState } from "react";
import { VolumeX } from "lucide-react";
import { audioUrl } from "../../utils/assets";
import { MUSIC_LOVE } from "../../utils/musicBus";
import useSectionState from "../../hooks/useSectionState";
import { site } from "../../data/site";

const MAX_VOLUME = 0.45;
const clamp = (v) => Math.min(1, Math.max(0, v));
const GESTURES = ["pointerup", "touchend", "keydown", "click"];

// Only songs whose files actually exist are used.
const CONGRATS_URL = audioUrl(site.music.congrats.file);
const LOVE_TRACKS = site.music.love
  .map((t) => ({ ...t, url: audioUrl(t.file) }))
  .filter((t) => t.url);

/**
 * Song 1 (congratulations) plays first. Once she scrolls past the NYSC section, or taps
 * "Continue to our story", it crossfades into the love playlist, which plays in order and
 * starts again from the first song after the last one.
 *
 * Phones block sound until the first tap, so: we try on load, and if blocked we start on her
 * first tap ("Open Your Surprise"). On that same tap the love songs are "primed", so they are
 * allowed to start later without another tap. If she turns music off, it stays off.
 */
export default function MusicToggle() {
  const audios = useRef({ congrats: null, love: null });
  const controller = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [nowTitle, setNowTitle] = useState(
    CONGRATS_URL ? site.music.congrats.title : LOVE_TRACKS[0]?.title ?? ""
  );
  const [toast, setToast] = useState("");
  const { passed } = useSectionState("nysc");

  useEffect(() => {
    const els = audios.current;
    if (!els.congrats && !els.love) return undefined;

    let phase = els.congrats ? "congrats" : "love";
    let loveIdx = 0;
    let userPaused = false;
    let isPlaying = false;
    let armed = false;
    let toastTimer;
    let warmer = null; // quietly loads the next song so there is no gap
    const fades = new Map();

    // One audio element plays every love song (we swap its source), which keeps phones happy.
    if (els.love) els.love.src = LOVE_TRACKS[0].url;

    const setUi = (on) => {
      isPlaying = on;
      setPlaying(on);
    };

    const fade = (audio, target, ms, done) => {
      clearInterval(fades.get(audio));
      const steps = Math.max(1, Math.round(ms / 50));
      const delta = (target - audio.volume) / steps;
      let i = 0;
      const id = setInterval(() => {
        i += 1;
        audio.volume = clamp(audio.volume + delta); // ignored on iPhone, where volume is read-only
        if (i >= steps) {
          audio.volume = clamp(target);
          clearInterval(id);
          done?.();
        }
      }, 50);
      fades.set(audio, id);
    };

    const preloadNext = () => {
      if (LOVE_TRACKS.length < 2) return;
      warmer = new Audio();
      warmer.preload = "auto";
      warmer.src = LOVE_TRACKS[(loveIdx + 1) % LOVE_TRACKS.length].url;
    };

    const begin = async (name, ms) => {
      const audio = els[name];
      if (!audio) return false;
      try {
        audio.muted = false;
        audio.dataset.live = "1";
        audio.volume = 0;
        await audio.play();
        fade(audio, MAX_VOLUME, ms);
        if (name === "love") preloadNext();
        return true;
      } catch {
        delete audio.dataset.live;
        return false; // blocked by the browser; we retry on her next tap
      }
    };

    const end = (name, ms) => {
      const audio = els[name];
      if (!audio || audio.paused) return;
      fade(audio, 0, ms, () => {
        audio.pause();
        delete audio.dataset.live;
      });
    };

    const start = async () => {
      if (userPaused) return false;
      const ok = await begin(phase, 2000);
      if (ok) setUi(true);
      return ok;
    };

    // Inside a tap: quietly "unlock" the song that is not playing yet.
    const primeIdle = () => {
      const idle = els[phase === "congrats" ? "love" : "congrats"];
      if (!idle || !idle.paused || idle.dataset.primed) return;
      idle.dataset.primed = "1";
      idle.muted = true;
      idle
        .play()
        .then(() => {
          if (idle.dataset.live !== "1") {
            idle.pause();
            idle.currentTime = 0;
          }
          idle.muted = false;
        })
        .catch(() => {
          idle.muted = false;
          delete idle.dataset.primed;
        });
    };

    const onGesture = (e) => {
      if (e.target?.closest?.(".music-btn")) return; // the button handles itself
      primeIdle();
      if (userPaused || isPlaying) {
        disarm();
        return;
      }
      start().then((ok) => ok && disarm());
    };
    function arm() {
      if (armed) return;
      armed = true;
      GESTURES.forEach((ev) => window.addEventListener(ev, onGesture, { passive: true }));
    }
    function disarm() {
      if (!armed) return;
      armed = false;
      GESTURES.forEach((ev) => window.removeEventListener(ev, onGesture));
    }

    const announce = (title) => {
      setToast(`Now playing: ${title}`);
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => setToast(""), 4200);
    };

    // A love song finished: play the next one, and after the last go back to the first.
    const onLoveEnded = async () => {
      if (userPaused || !els.love) return;
      loveIdx = (loveIdx + 1) % LOVE_TRACKS.length;
      const next = LOVE_TRACKS[loveIdx];
      els.love.src = next.url;
      setNowTitle(next.title);
      const ok = await begin("love", 1500);
      if (ok) announce(next.title);
      else {
        setUi(false);
        arm();
      }
    };
    els.love?.addEventListener("ended", onLoveEnded);

    const toLove = () => {
      if (phase === "love" || !els.love) return;
      const previous = phase;
      phase = "love";
      const first = LOVE_TRACKS[loveIdx];
      setNowTitle(first.title);
      if (userPaused) return; // she turned music off: stay silent, but remember the song
      if (isPlaying) {
        end(previous, 1800);
        begin("love", 2500).then((ok) => {
          if (ok) announce(first.title);
          else {
            setUi(false);
            arm();
          }
        });
      } else {
        arm();
        start().then((ok) => ok && announce(first.title));
      }
    };

    const toggle = async () => {
      if (isPlaying) {
        userPaused = true;
        setUi(false);
        end("congrats", 400);
        end("love", 400);
      } else {
        userPaused = false;
        primeIdle();
        const ok = await start();
        if (!ok) arm();
      }
    };

    controller.current = { toggle, toLove };
    window.addEventListener(MUSIC_LOVE, toLove);

    // Try immediately on load; if the browser blocks it, wait for her first tap.
    start().then((ok) => {
      if (!ok) arm();
    });

    return () => {
      disarm();
      clearTimeout(toastTimer);
      fades.forEach((id) => clearInterval(id));
      window.removeEventListener(MUSIC_LOVE, toLove);
      els.love?.removeEventListener("ended", onLoveEnded);
      warmer = null;
      Object.values(els).forEach((a) => a?.pause());
    };
  }, []);

  // She scrolled past the NYSC section -> switch to the love songs.
  useEffect(() => {
    if (passed) controller.current?.toLove();
  }, [passed]);

  if (!CONGRATS_URL && LOVE_TRACKS.length === 0) return null;

  return (
    <>
      {CONGRATS_URL && (
        <audio ref={(el) => (audios.current.congrats = el)} src={CONGRATS_URL} loop preload="auto" />
      )}
      {LOVE_TRACKS.length > 0 && <audio ref={(el) => (audios.current.love = el)} preload="auto" />}

      <button
        type="button"
        className="music-btn"
        onClick={() => controller.current?.toggle()}
        aria-pressed={playing}
        aria-label={playing ? `Turn off music (${nowTitle})` : "Turn on music"}
      >
        {playing && <span className="music-ring" aria-hidden="true" />}
        {playing ? (
          <span className="music-eq" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
        ) : (
          <VolumeX size={20} aria-hidden="true" />
        )}
        <span className="music-label">{playing ? nowTitle : "Music off"}</span>
      </button>

      <p className="music-toast" role="status">
        {toast}
      </p>
    </>
  );
}