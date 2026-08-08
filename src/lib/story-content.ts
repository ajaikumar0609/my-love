/**
 * AVALODA ORU "HI" ❤️ — Authoritative Story Data
 * Tagline: "Oru Bus Seat-la Aarambicha Kadhai... Oru Lifetime Partner-la Mudincha Kadhai."
 */

export const meta = {
  title: "Avaloda Oru 'Hi' ❤️",
  tagline: "Oru Bus Seat-la Aarambicha Kadhai... Oru Lifetime Partner-la Mudincha Kadhai.",
};

export const chapters = [
  { id: "intro", label: "Intro", palette: "black", emotion: "Mystery" },
  { id: "bus", label: "The Bus (2018)", palette: "morning", emotion: "Nostalgia" },
  { id: "school-ends", label: "Life Moves On", palette: "cool", emotion: "Time" },
  { id: "birthday", label: "Sep 6, 2023", palette: "warm", emotion: "Surprise" },
  { id: "fake-id", label: "Fake ID?", palette: "purple", emotion: "Fun" },
  { id: "chats", label: "Conversations", palette: "purple", emotion: "Comfort" },
  { id: "confession", label: "Sep 11, 2023", palette: "gold", emotion: "Shock" },
  { id: "escape", label: "Escape Mode", palette: "gray", emotion: "Uncertainty" },
  { id: "turning-point", label: "Turning Point", palette: "warm", emotion: "Respect" },
  { id: "proposal1", label: "Jan 7, 2024", palette: "pink", emotion: "Commitment" },
  { id: "breakup", label: "The Downfall", palette: "black", emotion: "Pain" },
  { id: "waiting-bus", label: "5 Hours", palette: "cool", emotion: "Loneliness" },
  { id: "twist", label: "Trust", palette: "void", emotion: "Trust" },
  { id: "guilt", label: "Guilt & Love", palette: "purple", emotion: "Reconnection" },
  { id: "proposal2", label: "May 28", palette: "pink", emotion: "Certainty" },
  { id: "today", label: "Today", palette: "gold", emotion: "Peace" },
  { id: "ending", label: "The End", palette: "navy", emotion: "Forever" },
] as const;

export type ChapterId = (typeof chapters)[number]["id"];

export const story = {
  intro: {
    lines: [
      "Life la sila per namma story-ku late ah entry kudupanga...",
      "aana climax avanga illama imagine panna mudiyathu...",
      "En story-yum apdi than...",
    ],
    title: "AVALODA ORU \"HI\" ❤️",
    tagline: "Oru Bus Seat-la Aarambicha Kadhai...\nOru Lifetime Partner-la Mudincha Kadhai.",
  },
  bus: {
    yearStart: "2018",
    yearEnd: "2019",
    location: "Tirunelveli Public Bus",
    backSeat: "Last seat: Friends, Ajai, and her younger brother — full fun and laughter.",
    thought: "\"Nalla alaga iruka...\"",
    frontSeat: "Headphones... looking outside the window. Quiet. Peaceful.",
    realization: "A tiny unnoticed beginning. No love yet.",
  },
  schoolEnds: {
    event: "10th Standard Ends.",
    action: "Ajai changes school. Books close. The bus leaves.",
    tagline: "Life moved on.",
    reflection: "SOMETIMES WE DON'T KNOW WHICH MEMORIES WILL MATTER LATER.",
  },
  birthday: {
    date: "SEPTEMBER 6, 2023 🎂",
    username: "nivi._",
    userStatus: "Active now",
    storyReplyText: "Replied to your story 🎂",
    notification: "Happy Birthday!",
    dialog: [
      { speaker: "Ajai", text: "Thanks nga 😍", time: "09:14 AM" },
      { speaker: "Her", text: "Naan Nivi...", time: "09:15 AM" },
      { speaker: "Ajai", text: "Yaaru...? 🤔", time: "09:16 AM" },
      { speaker: "Her", text: "Namma bus la onna than poirukom...", time: "09:17 AM" },
      { speaker: "Her", text: "Difrin akka.", time: "09:17 AM" },
      { speaker: "Ajai", text: "Ohhhhh...\nNee antha ponnaaa?", time: "09:18 AM" },
      { speaker: "Her", text: "Shobaaa...\nUngaluku nyabagam paduthurathukulla pothum pothum nu aagiduchu. 😂", time: "09:19 AM" },
    ],
  },
  fakeId: {
    thought: "Ajai becomes suspicious...",
    ajaiQuery: "\"Mapla nee thana fake ID la pesura?\"",
    herReply: "\"Naan ponnu dhaan.\"",
    progression: ["Voice note...", "Call...", "VIDEO CALL!"],
    reveal: "Her face appears.",
    ajaiReaction: "\"Ayyooo... Real ah iva dhaana!\"",
  },
  chats: {
    title: "Daily Conversations",
    username: "nivi._",
    userStatus: "Active 5m ago",
    notes: [
      { speaker: "Her", text: "you're still awake?", time: "02:14 AM" },
      { speaker: "Ajai", text: "couldn't sleep. talk to me.", time: "02:15 AM" },
      { speaker: "Her", text: "always. it's 3am again.", time: "03:01 AM" },
      { speaker: "Ajai", text: "good. don't go yet.", time: "03:02 AM" },
    ],
    loveStatus: "LOVE: ZERO. They were simply talking.",
  },
  confession: {
    date: "SEPTEMBER 11, 2023 💥",
    leadIn: "\"Sila questions ketpen...\"",
    questions: [
      "\"Un caste enna?\"",
      "\"Religion?\"",
      "\"Native Tirunelveli thaana?\"",
    ],
    ajaiResponse: "\"En ipdi interview edukura?\"",
    confessionText: "\"Enaku unna pudichiruku... Nee yosichu 3 days la sollu.\"",
    emotion: "Surprise. Awkwardness. Unexpected confession.",
  },
  escape: {
    ajaiExcuse: [
      "\"Nee romba alaga iruka...\"",
      "\"Unaku better paiyan kedaippan.\"",
      "\"Nee enaku thangachi maari.\"",
    ],
    herPersistence: "Three months. She keeps trying. Nobody is wrong. One person is not ready. One person is emotionally committed.",
    lesson: "LOVE SOMETIMES STARTS WITH ONE PERSON BEFORE THE OTHER PERSON IS READY.",
  },
  turningPoint: {
    context: "College. Three best friends. Unexpectedly two people propose. Friendships break. Trust breaks.",
    ajaiRealization: "\"Ellarum pola illa... Iva mattum genuine.\"",
    transformation: ["RESPECT", "CARE", "LOVE"],
  },
  proposal1: {
    date: "07 JAN 2024 ❤️",
    event: "The first official proposal.",
    result: "Ajai proposes. She accepts. Official relationship.",
  },
  breakup: {
    trigger: "Three days later. Board exams. \"Konjam pesama irukalama?\"",
    montage: ["BLOCK", "UNBLOCK", "HOPE", "PAIN", "CALL", "SILENCE", "AGAIN BLOCK", "HEAL", "COMEBACK", "GOODBYE", "REPEAT"],
    subtext: "The relationship that just became official suddenly feels fragile.",
  },
  waitingBus: {
    duration: "FIVE HOURS",
    location: "Bus Stand",
    story: "Five hours waiting at the bus stand. She doesn't know. Ajai just waits for one glimpse.",
    quote: "Sometimes...\nLove doesn't ask to be seen.\nIt just waits.",
  },
  twist: {
    line1: "Sila neram namma oruthar mela vechurukkura nambikkaiya...",
    line2: "Avanga ketkaama irundhaalum, oru chinna moment test pannidum.",
    call: "Ava konjam thayangitu call pannina.",
    request: "\"Konjam cash venum...\"",
    question: "\"Evalo venum?\"",
    action1: "Adhukku mela naan edhuvum kekkala.",
    action2: "Anupitten.",
    realization1: "\"Ava ketadhu kaasu illa.\"",
    realization2: "\"Ava kandadhu... naan.\"",
  },
  guilt: {
    herThought: "\"Ivan ivlo pannitan...\"",
    transformation: ["HATRED", "RESPECT", "FRIENDSHIP", "LOVE"],
    echo: "THE STORY IS COMING BACK TO WHERE IT BELONGS.",
  },
  proposal2: {
    date: "MAY 28 🌸",
    herDemand: "\"Nee thirumba propose pannu.\"",
    scene: "Ajai proposes again. Fear is gone. Doubt is gone. Only love remains.",
    meaning: "The same question, finally answered by two hearts that are ready.",
  },
  today: {
    title: "TODAY ✨",
    description: "At his college. Beside him. His partner. His best friend. His peace.",
    quote: "Sometimes God doesn't remove the right person from your life.\nHe just changes the timing.",
  },
  ending: {
    setting: "College campus. Sunset. Both sitting together, laughing.",
    lines: [
      "Bus-la front seat-la ukkanthirundha oru ponnu...",
      "En life-la first seat eduthuta...",
      "Kaadhal na seekiram kedaikuradhu illa...",
      "Correct person...\nCorrect time...\nCorrect heart...",
      "Indha story-ku hero naan illa...",
      "Enna vida adhigama love pannina ava dhaan...",
    ],
    theEnd: "THE END ❤️",
  },
} as const;

/** Media System Interface */
export type MediaItem = {
  id: string;
  type: "photo" | "video";
  chapter: string;
  date: string;
  caption: string;
  emotion: string;
  url: string;
  poster?: string;
};

// Data URI placeholders to prevent SSL image errors in local dev
const createSvgPhoto = (bg: string, text: string) =>
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450"><rect width="100%" height="100%" fill="${encodeURIComponent(bg)}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23ffffff" font-family="sans-serif" font-size="28" font-weight="300">${encodeURIComponent(text)}</text></svg>`;

export const memories: MediaItem[] = [
  {
    id: "mem-01",
    type: "photo",
    chapter: "bus",
    date: "2018",
    caption: "The front seat where it all began.",
    emotion: "Nostalgia",
    url: createSvgPhoto("oklch(0.25 0.08 55)", "Tirunelveli Bus Seat (2018)"),
  },
  {
    id: "mem-02",
    type: "photo",
    chapter: "birthday",
    date: "Sep 6, 2023",
    caption: "The birthday story reply that changed everything.",
    emotion: "Surprise",
    url: createSvgPhoto("oklch(0.25 0.12 330)", "Instagram DM Reply (Sep 6)"),
  },
  {
    id: "mem-03",
    type: "photo",
    chapter: "fake-id",
    date: "Sep 2023",
    caption: "First video call — 'Ayyooo real ah iva dhaana!'",
    emotion: "Fun",
    url: createSvgPhoto("oklch(0.20 0.10 290)", "First Video Call"),
  },
  {
    id: "mem-04",
    type: "photo",
    chapter: "proposal1",
    date: "Jan 7, 2024",
    caption: "Our first official proposal day.",
    emotion: "Commitment",
    url: createSvgPhoto("oklch(0.22 0.14 15)", "07 JAN 2024"),
  },
  {
    id: "mem-05",
    type: "photo",
    chapter: "waiting-bus",
    date: "2024",
    caption: "Waiting 5 hours just for one glimpse.",
    emotion: "Loneliness",
    url: createSvgPhoto("oklch(0.15 0.05 240)", "5 Hours Bus Stand"),
  },
  {
    id: "mem-06",
    type: "photo",
    chapter: "proposal2",
    date: "May 28",
    caption: "May 28 — Two hearts finally ready.",
    emotion: "Certainty",
    url: createSvgPhoto("oklch(0.25 0.16 350)", "MAY 28 Proposal"),
  },
  {
    id: "mem-07",
    type: "photo",
    chapter: "today",
    date: "Today",
    caption: "Together at college campus.",
    emotion: "Peace",
    url: createSvgPhoto("oklch(0.28 0.10 80)", "Campus Sunset Today"),
  },
];
