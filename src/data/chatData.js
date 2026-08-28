export const chats = [
  {
    id: 1,
    name: "Pink Panda",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    time: "9:36",
    message: "You: thnx!",
    online: true,
    unread: 0,
    pinned: true,
    archived: false,
    update: false,
  },
  {
    id: 2,
    name: "Dog Hat",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    time: "9:36",
    message: "It's so quite outside 🥱",
    online: true,
    unread: 2,
    pinned: true,
    archived: false,
    update: false,
  },
  {
    id: 3,
    name: "Cute Turtle",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    time: "9:36",
    message: "That's It. Goodbye!",
    online: true,
    unread: 3,
    pinned: false,
    archived: false,
    update: false,
  },
  {
    id: 4,
    name: "Cool spirit",
    avatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
    time: "9:36",
    message: "Look what I found",
    online: true,
    unread: 0,
    pinned: false,
    archived: false,
    update: false,
  },
  {
    id: 5,
    name: "strange cat",
    avatar:
      "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?auto=format&fit=crop&w=200&q=80",
    time: "9:36",
    message: "You: Hi, sorry to bother you..",
    online: true,
    unread: 0,
    pinned: false,
    archived: false,
    update: false,
  },
  {
    id: 6,
    name: "Fire Fox",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
    time: "9:36",
    message: "What does the fox says?",
    online: true,
    unread: 0,
    pinned: false,
    archived: false,
    update: true,
  },
  {
    id: 7,
    name: "Blue Bird",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
    time: "8:52",
    message: "See you tomorrow",
    online: false,
    unread: 0,
    pinned: false,
    archived: true,
    update: false,
  },

   {
    id: 8,
    name: "Green Cat",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    time: "8:30",
    message: "See you soon",
    online: true,
    unread: 1,
    pinned: false,
    archived: false,
    update: false,
  },

  {
    id: 9,
    name: "Blue Fox",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    time: "8:10",
    message: "Good morning!",
    online: false,
    unread: 0,
    pinned: false,
    archived: false,
    update: false,
  },

  {
    id: 10,
    name: "Little Panda",
    avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&q=80",
    time: "7:50",
    message: "Are you coming?",
    online: true,
    unread: 2,
    pinned: false,
    archived: false,
    update: false,
  },
];

export const initialMessages = {
  /* =====================================================
     1. PINK PANDA
  ====================================================== */

  1: [
    {
      id: 101,
      type: "received",
      text: "Hi 👋, How are ya ?",
      time: "9:30",
    },
    {
      id: 102,
      type: "sent",
      text: "Hi 👋 Panda, not bad, u ?",
      time: "9:31",
    },
    {
      id: 103,
      type: "received",
      text: "I'm doing great! 😊",
      time: "9:32",
    },
    {
      id: 104,
      type: "received",
      text: "Are you working on the chat app today?",
      time: "9:33",
    },
    {
      id: 105,
      type: "sent",
      text: "Yes, I'm working on the responsive layout.",
      time: "9:34",
    },
    {
      id: 106,
      type: "received",
      text: "Nice! Can you send me the latest design?",
      time: "9:35",
    },
    {
      id: 107,
      type: "sent",
      text: "Sure, I'll send it now.",
      time: "9:36",
    },
    {
      id: 108,
      type: "image",
      time: "9:37",
      reaction: "🔥 1",
      image:
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 109,
      type: "received",
      text: "This looks really good!",
      time: "9:38",
    },
    {
      id: 110,
      type: "sent",
      text: "Can you send it as file ?",
      time: "9:40",
    },
    {
      id: 111,
      type: "file",
      fileName: "Abstract.png",
      time: "9:41",
    },
    {
      id: 112,
      type: "received",
      text: "Got it 👍",
      time: "9:42",
    },
    {
      id: 113,
      type: "sent",
      text: "Thnx!",
      time: "9:43",
    },
  ],

  /* =====================================================
     2. DOG HAT
  ====================================================== */

  2: [
    {
      id: 201,
      type: "received",
      text: "It's so quiet outside 🥱",
      time: "9:10",
    },
    {
      id: 202,
      type: "sent",
      text: "Really? I thought it was noisy.",
      time: "9:12",
    },
    {
      id: 203,
      type: "received",
      text: "Nope, everyone seems to be sleeping.",
      time: "9:14",
    },
    {
      id: 204,
      type: "sent",
      text: "That's actually nice sometimes 😄",
      time: "9:16",
    },
    {
      id: 205,
      type: "received",
      text: "Yeah, I can finally concentrate.",
      time: "9:18",
    },
    {
      id: 206,
      type: "sent",
      text: "What are you working on?",
      time: "9:20",
    },
    {
      id: 207,
      type: "received",
      text: "Just finishing a few things.",
      time: "9:22",
    },
    {
      id: 208,
      type: "sent",
      text: "Okay, don't work too late!",
      time: "9:24",
    },
  ],

  /* =====================================================
     3. CUTE TURTLE
  ====================================================== */

  3: [
    {
      id: 301,
      type: "received",
      text: "That's it. Goodbye!",
      time: "8:40",
    },
    {
      id: 302,
      type: "sent",
      text: "Wait 😂 where are you going?",
      time: "8:42",
    },
    {
      id: 303,
      type: "received",
      text: "I have to leave now.",
      time: "8:44",
    },
    {
      id: 304,
      type: "sent",
      text: "Okay, talk to you later.",
      time: "8:46",
    },
    {
      id: 305,
      type: "received",
      text: "Sure! Have a great day 👋",
      time: "8:48",
    },
    {
      id: 306,
      type: "sent",
      text: "You too!",
      time: "8:50",
    },
  ],

  /* =====================================================
     4. COOL SPIRIT
  ====================================================== */

  4: [
    {
      id: 401,
      type: "received",
      text: "Look what I found!",
      time: "8:30",
    },
    {
      id: 402,
      type: "sent",
      text: "What is it?",
      time: "8:31",
    },
    {
      id: 403,
      type: "image",
      time: "8:32",
      reaction: "❤️ 2",
      image:
        "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 404,
      type: "received",
      text: "Pretty cool, right?",
      time: "8:33",
    },
    {
      id: 405,
      type: "sent",
      text: "Wow! That's actually beautiful.",
      time: "8:35",
    },
    {
      id: 406,
      type: "received",
      text: "I thought you'd like it 😄",
      time: "8:36",
    },
  ],

  /* =====================================================
     5. STRANGE CAT
  ====================================================== */

  5: [
    {
      id: 501,
      type: "received",
      text: "Hey! Are you free today?",
      time: "8:15",
    },
    {
      id: 502,
      type: "sent",
      text: "Yes, what's up?",
      time: "8:17",
    },
    {
      id: 503,
      type: "received",
      text: "I wanted to discuss the project.",
      time: "8:18",
    },
    {
      id: 504,
      type: "sent",
      text: "Sure. We can discuss it now.",
      time: "8:20",
    },
    {
      id: 505,
      type: "received",
      text: "Perfect. I'll send you the details.",
      time: "8:21",
    },
    {
      id: 506,
      type: "file",
      fileName: "Project-Details.pdf",
      time: "8:22",
    },
    {
      id: 507,
      type: "sent",
      text: "Received. I'll check it.",
      time: "8:24",
    },
  ],

  /* =====================================================
     6. FIRE FOX
  ====================================================== */

  6: [
    {
      id: 601,
      type: "received",
      text: "What does the fox say? 🦊",
      time: "7:45",
    },
    {
      id: 602,
      type: "sent",
      text: "Ring-ding-ding-ding-dingeringeding 😂",
      time: "7:46",
    },
    {
      id: 603,
      type: "received",
      text: "Hahaha exactly!",
      time: "7:47",
    },
    {
      id: 604,
      type: "sent",
      text: "That song is stuck in my head now.",
      time: "7:49",
    },
    {
      id: 605,
      type: "received",
      text: "Same here 😆",
      time: "7:50",
    },
  ],

  /* =====================================================
     7. BLUE BIRD
  ====================================================== */

  7: [
    {
      id: 701,
      type: "received",
      text: "See you tomorrow 👋",
      time: "8:40",
    },
    {
      id: 702,
      type: "sent",
      text: "Sure! See you tomorrow.",
      time: "8:42",
    },
    {
      id: 703,
      type: "received",
      text: "Don't forget about the meeting.",
      time: "8:45",
    },
    {
      id: 704,
      type: "sent",
      text: "I won't forget.",
      time: "8:47",
    },
    {
      id: 705,
      type: "received",
      text: "Great. Have a good night!",
      time: "8:49",
    },
  ],

  /* =====================================================
     8. GREEN CAT
  ====================================================== */

  8: [
    {
      id: 801,
      type: "received",
      text: "Hey! Are you free today?",
      time: "8:20",
    },
    {
      id: 802,
      type: "sent",
      text: "Yes, I'm free after lunch.",
      time: "8:22",
    },
    {
      id: 803,
      type: "received",
      text: "Perfect! Let's catch up then 😊",
      time: "8:24",
    },
    {
      id: 804,
      type: "sent",
      text: "Sounds good!",
      time: "8:26",
    },
    {
      id: 805,
      type: "received",
      text: "I'll message you when I'm ready.",
      time: "8:28",
    },
    {
      id: 806,
      type: "sent",
      text: "Okay 👍",
      time: "8:30",
    },
  ],

  /* =====================================================
     9. BLUE FOX
  ====================================================== */

  9: [
    {
      id: 901,
      type: "received",
      text: "Good morning! ☀️",
      time: "8:10",
    },
    {
      id: 902,
      type: "sent",
      text: "Good morning! How are you?",
      time: "8:12",
    },
    {
      id: 903,
      type: "received",
      text: "I'm doing great. Have a nice day!",
      time: "8:14",
    },
    {
      id: 904,
      type: "sent",
      text: "Thank you! You too.",
      time: "8:16",
    },
    {
      id: 905,
      type: "received",
      text: "Are you working today?",
      time: "8:18",
    },
    {
      id: 906,
      type: "sent",
      text: "Yes, I have a lot to finish.",
      time: "8:20",
    },
  ],

  /* =====================================================
     10. LITTLE PANDA
  ====================================================== */

  10: [
    {
      id: 1001,
      type: "received",
      text: "Are you coming?",
      time: "7:50",
    },
    {
      id: 1002,
      type: "sent",
      text: "Yes, I'll be there soon.",
      time: "7:52",
    },
    {
      id: 1003,
      type: "received",
      text: "How long will it take?",
      time: "7:53",
    },
    {
      id: 1004,
      type: "sent",
      text: "Probably around 15 minutes.",
      time: "7:55",
    },
    {
      id: 1005,
      type: "received",
      text: "Okay, I'll wait for you.",
      time: "7:57",
    },
    {
      id: 1006,
      type: "sent",
      text: "See you soon! 👋",
      time: "7:59",
    },
  ],
};