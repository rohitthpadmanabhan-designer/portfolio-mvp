const AMBIENT_SRC = "/assets/audio/quietphase-calm-ambient-491577.mp3";
const PREFERENCE_KEY = "portfolio-ambient";
const AMBIENT_VOLUME = 0.4;
const FADE_MS = 900;

type AmbientListener = () => void;

class AmbientPlayer {
  private audio: HTMLAudioElement | null = null;
  private playing = false;
  private fadeFrame = 0;
  private unlockBound = false;
  private listeners = new Set<AmbientListener>();

  subscribe(listener: AmbientListener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    this.listeners.forEach((listener) => listener());
  }

  private setPlaying(next: boolean) {
    if (this.playing === next) return;
    this.playing = next;
    this.emit();
  }

  private wantsPlayback() {
    try {
      return localStorage.getItem(PREFERENCE_KEY) !== "off";
    } catch {
      return true;
    }
  }

  private persistWanted(wanted: boolean) {
    try {
      localStorage.setItem(PREFERENCE_KEY, wanted ? "on" : "off");
    } catch {
      /* private mode */
    }
  }

  private ensureAudio() {
    if (this.audio) return this.audio;

    const audio = new Audio(AMBIENT_SRC);
    audio.loop = true;
    audio.preload = "none";
    audio.volume = 0;
    audio.setAttribute("playsinline", "true");
    this.audio = audio;
    return audio;
  }

  private cancelFade() {
    if (this.fadeFrame) {
      cancelAnimationFrame(this.fadeFrame);
      this.fadeFrame = 0;
    }
  }

  private fadeVolume(to: number, onDone?: () => void) {
    const audio = this.audio;
    if (!audio) return;

    this.cancelFade();
    const from = audio.volume;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / FADE_MS);
      audio.volume = Math.min(1, Math.max(0, from + (to - from) * t));
      if (t < 1) {
        this.fadeFrame = requestAnimationFrame(step);
        return;
      }
      this.fadeFrame = 0;
      onDone?.();
    };

    this.fadeFrame = requestAnimationFrame(step);
  }

  private bindUnlock() {
    if (this.unlockBound || typeof window === "undefined") return;
    this.unlockBound = true;

    const unlock = (event: Event) => {
      if (!this.wantsPlayback() || this.playing) return;
      const target = event.target;
      if (target instanceof Element && target.closest(".listening-control")) return;
      void this.start();
    };

    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock);
  }

  async start() {
    const audio = this.ensureAudio();

    try {
      await audio.play();
    } catch {
      this.setPlaying(false);
      this.bindUnlock();
      return false;
    }

    this.setPlaying(true);
    this.fadeVolume(AMBIENT_VOLUME);
    return true;
  }

  prepareIfWanted() {
    if (!this.wantsPlayback()) {
      this.setPlaying(false);
      return;
    }
    this.bindUnlock();
  }

  async startIfWanted() {
    if (!this.wantsPlayback()) {
      this.setPlaying(false);
      return false;
    }

    if (this.playing && this.audio && !this.audio.paused) {
      this.audio.volume = AMBIENT_VOLUME;
      return true;
    }

    this.bindUnlock();
    return false;
  }

  stop() {
    this.persistWanted(false);

    if (!this.audio || !this.playing) {
      this.setPlaying(false);
      return;
    }

    this.setPlaying(false);
    this.fadeVolume(0, () => {
      this.audio?.pause();
    });
  }

  async toggle() {
    if (this.playing) {
      this.stop();
      return false;
    }

    this.persistWanted(true);
    return this.start();
  }

  isPlaying() {
    return this.playing;
  }

  pauseForBackground() {
    if (!this.playing || !this.audio) return;
    this.audio.pause();
  }

  resumeFromBackground() {
    if (!this.wantsPlayback() || !this.audio) return;
    if (!this.playing && this.audio.paused) return;
    void this.audio.play().catch(() => {
      this.setPlaying(false);
      this.bindUnlock();
    });
  }
}

let instance: AmbientPlayer | null = null;

function getBrowserPlayer() {
  if (!instance) instance = new AmbientPlayer();
  return instance;
}

const serverStub = {
  start: async () => false,
  startIfWanted: async () => false,
  prepareIfWanted: () => {},
  stop: () => {},
  toggle: async () => false,
  isPlaying: () => false,
  subscribe: () => () => {},
  pauseForBackground: () => {},
  resumeFromBackground: () => {},
};

export function getAmbientPlayer() {
  if (typeof window === "undefined") return serverStub;
  return getBrowserPlayer();
}

export function subscribeAmbient(onStoreChange: () => void) {
  return getAmbientPlayer().subscribe(onStoreChange);
}

export function getAmbientPlaying() {
  return getAmbientPlayer().isPlaying();
}
