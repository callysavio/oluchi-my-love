// General site content. Edit freely.
export const site = {
  herName: "Obiamaka 💕",
  fullName: "Rita Chiaha",
  yourName: "Nnachi",
  petName: "God's Masterpiece 😍",

  welcome: {
    eyebrow: "For You, My Greatest Treasure",
    title: "Congratulations, Rita!",
    script: "You Made it, my love 💕",
    message:
      "You have completed your national service, and I could not be prouder of you. Today is your day, so open this and let me celebrate you properly.",
    button: "Open Your Surprise",
    hint: "Turn your sound on for the full experience",
    image: "rita/portrait-01.jpg",
  },

  // MUSIC (files go in src/assets/audio/)
  //  congrats -> plays when she opens the page
  //  love     -> a playlist that starts when she leaves the NYSC section (or taps
  //              "Continue to our story"). It plays in this order, then starts again from the first.
  //              Add, remove or reorder songs freely. A song whose file is missing is skipped.
  music: {
    congrats: {
      file: "cece-winans-the-goodness-of-god.mp3",
      title: "Congratulations",
    },
    love: [
      { file: "all-of-me.mp3", title: "All of Me" },
      { file: "a-thousand-years.mp3", title: "A Thousand Years" },
      { file: "perfect.mp3", title: "Perfect" },
    ],
  },

  hero: {
    eyebrow: "The woman behind this story",
    title: "Some people make the world more beautiful simply by being in it.",
    titleEmphasis: "You are one of them, Rita.",
    intro:
      "I made this for you because a message was not enough. Here are the things I admire about you: your heart, your faith, your mind, your kindness, and the quiet elegance in everything you do. You are so much more than what the eye sees, and I wanted you to see yourself the way I do.",
    image: "rita/hero-bg.jpeg",
    imageAlt: "Portrait of Rita",
    background: "rita/portrait-02.jpeg",
  },

  nav: [
    { id: "hero", label: "Home" },
    { id: "nysc", label: "NYSC" },
    { id: "about", label: "About You" },
    { id: "letters", label: "Letters" },
    {
      label: "Our Memories",
      children: [
        {
          id: "gallery",
          label: "Your Gallery",
          note: "Your beautiful moments",
        },
        { id: "abuja", label: "Abuja", note: "Four days in August" },
        {
          id: "years",
          label: "Through the Years",
          note: "From school days till now",
        },
        {
          id: "calls",
          label: "Video Calls",
          note: "Close, even from miles away",
        },
      ],
    },
    {
      label: "My Heart",
      children: [
        { id: "prayer", label: "My Prayer", note: "My wishes for you" },
        { id: "forever", label: "Forever", note: "Where I hope this is going" },
      ],
    },
  ],
};
