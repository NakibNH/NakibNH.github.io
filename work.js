const CONTACT = [
 // [name, text shown, link]
 [{en:'Email',bn:'ইমেইল'}, 'biz.nakibhasan@gmail.com', 'mailto:biz.nakibhasan@gmail.com'],
 [{en:'WhatsApp',bn:'হোয়াটসঅ্যাপ'}, '+880 1944-570945', 'https://wa.me/8801944570945']
];
// The first `lead` videos of a section show at once; the rest open with the More button.
const WORK = [
 {
  "id": "brand",
  "name": {
   "en": "Ads & Brand Videos",
   "bn": "বিজ্ঞাপন ও ব্র্যান্ড ভিডিও"
  },
  "note": {
   "en": "One product, one mood, the whole story in seconds.",
   "bn": "একটি পণ্য, একটি আবহ, অল্প সময়ে পুরো গল্প।"
  },
  "lead": 2,
  "items": [
   {
    "s": "how-to-make-a-coffee",
    "t": {
     "en": "How to Make a Coffee",
     "bn": "কফি বানানোর গল্প"
    },
    "d": {
     "en": "On-screen text moves in step with each stage of making the coffee.",
     "bn": "কফি বানানোর প্রতিটি ধাপের সঙ্গে তাল মিলিয়ে পর্দায় লেখা আসে।"
    },
    "sec": 32,
    "a": 1.778
   },
   {
    "s": "kl-showreel",
    "t": {
     "en": "Kitchen Lookup Showreel",
     "bn": "কিচেন লুকআপ শোরিল"
    },
    "d": {
     "en": "Chopping, frying and plating, cut into one vertical brand reel.",
     "bn": "কাটা, ভাজা আর পরিবেশন, সব মিলিয়ে একটি ভার্টিক্যাল ব্র্যান্ড রিল।"
    },
    "sec": 19,
    "a": 0.562
   },
   {
    "s": "pepsi-ads-made-by-me",
    "t": {
     "en": "Pepsi Concept Ad",
     "bn": "পেপসির কনসেপ্ট বিজ্ঞাপন"
    },
    "d": {
     "en": "A self-made concept spot with animated cans, a splash and a slow pour.",
     "bn": "নিজের ভাবনায় তৈরি বিজ্ঞাপন: অ্যানিমেটেড ক্যান, ছিটকে ওঠা পানীয় আর ধীরে ঢালার দৃশ্য।"
    },
    "sec": 13,
    "a": 1.778
   }
  ]
 },
 {
  "id": "story",
  "name": {
   "en": "Talking-Head & Story Videos",
   "bn": "কথা ও গল্পের ভিডিও"
  },
  "note": {
   "en": "Captions, relevant footage and the right pace.",
   "bn": "ক্যাপশন, প্রাসঙ্গিক ফুটেজ আর ঠিকঠাক গতি।"
  },
  "lead": 2,
  "items": [
   {
    "s": "rw-information-content",
    "t": {
     "en": "The Friend Request",
     "bn": "ফ্রেন্ড রিকোয়েস্ট"
    },
    "d": {
     "en": "A Bangla awareness video about online blackmail that starts with one friend request.",
     "bn": "একটি ফ্রেন্ড রিকোয়েস্ট থেকে শুরু হওয়া অনলাইন ব্ল্যাকমেইল নিয়ে সচেতনতার ভিডিও।"
    },
    "sec": 25,
    "a": 1.778
   },
   {
    "s": "rw-cinematic-video",
    "t": {
     "en": "Building, Shipping, Resetting",
     "bn": "কাজ, পার্সেল আর বিশ্রাম"
    },
    "d": {
     "en": "A quiet day-in-the-life piece that ends on the beach at sunset.",
     "bn": "একটি দিনের শান্ত গল্প, শেষ হয় সূর্যাস্তের সৈকতে।"
    },
    "sec": 49,
    "a": 0.562
   },
   {
    "s": "rat-run-a-story-of-human-struggle",
    "t": {
     "en": "Rat Run",
     "bn": "ইঁদুর দৌড়"
    },
    "d": {
     "en": "A short film essay on the daily race, with an old-film texture.",
     "bn": "প্রতিদিনের ছুটে চলা নিয়ে ছোট ভিডিও, পুরোনো ফিল্মের আমেজে।"
    },
    "sec": 31,
    "a": 1.778
   },
   {
    "s": "rw-islamic-talking-head-videos",
    "t": {
     "en": "Islamic Talk",
     "bn": "ইসলামিক আলোচনা"
    },
    "d": {
     "en": "Captions, library scenes and calligraphy that follow the speaker’s words.",
     "bn": "বক্তার কথার সঙ্গে ক্যাপশন, লাইব্রেরির দৃশ্য আর ক্যালিগ্রাফি।"
    },
    "sec": 60,
    "a": 0.562
   },
   {
    "s": "informative-video",
    "t": {
     "en": "Studio Explainer",
     "bn": "স্টুডিও থেকে তথ্যভিত্তিক ভিডিও"
    },
    "d": {
     "en": "Footage, text and an animated character between the talking shots.",
     "bn": "কথার ফাঁকে ফুটেজ, লেখা আর অ্যানিমেটেড চরিত্র।"
    },
    "sec": 18,
    "a": 1.778
   },
   {
    "s": "rw-islamic-talking-head-videos-2",
    "t": {
     "en": "Lost in Translation",
     "bn": "অনুবাদে যা হারায়"
    },
    "d": {
     "en": "A captioned talking-head short about scripture and translation.",
     "bn": "ধর্মগ্রন্থ ও অনুবাদ নিয়ে ক্যাপশনসহ ছোট আলোচনা।"
    },
    "sec": 60,
    "a": 0.562
   },
   {
    "s": "chatgpt",
    "t": {
     "en": "What ChatGPT Can Do",
     "bn": "ChatGPT দিয়ে যা যা হয়"
    },
    "d": {
     "en": "A narrated list video covering scripts, content ideas, design and more.",
     "bn": "স্ক্রিপ্ট, কনটেন্ট আইডিয়া, ডিজাইনসহ নানা ব্যবহারের তালিকা, বর্ণনাসহ।"
    },
    "sec": 76,
    "a": 1.778
   }
  ]
 },
 {
  "id": "home",
  "name": {
   "en": "Remodeling & Home",
   "bn": "রিমডেলিং ও ঘর"
  },
  "note": {
   "en": "From the old space to the new look in seconds.",
   "bn": "পুরোনো জায়গা থেকে নতুন রূপ, কয়েক সেকেন্ডে।"
  },
  "lead": 2,
  "items": [
   {
    "s": "rw-remodel",
    "t": {
     "en": "Dirt Lot to Sports Court",
     "bn": "খালি মাটি থেকে খেলার কোর্ট"
    },
    "d": {
     "en": "A backyard transformation for Ivy Builders, shown from the ground and the air.",
     "bn": "আইভি বিল্ডার্সের জন্য বাড়ির আঙিনা বদলে যাওয়ার ভিডিও, মাটি আর আকাশ দুই দিক থেকে।"
    },
    "sec": 24,
    "a": 0.562
   },
   {
    "s": "rw-bathroom-remodeling",
    "t": {
     "en": "Bathroom Makeover",
     "bn": "বাথরুমের নতুন রূপ"
    },
    "d": {
     "en": "Muted tones for the before, bright light for the after, so the difference is clear at a glance.",
     "bn": "আগের দৃশ্য মলিন রঙে, পরের দৃশ্য উজ্জ্বল আলোয়। পার্থক্যটা এক নজরেই বোঝা যায়।"
    },
    "sec": 14,
    "a": 0.562
   },
   {
    "s": "rw-ai-video",
    "t": {
     "en": "Building the Court",
     "bn": "কোর্ট তৈরির ধাপ"
    },
    "d": {
     "en": "An aerial build sequence that turns a dirt lot into a finished tennis court.",
     "bn": "ওপর থেকে দেখা খালি জমি ধাপে ধাপে টেনিস কোর্ট হয়ে ওঠে।"
    },
    "sec": 8,
    "a": 0.562
   },
   {
    "s": "kl-before-and-after-remodeling-the-kitchen",
    "t": {
     "en": "Kitchen Before and After",
     "bn": "রান্নাঘর: আগে ও পরে"
    },
    "d": {
     "en": "A cluttered kitchen becomes a calm, open one.",
     "bn": "এলোমেলো রান্নাঘর হয়ে ওঠে গোছানো ও খোলামেলা।"
    },
    "sec": 28,
    "a": 0.562
   },
   {
    "s": "kl-how-to-organize-your-kitchen",
    "t": {
     "en": "Organize a Small Kitchen",
     "bn": "ছোট রান্নাঘর গোছানো"
    },
    "d": {
     "en": "Quick storage tips for small kitchens, captioned in Bangla.",
     "bn": "ছোট রান্নাঘরে জিনিস গুছিয়ে রাখার সহজ উপায়, বাংলা ক্যাপশনসহ।"
    },
    "sec": 12,
    "a": 0.562
   }
  ]
 },
 {
  "id": "cook",
  "name": {
   "en": "Cooking Animations",
   "bn": "রান্নার অ্যানিমেশন"
  },
  "note": {
   "en": "Short videos made for Kitchen Lookup.",
   "bn": "কিচেন লুকআপের জন্য তৈরি ছোট ভিডিও।"
  },
  "lead": 2,
  "items": [
   {
    "s": "kl-nutritional-value-of-vegetables",
    "t": {
     "en": "Broccoli Chef",
     "bn": "ব্রকলি শেফ"
    },
    "d": {
     "en": "A video about the nutrition in vegetables, hosted by a chef who is a broccoli.",
     "bn": "সবজির পুষ্টিগুণ নিয়ে ভিডিও, যেখানে রাঁধুনি নিজেই একটি ব্রকলি।"
    },
    "sec": 40,
    "a": 0.562
   },
   {
    "s": "kl-method-for-making-noodles",
    "t": {
     "en": "Easy Noodles",
     "bn": "সহজ নুডলস"
    },
    "d": {
     "en": "A home-style noodle recipe that ends at the family table.",
     "bn": "ঘরোয়া নুডলসের রেসিপি, শেষ হয় পরিবারের খাবার টেবিলে।"
    },
    "sec": 24,
    "a": 0.562
   },
   {
    "s": "kl-method-for-frying-fish",
    "t": {
     "en": "Crispy Fried Fish",
     "bn": "মচমচে মাছ ভাজা"
    },
    "d": {
     "en": "An anime-style cook fries a whole fish step by step.",
     "bn": "অ্যানিমে ধাঁচের রাঁধুনি ধাপে ধাপে আস্ত মাছ ভাজে।"
    },
    "sec": 22,
    "a": 0.562
   },
   {
    "s": "kl-how-to-fry-fish",
    "t": {
     "en": "Fish Fry with a Little Chef",
     "bn": "ছোট শেফের মাছ ভাজা"
    },
    "d": {
     "en": "A ten-second cartoon version of the fried fish recipe.",
     "bn": "মাছ ভাজার রেসিপির দশ সেকেন্ডের কার্টুন সংস্করণ।"
    },
    "sec": 10,
    "a": 0.562
   }
  ]
 },
 {
  "id": "ai",
  "name": {
   "en": "School Promos (AI)",
   "bn": "স্কুলের প্রচার ভিডিও (AI)"
  },
  "note": {
   "en": "Campaign videos for Prime Islamic Institute in Narsingdi, Bangladesh, made with AI tools.",
   "bn": "নরসিংদীর প্রাইম ইসলামিক ইনস্টিটিউটের প্রচারের জন্য AI দিয়ে তৈরি ভিডিও।"
  },
  "lead": 2,
  "items": [
   {
    "s": "pii-ai-1-december-admission",
    "t": {
     "en": "December Admission",
     "bn": "ডিসেম্বরের ভর্তি"
    },
    "d": {
     "en": "A family’s first visit, made to open the December admission drive.",
     "bn": "একটি পরিবারের প্রথম স্কুল দেখা, ডিসেম্বরের ভর্তি শুরুর জন্য তৈরি।"
    },
    "sec": 30,
    "a": 0.562
   },
   {
    "s": "pii-ai-animated-video-final",
    "t": {
     "en": "A Day at School",
     "bn": "স্কুলে একটি দিন"
    },
    "d": {
     "en": "A cartoon that follows a student from home to class, play and prayer.",
     "bn": "বাড়ি থেকে ক্লাস, খেলা আর নামাজ পর্যন্ত এক শিক্ষার্থীর দিন, কার্টুনে।"
    },
    "sec": 55,
    "a": 1.778
   },
   {
    "s": "pii-ai-fatema",
    "t": {
     "en": "Fatema’s Class",
     "bn": "ফাতেমার ক্লাস"
    },
    "d": {
     "en": "A classroom scene built around a Bangla school poem.",
     "bn": "বাংলা ছড়াকে ঘিরে ক্লাসরুমের একটি দৃশ্য।"
    },
    "sec": 36,
    "a": 0.562
   },
   {
    "s": "pii-ai-text-animation",
    "t": {
     "en": "Yes, It Is Possible",
     "bn": "হ্যাঁ, সম্ভব!"
    },
    "d": {
     "en": "Animated Bangla typography with photo cards.",
     "bn": "ছবির কার্ডসহ বাংলা টাইপোগ্রাফির অ্যানিমেশন।"
    },
    "sec": 52,
    "a": 0.562
   },
   {
    "s": "pii-ai-28-12-2026",
    "t": {
     "en": "Admission Open, Session 2027",
     "bn": "সেশন ২০২৭-এ ভর্তি"
    },
    "d": {
     "en": "A video for parents that walks through the school.",
     "bn": "অভিভাবকদের জন্য স্কুল ঘুরে দেখানো ভিডিও।"
    },
    "sec": 46,
    "a": 0.562
   },
   {
    "s": "pii-ai-12-12-2026",
    "t": {
     "en": "A Tour of the School",
     "bn": "স্কুল ঘুরে দেখা"
    },
    "d": {
     "en": "A three-minute animated story about two men being shown around the school.",
     "bn": "দুজনের স্কুল ঘুরে দেখার তিন মিনিটের অ্যানিমেটেড গল্প।"
    },
    "sec": 181,
    "a": 0.562
   },
   {
    "s": "pii-ai-text-animation-1",
    "t": {
     "en": "Admissions Open",
     "bn": "ভর্তি চলছে"
    },
    "d": {
     "en": "Animated Bangla typography in green and gold.",
     "bn": "সবুজ আর সোনালি রঙে বাংলা টাইপোগ্রাফির অ্যানিমেশন।"
    },
    "sec": 32,
    "a": 0.562
   },
   {
    "s": "pii-ai-location-animation",
    "t": {
     "en": "Directions to the School",
     "bn": "স্কুলে আসার পথ"
    },
    "d": {
     "en": "Routes to the school from three well-known places, on an animated map.",
     "bn": "তিনটি পরিচিত জায়গা থেকে স্কুলে আসার পথ, অ্যানিমেটেড ম্যাপে।"
    },
    "sec": 40,
    "a": 0.562
   },
   {
    "s": "pii-ai-2-december-2027",
    "t": {
     "en": "Grand Opening Invitation",
     "bn": "শুভ উদ্বোধনের আমন্ত্রণ"
    },
    "d": {
     "en": "An invitation to the opening ceremony on 2 January 2027.",
     "bn": "২ জানুয়ারি ২০২৭-এর উদ্বোধনী অনুষ্ঠানের আমন্ত্রণ ভিডিও।"
    },
    "sec": 49,
    "a": 0.562
   },
   {
    "s": "pii-ai-book-festivals-2-jan-2027",
    "t": {
     "en": "Book Festival",
     "bn": "বই উৎসব"
    },
    "d": {
     "en": "A short announcement for the school’s 2027 book festival.",
     "bn": "স্কুলের ২০২৭ সালের বই উৎসবের ছোট ঘোষণা।"
    },
    "sec": 29,
    "a": 0.562
   },
   {
    "s": "pii-ai-text-animation-2",
    "t": {
     "en": "December Free Classes",
     "bn": "ডিসেম্বরের ফ্রি ক্লাস"
    },
    "d": {
     "en": "An animated text announcement for a month of free classes.",
     "bn": "এক মাসের ফ্রি ক্লাসের ঘোষণা, অ্যানিমেটেড লেখায়।"
    },
    "sec": 33,
    "a": 0.562
   },
   {
    "s": "pii-ai-teacher-video",
    "t": {
     "en": "Teachers Speak",
     "bn": "শিক্ষকদের কথা"
    },
    "d": {
     "en": "Staff present the curriculum, classrooms and daycare.",
     "bn": "পাঠ্যক্রম, ক্লাসরুম আর ডে-কেয়ারের কথা জানান শিক্ষকেরা।"
    },
    "sec": 58,
    "a": 0.562
   },
   {
    "s": "pii-ai-admission-form",
    "t": {
     "en": "How to Apply Online",
     "bn": "অনলাইনে ভর্তির আবেদন"
    },
    "d": {
     "en": "A campus tour that leads into the online admission form.",
     "bn": "ক্যাম্পাস দেখানোর পর অনলাইন ভর্তি ফরম পূরণের নিয়ম।"
    },
    "sec": 116,
    "a": 0.562
   },
   {
    "s": "pii-ai-lamppost-banner",
    "t": {
     "en": "Street Banner",
     "bn": "রাস্তার ব্যানার"
    },
    "d": {
     "en": "A street banner brought to life with a camera push and pan.",
     "bn": "ক্যামেরার নড়াচড়ায় জীবন্ত হয়ে ওঠা রাস্তার ব্যানার।"
    },
    "sec": 13,
    "a": 0.562
   }
  ]
 },
 {
  "id": "motion",
  "name": {
   "en": "Motion Graphics & Showreel",
   "bn": "মোশন গ্রাফিক্স ও শোরিল"
  },
  "note": {
   "en": "A showreel, animations, titles and logos.",
   "bn": "শোরিল, অ্যানিমেশন, টাইটেল আর লোগো।"
  },
  "lead": 2,
  "items": [
   {
    "s": "butterflies-animation-advanced-with-birds",
    "t": {
     "en": "Butterfly Name Reveal",
     "bn": "প্রজাপতির আলোয় নাম"
    },
    "d": {
     "en": "A butterfly trails light across the night sky to reveal a name.",
     "bn": "রাতের আকাশে প্রজাপতির আলোয় ফুটে ওঠে একটি নাম।"
    },
    "sec": 12,
    "a": 1.778
   },
   {
    "s": "portfolio",
    "t": {
     "en": "Showreel",
     "bn": "শোরিল"
    },
    "d": {
     "en": "Color, tracking, transitions and titles in under a minute.",
     "bn": "এক মিনিটের কমে কালার, ট্র্যাকিং, ট্রানজিশন আর টাইটেল।"
    },
    "sec": 56,
    "a": 1.778
   },
   {
    "s": "title-intro-template",
    "t": {
     "en": "Title and Intro Template",
     "bn": "টাইটেল ও ইন্ট্রো"
    },
    "d": {
     "en": "A bright, bouncy title sequence.",
     "bn": "উজ্জ্বল, প্রাণবন্ত টাইটেল অ্যানিমেশন।"
    },
    "sec": 7,
    "a": 1.778
   },
   {
    "s": "audio-spectrum",
    "t": {
     "en": "Audio Spectrum",
     "bn": "অডিও স্পেকট্রাম"
    },
    "d": {
     "en": "A logo that pulses and changes shape with the music.",
     "bn": "গানের তালে লোগোর আকার বদলায়।"
    },
    "sec": 209,
    "a": 1.778
   },
   {
    "s": "butterflies-animation-basic",
    "t": {
     "en": "Butterfly Loop",
     "bn": "উড়ন্ত প্রজাপতি"
    },
    "d": {
     "en": "A simple flight animation over drifting clouds.",
     "bn": "ভেসে যাওয়া মেঘের ওপর প্রজাপতির ওড়া।"
    },
    "sec": 5,
    "a": 1.778
   }
  ]
 }
];
