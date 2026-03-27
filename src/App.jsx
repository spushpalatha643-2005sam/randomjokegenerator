import React, { useEffect, useState } from "react";
import JokeCard from "./JokeCard.jsx";

function escapeXml(str) {
  // Prevent SVG text from breaking if it contains special characters.
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getJokeTheme(joke) {
  const text = `${joke?.setup ?? ""} ${joke?.punchline ?? ""}`.toLowerCase();

  if (/(exam|semester|internal|marks|timetable|study|notes)/.test(text)) return "exam";
  if (/(code|bug|semicolon|coding|laptop)/.test(text)) return "coding";
  if (/(group project|project|support|team)/.test(text)) return "project";
  if (/(attendance|class|professor|sir)/.test(text)) return "class";
  if (/(library|librarian|book)/.test(text)) return "library";
  if (/(youtube|meme|memes)/.test(text)) return "memes";
  if (/(food|biryani|dosa|chai|coffee|hungry|tiffin)/.test(text)) return "food";
  if (/(traffic|bus|auto|signal|road)/.test(text)) return "traffic";
  if (/(cricket|match|ipl|six|wicket)/.test(text)) return "cricket";
  if (/(phone|battery|charging|whatsapp|instagram|reels)/.test(text)) return "phone";

  return "fun";
}

function getThemeLabel(theme) {
  switch (theme) {
    case "exam":
      return "EXAM MODE";
    case "coding":
      return "DEBUG MODE";
    case "project":
      return "TEAM MODE";
    case "class":
      return "CLASS MODE";
    case "library":
      return "LIBRARY MODE";
    case "memes":
      return "MEME MODE";
    case "food":
      return "FOOD MODE";
    case "traffic":
      return "TRAFFIC MODE";
    case "cricket":
      return "CRICKET MODE";
    case "phone":
      return "PHONE MODE";
    default:
      return "FUN MODE";
  }
}

function getThemeIconSvg(theme) {
  // Simple icons (easy shapes) so a beginner can understand the SVG.
  switch (theme) {
    case "exam":
      // Paper + check mark
      return `
        <rect x="58" y="250" width="120" height="110" rx="14" fill="rgba(255,255,255,0.85)" stroke="#111827" stroke-width="5"/>
        <rect x="74" y="270" width="88" height="10" rx="5" fill="rgba(17,24,39,0.25)"/>
        <rect x="74" y="292" width="70" height="10" rx="5" fill="rgba(17,24,39,0.25)"/>
        <path d="M82 330 L100 346 L142 305" fill="none" stroke="#16a34a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      `;
    case "coding":
      // Laptop + </> symbol
      return `
        <rect x="48" y="270" width="150" height="85" rx="14" fill="rgba(255,255,255,0.85)" stroke="#111827" stroke-width="5"/>
        <rect x="60" y="282" width="126" height="58" rx="10" fill="rgba(15,23,42,0.10)"/>
        <path d="M80 312 L102 296" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
        <path d="M80 312 L102 328" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
        <path d="M168 312 L146 296" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
        <path d="M168 312 L146 328" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
        <path d="M118 292 L130 332" stroke="#111827" stroke-width="7" stroke-linecap="round"/>
        <rect x="40" y="355" width="166" height="16" rx="8" fill="#111827" opacity="0.85"/>
      `;
    case "project":
      // 3 people circles + connecting line
      return `
        <circle cx="80" cy="292" r="20" fill="rgba(255,255,255,0.85)" stroke="#111827" stroke-width="5"/>
        <circle cx="140" cy="292" r="20" fill="rgba(255,255,255,0.85)" stroke="#111827" stroke-width="5"/>
        <circle cx="110" cy="332" r="20" fill="rgba(255,255,255,0.85)" stroke="#111827" stroke-width="5"/>
        <path d="M98 304 L122 304" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
        <path d="M92 312 L104 322" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
        <path d="M128 322 L140 312" stroke="#111827" stroke-width="6" stroke-linecap="round"/>
      `;
    case "class":
      // Board + chalk line
      return `
        <rect x="46" y="258" width="160" height="110" rx="14" fill="rgba(17,24,39,0.80)" stroke="rgba(255,255,255,0.85)" stroke-width="5"/>
        <path d="M70 290 H178" stroke="rgba(255,255,255,0.85)" stroke-width="7" stroke-linecap="round"/>
        <path d="M70 315 H148" stroke="rgba(255,255,255,0.75)" stroke-width="6" stroke-linecap="round"/>
        <rect x="110" y="366" width="40" height="10" rx="5" fill="rgba(255,255,255,0.55)"/>
      `;
    case "library":
      // Book
      return `
        <path d="M60 265 C85 250, 120 250, 145 265 V365 C120 350, 85 350, 60 365 Z"
              fill="rgba(255,255,255,0.85)" stroke="#111827" stroke-width="5"/>
        <path d="M145 265 C170 250, 205 250, 230 265 V365 C205 350, 170 350, 145 365 Z"
              fill="rgba(255,255,255,0.85)" stroke="#111827" stroke-width="5"/>
        <path d="M145 265 V365" stroke="#111827" stroke-width="5"/>
      `;
    case "memes":
      // Play button
      return `
        <rect x="52" y="270" width="160" height="100" rx="18" fill="rgba(255,255,255,0.85)" stroke="#111827" stroke-width="5"/>
        <polygon points="118,292 118,348 165,320" fill="#ef4444" stroke="#111827" stroke-width="4" stroke-linejoin="round"/>
      `;
    case "food":
      // Plate + steam
      return `
        <ellipse cx="125" cy="330" rx="78" ry="28" fill="rgba(255,255,255,0.85)" stroke="#111827" stroke-width="5"/>
        <ellipse cx="125" cy="325" rx="52" ry="16" fill="rgba(17,24,39,0.08)"/>
        <path d="M90 270 C80 255, 85 245, 95 235" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="6" stroke-linecap="round"/>
        <path d="M125 270 C115 255, 120 245, 130 235" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="6" stroke-linecap="round"/>
        <path d="M160 270 C150 255, 155 245, 165 235" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="6" stroke-linecap="round"/>
      `;
    case "traffic":
      // Traffic light
      return `
        <rect x="80" y="240" width="90" height="140" rx="18" fill="rgba(255,255,255,0.85)" stroke="#111827" stroke-width="5"/>
        <circle cx="125" cy="275" r="18" fill="#ef4444" stroke="#111827" stroke-width="4"/>
        <circle cx="125" cy="310" r="18" fill="#f59e0b" stroke="#111827" stroke-width="4"/>
        <circle cx="125" cy="345" r="18" fill="#22c55e" stroke="#111827" stroke-width="4"/>
        <rect x="118" y="380" width="14" height="28" rx="7" fill="#111827" opacity="0.85"/>
      `;
    case "cricket":
      // Bat + ball
      return `
        <rect x="80" y="250" width="44" height="120" rx="14" fill="rgba(255,255,255,0.85)" stroke="#111827" stroke-width="5"/>
        <rect x="90" y="365" width="24" height="40" rx="12" fill="#111827" opacity="0.85"/>
        <circle cx="170" cy="295" r="18" fill="#ef4444" stroke="#111827" stroke-width="5"/>
        <path d="M160 285 Q170 295 160 305" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="4" stroke-linecap="round"/>
      `;
    case "phone":
      // Phone + battery bar
      return `
        <rect x="78" y="244" width="98" height="150" rx="18" fill="rgba(255,255,255,0.85)" stroke="#111827" stroke-width="5"/>
        <rect x="92" y="262" width="70" height="100" rx="12" fill="rgba(15,23,42,0.10)"/>
        <rect x="104" y="370" width="46" height="10" rx="5" fill="rgba(17,24,39,0.35)"/>
        <rect x="92" y="224" width="70" height="24" rx="12" fill="rgba(255,255,255,0.85)" stroke="#111827" stroke-width="5"/>
        <rect x="102" y="230" width="50" height="12" rx="6" fill="#22c55e"/>
      `;
    default:
      // Star burst
      return `
        <polygon points="125,258 137,286 168,290 144,310 152,340 125,324 98,340 106,310 82,290 113,286"
                 fill="rgba(255,255,255,0.85)" stroke="#111827" stroke-width="5"/>
      `;
  }
}

// Telugu meme vibe in English text (clean and student-friendly).
const MEME_JOKES = [
  {
    setup: "When sir says: 'This is a very easy question.'",
    punchline: "My brain: Ayyo, easy for sir... not for me!",
  },
  {
    setup: "I opened laptop to study at 8 PM.",
    punchline: "By 8:05 PM, YouTube said: welcome to memes marathon.",
  },
  {
    setup: "One day before exam I become very spiritual.",
    punchline: "I pray more than I prepare. Classic student scene.",
  },
  {
    setup: "In group project, everyone says 'I will support.'",
    punchline: "Support means sending one thumbs-up emoji.",
  },
  {
    setup: "Attendance dropped below safe zone.",
    punchline: "Suddenly I reached class before professor. Miracles happen.",
  },
  {
    setup: "I wrote clean code once.",
    punchline: "Then one small bug came and whole confidence went offline.",
  },
  {
    setup: "Mom said: 'Go study, exams are near.'",
    punchline: "I opened notes, read title, and took emotional break.",
  },
  {
    setup: "Lab internal marks are coming today.",
    punchline: "Everyone suddenly becomes best friend with lab assistant.",
  },
  {
    setup: "I said I will sleep early before exam.",
    punchline: "At 2 AM I was watching 'Top 10 study hacks'.",
  },
  {
    setup: "Professor asked: 'Any doubts?'",
    punchline: "Whole class had doubts, but everyone did silent mode.",
  },
  {
    setup: "I made perfect timetable for one week.",
    punchline: "Day 1 finished. Timetable retired peacefully.",
  },
  {
    setup: "Friend said: 'Bro, trust me this chapter is simple.'",
    punchline: "After 10 minutes, both of us were equally confused.",
  },
  {
    setup: "I ordered biryani thinking it will last two meals.",
    punchline: "Reality: one sitting, full finish. Asalu control ekkada?",
  },
  {
    setup: "Morning plan: dosa + chutney, peaceful start.",
    punchline: "Kitchen: 'Gas empty.' Day started with drama.",
  },
  {
    setup: "Traffic signal turned green and everyone became athlete.",
    punchline: "Auto uncle: full speed. Me: seat belt where bro?",
  },
  {
    setup: "Bus came after 30 minutes waiting.",
    punchline: "At the same time… 3 buses came together. Scene set!",
  },
  {
    setup: "Phone battery at 5% and charger is in another room.",
    punchline: "Suddenly I walk like Olympic runner. Ammababoi tension!",
  },
  {
    setup: "WhatsApp group: 'Let’s meet at 6 sharp.'",
    punchline: "Everyone arrived at 7. Sharp means just a feeling.",
  },
  {
    setup: "IPL match last over: heart beat full loud.",
    punchline: "Mom: 'Go bring water.' Me: wicket falls because of me, I know!",
  },
  {
    setup: "I said: 'No more reels, I will focus.'",
    punchline: "Instagram: 'Just one more.' My focus: vanished politely.",
  },
  {
    setup: "Shopping plan: only one item.",
    punchline: "After entering the store: trolley also joined the plan.",
  },
  {
    setup: "Family function: everyone asks 'So, what are you doing now?'",
    punchline: "Me: smiling outside. Inside: Ayyo interview round 6!",
  },
];

export default function App() {
  // Holds the latest joke from the API.
  const [joke, setJoke] = useState(null);

  // Holds the current image URL (we update it to "refresh" the picture).
  const [imageUrl, setImageUrl] = useState("");

  // Simple UI states for beginners: loading + error.
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function generateCartoonSvgDataUrl(jokeForText) {
    // Generated inline SVG so the "meme/cartoon" ALWAYS displays.
    const bubbleEn = jokeForText
      ? escapeXml(jokeForText.punchline.split(" ").slice(0, 5).join(" ") + "…")
      : "FUNNY!";
    const bubbleTag = ["Ayyo!", "Asalu!", "Ammababoi!", "Scene!"][Math.floor(Math.random() * 4)];
    const theme = getJokeTheme(jokeForText);
    const themeLabel = getThemeLabel(theme);
    const themeIcon = getThemeIconSvg(theme);

    // Small inline SVG so the cartoon always displays.
    const bg1 = ["#7c3aed", "#06b6d4", "#f97316", "#22c55e", "#3b82f6"][Math.floor(Math.random() * 5)];
    const bg2 = ["#0ea5e9", "#a78bfa", "#f43f5e", "#f59e0b", "#10b981"][Math.floor(Math.random() * 5)];
    const hair = ["#111827", "#3f2b2b", "#6b4f3b", "#1f2937"][Math.floor(Math.random() * 4)];
    const shirt = ["#f43f5e", "#8b5cf6", "#06b6d4", "#22c55e", "#f97316"][Math.floor(Math.random() * 5)];
    const bubble = ["#ffffff", "#fff7ed", "#ecfeff", "#fdf4ff"][Math.floor(Math.random() * 4)];
    const face = "#fde68a";

    const eyeX1 = 255 + Math.floor(Math.random() * 20);
    const eyeX2 = 345 + Math.floor(Math.random() * 20);
    const eyeY = 175 + Math.floor(Math.random() * 10);
    const mouthY = 240 + Math.floor(Math.random() * 14);
    const mouthW = 110 + Math.floor(Math.random() * 30);
    const expression = ["smile", "grin", "open"][Math.floor(Math.random() * 3)];
    const hasGlasses = Math.random() > 0.45;
    const hasBlush = Math.random() > 0.35;
    const accessory = ["cap", "none", "star", "none"][Math.floor(Math.random() * 4)];

    const mouthPath =
      expression === "open"
        ? `<ellipse cx="300" cy="${mouthY + 8}" rx="${Math.floor(mouthW / 3)}" ry="18" fill="#111827"/>`
        : `<path d="M300 ${mouthY} C ${300 - mouthW / 2} ${mouthY + 26}, ${300 + mouthW / 2} ${mouthY + 26}, 300 ${mouthY}" fill="none" stroke="#111827" stroke-width="${expression === "grin" ? 12 : 9}" stroke-linecap="round"/>`;

    const glassesSvg = hasGlasses
      ? `
        <circle cx="${eyeX1}" cy="${eyeY}" r="24" fill="none" stroke="#111827" stroke-width="6"/>
        <circle cx="${eyeX2}" cy="${eyeY}" r="24" fill="none" stroke="#111827" stroke-width="6"/>
        <rect x="${eyeX1 + 20}" y="${eyeY - 4}" width="${eyeX2 - eyeX1 - 40}" height="8" fill="#111827"/>
      `
      : "";

    const blushSvg = hasBlush
      ? `
        <ellipse cx="228" cy="225" rx="18" ry="10" fill="#fb7185" opacity="0.45"/>
        <ellipse cx="372" cy="225" rx="18" ry="10" fill="#fb7185" opacity="0.45"/>
      `
      : "";

    const accessorySvg =
      accessory === "cap"
        ? `<path d="M225 148 C255 95, 345 95, 375 148 L375 160 L225 160 Z" fill="${shirt}"/><path d="M365 160 C390 162, 405 172, 410 182 C392 180, 376 176, 360 168 Z" fill="${shirt}" opacity="0.9"/>`
        : accessory === "star"
          ? `<polygon points="300,80 312,107 342,110 319,130 326,160 300,144 274,160 281,130 258,110 288,107" fill="#fde047" stroke="#111827" stroke-width="4"/>`
          : "";

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${bg1}"/>
            <stop offset="1" stop-color="${bg2}"/>
          </linearGradient>
        </defs>
        <rect width="600" height="400" fill="url(#bg)"/>
        <circle cx="80" cy="80" r="45" fill="rgba(255,255,255,0.2)"/>
        <circle cx="520" cy="95" r="30" fill="rgba(255,255,255,0.22)"/>
        <circle cx="70" cy="325" r="26" fill="rgba(255,255,255,0.18)"/>
        ${themeIcon}
        <rect x="40" y="232" width="190" height="28" rx="14" fill="rgba(17,24,39,0.75)"/>
        <text x="135" y="252" font-size="16" text-anchor="middle" font-family="Arial, sans-serif" font-weight="800" fill="rgba(255,255,255,0.92)">${themeLabel}</text>
        <rect x="420" y="20" rx="20" ry="20" width="150" height="74" fill="${bubble}" stroke="#111827" stroke-width="4"/>
        <polygon points="430,94 448,90 438,112" fill="${bubble}" stroke="#111827" stroke-width="4"/>
        <text x="495" y="58" font-size="26" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" fill="#111827">${bubbleEn}</text>
        <text x="495" y="88" font-size="18" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" fill="#111827">${bubbleTag}</text>
        <circle cx="300" cy="210" r="105" fill="${face}" stroke="rgba(0,0,0,0.12)" stroke-width="4"/>
        <path d="M225 155 C260 70, 340 70, 375 155 L225 155 Z" fill="${hair}"/>
        ${accessorySvg}
        <circle cx="${eyeX1}" cy="${eyeY}" r="18" fill="#111827"/>
        <circle cx="${eyeX2}" cy="${eyeY}" r="18" fill="#111827"/>
        <circle cx="${eyeX1 - 6}" cy="${eyeY - 7}" r="6" fill="white"/>
        <circle cx="${eyeX2 - 6}" cy="${eyeY - 7}" r="6" fill="white"/>
        ${glassesSvg}
        ${blushSvg}
        ${mouthPath}
        <path d="M165 400 C 190 270, 235 260, 300 260 C 365 260, 410 270, 435 400 Z" fill="${shirt}" opacity="0.95"/>
        <path d="M250 290 C 275 325, 325 325, 350 290" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="8" stroke-linecap="round"/>
      </svg>
    `.trim();

    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  function fetchNewJoke() {
    setLoading(true);
    setError("");

    // Pick a random Telugu-meme-style joke.
    const pick = MEME_JOKES[Math.floor(Math.random() * MEME_JOKES.length)];

    // Show the loading state and immediately generate a "meme image".
    setImageUrl(generateCartoonSvgDataUrl(pick));
    setTimeout(() => {
      setJoke(pick);
      setLoading(false);
    }, 400);
  }

  // Fetch one joke (and one image) when the app first loads.
  useEffect(() => {
    fetchNewJoke();
  }, []);

  return (
    <div className="page">
      <JokeCard
        imageUrl={imageUrl}
        joke={joke}
        loading={loading}
        error={error}
        onNewJoke={fetchNewJoke}
      />
    </div>
  );
}

