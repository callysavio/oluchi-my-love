import { DoorOpen, Users, Sprout, Stethoscope } from "lucide-react";

// NYSC PASSING-OUT SECTION
// Photos : put files in  src/assets/images/nysc/   and write "nysc/filename.jpg"
// Videos : put files in  src/assets/videos/nysc/   and write "nysc/filename.mp4"
// To add a photo: add one { id, file, alt, ratio } object to `photos`.
// `ratio` only shapes the placeholder; real photos always keep their own proportions.

export const nysc = {
  ribbon: [
    "Congratulations, Rita",
    "Service year complete",
    "Passed out with honour",
    "Corper today, nurse next",
    "So proud of you",
  ],

  banner: {
    eyebrow: "17 December 2026 · Passing Out Day",
    script: "Congratulations",
    title: "Rita, you finished your national service,",
    titleEm: "and you finished it well.",
    sub: "Today belongs to you. Everything on this page, from the first photograph to the last word, is my way of telling you how proud I am.",
    button: "Celebrate Rita",
    stats: [
      { value: "NYSC", label: "Completed" },
      { value: "17 Dec", label: "Passing out day" },
      { value: "Next", label: "Nursing internship" },
    ],
  },

  // The large portrait beside the headline
  featured: {
    file: "nysc/featured.jpg",
    alt: "Rita on her passing out day",
    tag: "Passed Out",
  },

  message: {
    label: "A message for today",
    greeting: "My dearest Rita,",
    paragraphs: [
      "Today is your passing out day, and the first thing I want you to know is this: I am so proud of you. Not in a small, polite way. Proud in the way that makes me smile on my own when I think about how far you have come.",
      "You have completed your national service. Whatever this year asked of you, you met it with the same calm and dignity I have always admired in you. You did not make a noise about it. You simply did your part faithfully, and you finished well.",
      "Take a moment and see it the way I see it. You are a qualified nurse, you have now completed your national service, and you are still early in your life. Many people spend far longer than you have to get to where you already stand. That is not luck. It is your discipline, your honesty, your prayers, and the grace of the God you love.",
      "I know the wait for your internship has been weighing on you, and I will not pretend that it is small. But hear me clearly: it will come. You have done everything right. You prepared, you stayed patient, and you stayed faithful. A delay is not a denial. The same God who has carried you through school, through your training and through this whole year has not stopped writing your story. When that door opens, you will walk through it ready, and you will be exactly the kind of nurse every patient hopes to meet.",
      "Until then, be gentle with yourself. Do not let worry steal the joy of today. Breathe, smile that beautiful smile, and take a moment to thank God for how far He has brought you. It is a long way, and you walked it with grace.",
      "I am proud of you today. I was proud of you yesterday, and I will be proud of you tomorrow, whatever tomorrow brings. Whatever you need, whether it is prayer, encouragement or simply someone to listen, I am here, and I am on your side.",
    ],
    pull: "A delay is not a denial.",
    pullAfter: 3, // the pull-quote appears after the paragraph with this index
    closing: "Forever proud of you,",
  },

  photosIntro: {
    eyebrow: "Your service year, in pictures",
    title: "Look How Far You Have Come",
    text: "Every one of these pictures is a reminder: you did this. Tap any photograph to see it full-screen.",
  },

  // PICTURES: now 14. Files go in src/assets/images/nysc/
  photos: [
    { id: "n1", file: "nysc/nysc-01.jpeg", alt: "Rita on her passing out day", ratio: "4 / 5" },
    { id: "n2", file: "nysc/nysc-02.jpeg", alt: "Rita smiling at the passing out parade", ratio: "1 / 1" },
    { id: "n3", file: "nysc/nysc-03.jpeg", alt: "Rita during her service year", ratio: "3 / 4" },
    { id: "n4", file: "nysc/nysc-04.jpeg", alt: "Rita with fellow corps members", ratio: "4 / 3" },
    { id: "n5", file: "nysc/nysc-05.jpeg", alt: "Rita in her NYSC outfit", ratio: "4 / 5" },
    { id: "n6", file: "nysc/nysc-06.jpeg", alt: "A memory from Rita's service year", ratio: "3 / 4" },
    { id: "n7", file: "nysc/nysc-07.jpeg", alt: "Rita, radiant on her big day", ratio: "1 / 1" },
    { id: "n8", file: "nysc/nysc-08.jpeg", alt: "Rita at the parade ground", ratio: "4 / 5" },
    { id: "n9", file: "nysc/nysc-09.jpeg", alt: "Rita and friends celebrating", ratio: "4 / 3" },
    { id: "n10", file: "nysc/nysc-10.jpeg", alt: "Rita, a candid moment", ratio: "3 / 4" },
    { id: "n11", file: "nysc/nysc-11.jpeg", alt: "Rita on her passing out day, another moment", ratio: "4 / 5" },
    { id: "n12", file: "nysc/nysc-12.jpeg", alt: "Rita celebrating the end of service", ratio: "1 / 1" },
    { id: "n13", file: "nysc/nysc-13.jpeg", alt: "Rita, smiling brightly", ratio: "3 / 4" },
    { id: "n14", file: "nysc/nysc-14.jpeg", alt: "A special moment from the day", ratio: "4 / 3" },
  ],

  reelsIntro: {
    eyebrow: "Moments in motion",
    title: "Press Play, Corper Rita",
    text: "A few moments I did not want to lose. Tap a video to play it.",
  },

  // VIDEOS: exactly the ones you add. `ratio` "9 / 16" = vertical phone video, "16 / 9" = landscape.
  // `poster` is an optional thumbnail image in src/assets/images/nysc/ (write "nysc/thumb-01.jpg").
   // VIDEOS: now 4. Files go in src/assets/videos/nysc/
  videos: [
    { id: "v1", video: "nysc/pass-out-01.mp4", poster: null, title: "Passing out moment one", ratio: "9 / 16" },
    { id: "v2", video: "nysc/pass-out-02.mp4", poster: null, title: "Passing out moment two", ratio: "9 / 16" },
    { id: "v3", video: "nysc/pass-out-03.mp4", poster: null, title: "Passing out moment three", ratio: "9 / 16" },
    { id: "v4", video: "nysc/pass-out-04.mp4", poster: null, title: "Passing out moment four", ratio: "9 / 16" },
  ],

  next: {
    eyebrow: "The next chapter",
    title: "Your Nursing Internship Is Coming",
    lead: "Waiting is not wasting.",
    text: "I know the waiting is heavy, and that it can make you doubt. But what is meant for you has not passed you by. You are in God's hands, and you are more ready than you realise. This is my prayer for you, for the road ahead:",
    wishes: [
      {
        icon: DoorOpen,
        title: "The right door",
        text: "May God open the exact hospital and placement meant for you, at the right time, and may it come sooner than you expect.",
      },
      {
        icon: Users,
        title: "Favour with people",
        text: "May you meet supervisors, colleagues and mentors who see your worth, teach you well and treat you kindly.",
      },
      {
        icon: Sprout,
        title: "Peace while you wait",
        text: "May worry lose its grip on you. May your heart stay calm, your faith stay firm and your joy stay whole.",
      },
      {
        icon: Stethoscope,
        title: "Growth and impact",
        text: "May you grow into an even more skilled, confident nurse, and may every patient you care for feel the heart I already know.",
      },
    ],
    verse: {
      text: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.",
      cite: "Jeremiah 29:11 (KJV)",
    },
  },

  gratitude: {
    eyebrow: "A moment of thanks",
    title: "Before You Worry, Give Thanks",
    text: "A grateful heart is already ahead. Tap each one, and thank God for it.",
    items: [
      "Your health and strength through this whole year",
      "A national service year, completed",
      "Your qualification as a nurse",
      "The people who prayed for you and supported you",
      "Every door He has already opened",
      "Every door He is still about to open",
    ],
    done: "Look at that. Look at how much there is to be thankful for. God has been faithful to you, and He is not done.",
  },

  finale: {
    eyebrow: "Once more, with feeling",
    line1: "Corper Rita is done.",
    // line2: "Nurse Rita is next.",
    text: "Congratulations, my love. Take a deep breath, enjoy today, and let yourself be celebrated. I am proud of you, I am praying for you, and I am cheering for you, today and always.",
    button: "Continue to our story",
  },
};