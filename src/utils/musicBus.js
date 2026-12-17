// Lets any component ask the music player to switch to the love song.
export const MUSIC_LOVE = "music:love";
export const requestLoveSong = () => window.dispatchEvent(new Event(MUSIC_LOVE));