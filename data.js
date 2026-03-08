// ══════════════════════════════════════════════════════
// HUDDLEUP — DATA.JS
// Mock data for demo
// ══════════════════════════════════════════════════════

const QUIZ_QUESTIONS = [
  {
    q: "You arrive at an event where you know no one. What's your move?",
    opts: [
      "Walk straight up to the most interesting group",
      "Scan the room first and pick my moment",
      "Look for someone standing alone",
      "Grab a drink and observe the vibe"
    ]
  },
  {
    q: "Your perfect hangout looks like...",
    opts: [
      "A buzzing group dinner",
      "A small group deep conversation",
      "Wandering somewhere new together",
      "Doing an activity side by side"
    ]
  },
  {
    q: "A random invite appears: \"Secret dinner with strangers tonight.\"",
    opts: [
      "I'm already on my way",
      "Sounds fun, I'd try it",
      "Maybe — if a friend comes too",
      "I'd think about it for a week"
    ]
  },
  {
    q: "If this app worked perfectly for you, what would happen?",
    opts: [
      "I'd meet fascinating new people",
      "I'd find collaborators for my ideas",
      "I'd build deeper friendships",
      "I'd discover things I didn't know I needed"
    ]
  },
  {
    q: "After a big event your social battery feels...",
    opts: [
      "Fully charged — give me more",
      "Happy but tired",
      "Neutral — depends on the crowd",
      "I need quiet time to recover"
    ]
  }
];

const CONNECTOR_TYPES = [
  {
    name: "The Social Spark",
    desc: "You start conversations everywhere you go. People leave feeling more alive after talking to you. Your challenge isn't meeting people — it's keeping them. HuddleUp handles the follow-through so you never lose a good connection."
  },
  {
    name: "The Curious Explorer",
    desc: "You love discovering new people and unexpected ideas. You're at your best when a conversation goes somewhere you didn't expect. HuddleUp finds the events and people who'll surprise you."
  },
  {
    name: "The Thoughtful Connector",
    desc: "You build meaningful relationships, not collections of contacts. You remember details, follow up properly, and show up for people. HuddleUp makes sure the right people can find someone as genuine as you."
  },
  {
    name: "The Quiet Adventurer",
    desc: "You're an introvert who still seeks real experiences. You prefer one great conversation over a room full of small talk. HuddleUp finds the right environments where you can meet people naturally, without the noise."
  },
  {
    name: "The Community Builder",
    desc: "You see the potential in bringing people together. You think in networks — who should know who, what group is missing. HuddleUp gives you the tools to make those introductions and watch something grow."
  }
];

const CATEGORIES = [
  {
    id: "music", icon: "🎵", name: "Music",
    question: "What kind of music are you into?",
    tags: ["Pop", "Indie", "R&B / Soul", "Hip-Hop", "Jazz", "Classical", "Electronic", "Afrobeats", "Rock", "Folk", "Latin", "K-Pop", "Drill / Grime", "Gospel", "Alternative"],
    platformLabel: "Connect your music apps",
    platforms: [
      { logo: "♪", name: "Spotify", cls: "pl-spotify", desc: "Top artists, genres, playlists" },
      { logo: "🍎", name: "Apple Music", cls: "pl-goodreads", desc: "Your music library" },
      { logo: "▶", name: "YouTube Music", cls: "pl-luma", desc: "Listening history" }
    ]
  },
  {
    id: "books", icon: "📚", name: "Books",
    question: "What do you love reading?",
    tags: ["Literary Fiction", "Sci-Fi / Fantasy", "Non-Fiction", "Self-Development", "Psychology", "History", "Biographies", "Philosophy", "True Crime", "Romance", "Thrillers", "Business", "Poetry", "Graphic Novels"],
    platformLabel: "Connect your reading apps",
    platforms: [
      { logo: "📗", name: "Goodreads", cls: "pl-goodreads", desc: "Books read, favourites" },
      { logo: "🎧", name: "Audible", cls: "pl-audible", desc: "Audiobook history" },
      { logo: "📚", name: "StoryGraph", cls: "pl-letterboxd", desc: "Reading stats" }
    ]
  },
  {
    id: "film", icon: "🎬", name: "Film & TV",
    question: "What do you watch?",
    tags: ["Arthouse", "Hollywood", "Horror", "Comedy", "Documentary", "Sci-Fi", "Thriller", "International Cinema", "Anime", "TV Series", "Reality TV", "Classic Films"],
    platformLabel: "Connect your film apps",
    platforms: [
      { logo: "🎬", name: "Letterboxd", cls: "pl-letterboxd", desc: "Films watched & loved" },
      { logo: "▶", name: "YouTube", cls: "pl-luma", desc: "Watch history" }
    ]
  },
  {
    id: "sports", icon: "🏃", name: "Sports",
    question: "What do you do?",
    tags: ["Running", "Cycling", "Hiking", "Yoga", "Gym", "Swimming", "Climbing", "Tennis", "Football", "Basketball", "Netball", "Rowing", "CrossFit", "Dance", "Martial Arts", "Triathlon"],
    platformLabel: "Connect your fitness apps",
    platforms: [
      { logo: "⚡", name: "Strava", cls: "pl-strava", desc: "Activities, routes, clubs" },
      { logo: "🏃", name: "Nike Run Club", cls: "pl-luma", desc: "Runs & workouts" },
      { logo: "🍎", name: "Apple Health", cls: "pl-goodreads", desc: "Activity data" }
    ]
  },
  {
    id: "food", icon: "🍕", name: "Food & Drink",
    question: "What's your food world?",
    tags: ["Japanese", "Italian", "Middle Eastern", "West African", "Indian", "Mexican", "East Asian", "Caribbean", "Vegan", "Fine Dining", "Street Food", "Brunch", "Baking", "Cocktails", "Wine", "Coffee"],
    platformLabel: "Connect your food apps",
    platforms: [
      { logo: "📸", name: "Instagram", cls: "pl-instagram", desc: "Food accounts you follow" },
      { logo: "🗺️", name: "Google Maps", cls: "pl-luma", desc: "Saved restaurants" }
    ]
  },
  {
    id: "art", icon: "🎨", name: "Art & Culture",
    question: "What kind of art moves you?",
    tags: ["Contemporary Art", "Street Art", "Photography", "Illustration", "Theatre", "Dance", "Opera", "Architecture", "Fashion as Art", "Sculpture", "Performance Art"],
    platformLabel: "Connect your art apps",
    platforms: [
      { logo: "📸", name: "Instagram", cls: "pl-instagram", desc: "Artists you follow" },
      { logo: "🎨", name: "Behance", cls: "pl-letterboxd", desc: "Creative work" }
    ]
  },
  {
    id: "tech", icon: "💻", name: "Tech & Work",
    question: "What's your professional world?",
    tags: ["AI / Machine Learning", "Product Management", "UX / Design", "Software Engineering", "Data Science", "Startups", "Cybersecurity", "Climate Tech", "Fintech", "Healthtech", "Marketing"],
    platformLabel: "Connect your professional apps",
    platforms: [
      { logo: "in", name: "LinkedIn", cls: "pl-linkedin", desc: "Connections, bio, job title" },
      { logo: "✦", name: "Luma", cls: "pl-luma", desc: "Events you've attended" },
      { logo: "🎟", name: "Eventbrite", cls: "pl-eventbrite", desc: "Tickets & history" }
    ]
  },
  {
    id: "wellness", icon: "🧘", name: "Wellness",
    question: "What does wellness mean to you?",
    tags: ["Meditation", "Yoga", "Breathwork", "Sound Healing", "Journaling", "Nutrition", "Cold Water", "Sleep & Recovery", "Spiritual Practice", "Therapy"],
    platformLabel: "Connect your wellness apps",
    platforms: [
      { logo: "🧘", name: "Calm / Headspace", cls: "pl-goodreads", desc: "Meditation streaks" },
      { logo: "�", name: "Apple Health", cls: "pl-luma", desc: "Sleep & wellness data" }
    ]
  },
  {
    id: "games", icon: "🎮", name: "Games",
    question: "What do you play?",
    tags: ["Board Games", "Card Games", "Video Games", "Esports", "Tabletop RPG", "Pub Quizzes", "Escape Rooms", "Chess", "Strategy Games", "Word Games"],
    platformLabel: "Connect your gaming apps",
    platforms: [
      { logo: "🎮", name: "Steam", cls: "pl-tiktok", desc: "Game library & hours" },
      { logo: "♟", name: "Chess.com", cls: "pl-letterboxd", desc: "Chess rating" }
    ]
  },
  {
    id: "fashion", icon: "👗", name: "Fashion",
    question: "What's your fashion world?",
    tags: ["Streetwear", "Vintage / Thrift", "Sustainable", "High Fashion", "Minimalist", "Maximalist", "Sportswear", "Subculture", "Modest Fashion", "DIY"],
    platformLabel: "Connect your fashion apps",
    platforms: [
      { logo: "📸", name: "Instagram", cls: "pl-instagram", desc: "Fashion accounts" },
      { logo: "🎵", name: "TikTok", cls: "pl-tiktok", desc: "FashionTok content" },
      { logo: "👗", name: "Depop / Vinted", cls: "pl-luma", desc: "Vintage & resale" }
    ]
  },
  {
    id: "travel", icon: "✈️", name: "Travel",
    question: "How do you travel?",
    tags: ["City Breaks", "Nature & Adventure", "Backpacking", "Solo Travel", "Group Travel", "Festival Travel", "Food Tourism", "Cultural Immersion", "Luxury", "Budget"],
    platformLabel: "Connect your travel apps",
    platforms: [
      { logo: "📸", name: "Instagram", cls: "pl-instagram", desc: "Travel accounts & saves" },
      { logo: "🗺️", name: "Google Maps", cls: "pl-luma", desc: "Saved places worldwide" }
    ]
  },
  {
    id: "learning", icon: "🎓", name: "Learning",
    question: "What are you curious about?",
    tags: ["Technology & AI", "Science", "Philosophy", "History", "Psychology", "Politics", "Economics", "Environment", "Space", "Language Learning", "Entrepreneurship"],
    platformLabel: "Connect your learning apps",
    platforms: [
      { logo: "🎧", name: "Spotify Podcasts", cls: "pl-spotify", desc: "Podcasts you follow" },
      { logo: "📺", name: "YouTube", cls: "pl-luma", desc: "Learning channels" },
      { logo: "🎓", name: "Coursera", cls: "pl-letterboxd", desc: "Courses completed" }
    ]
  }
];

const ALL_PLATFORMS = [
  { logo: "👥", cls: "pl-contacts", name: "Phone Contacts", desc: "See which friends are on HuddleUp", url: "contacts://" },
  { logo: "in", cls: "pl-linkedin", name: "LinkedIn", desc: "Connections, job title, bio", url: "https://www.linkedin.com" },
  { logo: "📸", cls: "pl-instagram", name: "Instagram", desc: "Interests from who you follow", url: "https://www.instagram.com" },
  { logo: "🎵", cls: "pl-tiktok", name: "TikTok", desc: "Content interests & creators", url: "https://www.tiktok.com" },
  { logo: "𝕏", cls: "pl-twitter", name: "X / Twitter", desc: "Topics and people you follow", url: "https://x.com" },
  { logo: "f", cls: "pl-facebook", name: "Facebook", desc: "Friends & groups", url: "https://www.facebook.com" },
  { logo: "♪", cls: "pl-spotify", name: "Spotify", desc: "Top artists, genres, playlists", url: "https://open.spotify.com" },
  { logo: "⚡", cls: "pl-strava", name: "Strava", desc: "Activities, routes, clubs", url: "https://www.strava.com" },
  { logo: "📗", cls: "pl-goodreads", name: "Goodreads", desc: "Books read, favourites, genres", url: "https://www.goodreads.com" },
  { logo: "🎬", cls: "pl-letterboxd", name: "Letterboxd", desc: "Films watched & loved", url: "https://letterboxd.com" },
  { logo: "✦", cls: "pl-luma", name: "Luma", desc: "Events you've attended", url: "https://lu.ma" },
  { logo: "🎟", cls: "pl-eventbrite", name: "Eventbrite", desc: "Tickets & event history", url: "https://www.eventbrite.co.uk" },
  { logo: "🎧", cls: "pl-audible", name: "Audible", desc: "Audiobooks & listening habits", url: "https://www.audible.co.uk" }
];

const EVENTS = [
  {
    id: 1, cat: "tech", emoji: "💻", color: "#EDE9FE",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80",
    title: "AI Founders Meetup",
    meta: "Thu 12 Mar · 6:30pm · Hoxton Square, EC1",
    conns: ["F", "M"],
    connText: "Fatima + Marcus going",
    free: true,
    pts: "+75 pts",
    review: "Best AI community night in London. Easy to meet people, everyone's building something interesting."
  },
  {
    id: 2, cat: "music", emoji: "🎵", color: "#FCE7F3",
    img: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=600&q=80",
    title: "Jazz Night at Ronnie Scott's",
    meta: "Fri 13 Mar · 8pm · Frith St, Soho, W1",
    conns: ["P"],
    connText: "Priya is interested",
    free: false,
    pts: "+50 pts",
    review: "A London institution. Intimate, world-class musicians. Worth every penny."
  },
  {
    id: 3, cat: "food", emoji: "🍽️", color: "#FEF3C7",
    img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80",
    title: "Roti King Pop-Up Supper",
    meta: "Sat 14 Mar · 7pm · Euston, NW1",
    conns: ["F", "P", "M"],
    connText: "3 connections going",
    free: false,
    pts: "+100 pts",
    review: "The queue is worth it. Bring whoever you want to impress. Best Malaysian food in London."
  },
  {
    id: 4, cat: "art", emoji: "🎨", color: "#D1FAE5",
    img: "https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=600&q=80",
    title: "Tate Modern Late — Open Studios",
    meta: "Fri 13 Mar · 6pm · Bankside, SE1",
    conns: ["M"],
    connText: "Marcus is going",
    free: true,
    pts: "+75 pts",
    review: "Friday Lates are brilliant. Relaxed crowd, actual conversations, great bar. Go early."
  },
  {
    id: 5, cat: "sport", emoji: "🏃", color: "#DBEAFE",
    img: "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=600&q=80",
    title: "Hackney Marshes Parkrun",
    meta: "Sat 14 Mar · 9am · Hackney Marshes, E9",
    conns: [],
    connText: "",
    free: true,
    pts: "+50 pts",
    review: "Flat, fast, friendly. Best parkrun atmosphere in East London. Community feel from day one."
  },
  {
    id: 6, cat: "tech", emoji: "🚀", color: "#EDE9FE",
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    title: "Women in Product London",
    meta: "Wed 18 Mar · 6:30pm · Shoreditch Works, EC2",
    conns: ["F"],
    connText: "Fatima is speaking",
    free: false,
    pts: "+100 pts",
    review: "One of the best communities in London tech. Genuinely useful talks, not just networking."
  },
  {
    id: 7, cat: "wellness", emoji: "🧘", color: "#F0FDF4",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    title: "Sound Bath at Hackney Church",
    meta: "Sun 15 Mar · 3pm · Well St, Hackney, E9",
    conns: ["P"],
    connText: "Priya is going",
    free: false,
    pts: "+50 pts",
    review: "Transformative. The space is beautiful. You'll leave feeling completely reset."
  },
  {
    id: 8, cat: "food", emoji: "☕", color: "#FEF3C7",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    title: "Specialty Coffee Tour — Bermondsey",
    meta: "Sat 14 Mar · 10am · Bermondsey St, SE1",
    conns: ["F"],
    connText: "Fatima is interested",
    free: true,
    pts: "+50 pts",
    review: "Hit 5 of the best roasters in London in 2 hours. Great way to explore with someone new."
  },
  {
    id: 9, cat: "art", emoji: "📸", color: "#D1FAE5",
    img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80",
    title: "Photography Walk — Golden Hour",
    meta: "Sun 15 Mar · 5pm · South Bank, SE1",
    conns: ["M", "P"],
    connText: "Marcus + Priya going",
    free: true,
    pts: "+75 pts",
    review: "Meet photographers of all levels. Golden hour on the South Bank is unbeatable."
  },
  {
    id: 10, cat: "tech", emoji: "🌍", color: "#EDE9FE",
    img: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80",
    title: "Climate Tech London Mixer",
    meta: "Thu 19 Mar · 7pm · Impact Hub, Brixton, SW9",
    conns: [],
    connText: "",
    free: true,
    pts: "+75 pts",
    review: "Tight-knit community building real solutions. Best room in London if you care about this."
  }
];

const ATTENDEES = [
  {
    id: 1, name: "Fatima Malik", initials: "F",
    type: "🎯 The Focused",
    tags: ["AI", "Product", "Startups"],
    match: "87% match",
    huddleMatch: "🤝 She's open to mentoring — you want a mentor",
    met: false
  },
  {
    id: 2, name: "Marcus Thompson", initials: "M",
    type: "🔥 The Spark",
    tags: ["Engineering", "AI", "Music"],
    match: "74% match",
    huddleMatch: null,
    met: false
  },
  {
    id: 3, name: "Priya Sharma", initials: "P",
    type: "🌱 The Builder",
    tags: ["UX Design", "Art", "Wellness"],
    match: "81% match",
    huddleMatch: "🤝 She wants a dev collaborator — you code",
    met: false
  },
  {
    id: 4, name: "Aisha Okonkwo", initials: "A",
    type: "🧭 The Connector",
    tags: ["Marketing", "Fashion", "Food"],
    match: "63% match",
    huddleMatch: null,
    met: false
  },
  {
    id: 5, name: "Sofia Chen", initials: "S",
    type: "🌊 The Deep Dive",
    tags: ["Climate Tech", "Philosophy", "Hiking"],
    match: "69% match",
    huddleMatch: null,
    met: false
  },
  {
    id: 6, name: "Jade Williams", initials: "J",
    type: "🔥 The Spark",
    tags: ["Fintech", "Jazz", "Books"],
    match: "72% match",
    huddleMatch: null,
    met: false
  }
];

const CONNECTIONS = [
  {
    id: 1, name: "Fatima Malik", emoji: "👩🏾",
    role: "Senior PM at Google DeepMind",
    tags: ["AI", "Product", "Startups"],
    strength: "⭐⭐⭐",
    met: "Met today",
    event: "WIT Hackathon #5"
  },
  {
    id: 2, name: "Marcus Thompson", emoji: "👨🏿",
    role: "AI Engineer, building a startup",
    tags: ["Engineering", "AI", "Music"],
    strength: "⭐⭐",
    met: "Met today",
    event: "WIT Hackathon #5"
  },
  {
    id: 3, name: "Priya Sharma", emoji: "👩🏽",
    role: "UX Designer @ Monzo",
    tags: ["UX", "Art", "Wellness"],
    strength: "⭐⭐",
    met: "Met today",
    event: "WIT Hackathon #5"
  },
  {
    id: 4, name: "Layla Hassan", emoji: "👩🏻",
    role: "Founder @ EduTech startup",
    tags: ["EdTech", "Books", "Travel"],
    strength: "⭐⭐⭐⭐",
    met: "Met 3 weeks ago",
    event: "AI Founders Meetup"
  },
  {
    id: 5, name: "Zoe Clarke", emoji: "🧑🏼",
    role: "Data Scientist @ NHS",
    tags: ["Data", "Health", "Running"],
    strength: "⭐⭐⭐",
    met: "Met 2 months ago",
    event: "Parkrun"
  }
];

const SURPRISE_EVENTS = [
  {
    emoji: "🏺", title: "Pottery & Pinot Evening",
    meta: "Sat 14 Mar · 7pm · Dalston",
    reason: "You go to a lot of tech events. This pottery class in Dalston has a 4.9-star review. Two of your strongest connections came from non-tech evenings. Sometimes the best connection is the unexpected one."
  },
  {
    emoji: "📖", title: "BookTok Book Club Meetup",
    meta: "Sun 15 Mar · 2pm · Foyles, Charing Cross Rd",
    reason: "Your Goodreads shows you've rated 5 books 5 stars that are trending on BookTok right now. There are 12 attendees going who've rated the same books. You have more in common than you know."
  },
  {
    emoji: "🎭", title: "Improv Comedy Workshop",
    meta: "Thu 19 Mar · 7pm · Hackney Showroom",
    reason: "You said you sometimes don't know what to say when meeting people. Improv training literally fixes that. This class is full of people who felt exactly the same way when they signed up."
  },
  {
    emoji: "🧗", title: "Bouldering Social Night",
    meta: "Wed 18 Mar · 6:30pm · The Castle Climbing Centre",
    reason: "Activity-based meetups create stronger bonds than drinks events — you're doing something together instead of just talking. Marcus has been to this exact session and said it's where he met his best friend."
  }
];

// Debrief fallback data (shown if no Gemini API key)
const DEMO_DEBRIEF = [
  {
    name: "Fatima Malik",
    role: "Senior PM at Google DeepMind",
    emoji: "👩🏾",
    priority: "🌟 Top priority",
    reason: "You worked together for 6 hours today. Fatima has <strong>\"open to mentoring\"</strong> on her HuddleList — and you have <strong>\"find a mentor in PM\"</strong> on yours. You both listened to Atomic Habits this year. This is the follow-up you cannot miss.",
    message: "Hey Fatima! Really enjoyed building with you today — your approach to the problem space was genuinely impressive. I'd love to grab a coffee sometime and pick your brain about the PM world. No pressure at all — just thought I'd ask! 😊"
  },
  {
    name: "Marcus Thompson",
    role: "AI Engineer building a startup",
    emoji: "👨🏿",
    priority: "⚡ Strong match",
    reason: "You both tagged <strong>AI and Startups</strong> as top interests. Marcus is going to the AI Founders Meetup in Hoxton on Thursday — <strong>your calendar is free</strong>. This is a perfect low-pressure reason to suggest something together.",
    message: "Hey Marcus — great to meet you today! I saw there's an AI Founders Meetup this Thursday in Hoxton. Looks right up both our streets — would you want to go together? 🚀"
  },
  {
    name: "Priya Sharma",
    role: "UX Designer @ Monzo",
    emoji: "👩🏽",
    priority: "💡 Goal match",
    reason: "Priya has <strong>\"looking for a developer co-builder\"</strong> on her HuddleList. You have <strong>\"find collaborators for a side project\"</strong>. You've also saved the same 3 design accounts on Instagram. The overlap is too specific to be coincidence.",
    message: "Hey Priya! Loved your energy today. I noticed you're looking for a dev collaborator — I'd love to hear more about what you're building. Fancy a quick call this week? 💡"
  }
];