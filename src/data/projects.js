// Grouped by `date` on /work, newest first: the start month for WIP projects (`status`), the
// finish month for finished ones. Projects with a `video` or `image` get a large frame.
// `parts` (instead of links) is for a project made of several apps; see PartsDialog.
// `tagline` (optional) is the one-liner in the home page's Recent work showcase; without it, the
// showcase uses the first sentence of `description`.
export const CATEGORIES = ['All', 'Backend', 'AI & ML', 'Web', 'Games', 'Mobile', 'Hardware', 'Research'];

export const PROJECTS = [
  {
    id: 'fotoin',
    date: '2026-09',
    title: 'FOTOIN',
    video: '/projects/fotoin.mp4',
    period: 'Sep 2026 — Present',
    status: 'In progress',
    note: 'Venture Creation coursework',
    categories: ['Backend', 'AI & ML', 'Web'],
    description:
      'Product photos for Indonesian small sellers, straight from their phone. Send a plain snapshot and get back studio-style shots sized exactly for Shopee, Tokopedia, TikTok Shop and Instagram, with a human reviewer checking every photo before it goes out. It\'s a pilot on an Express API, and the whole order flow works end to end, from upload and payment to the review queue and delivery. I built the image side of the backend to run locally with no paid AI: a Python service (FastAPI) cuts the product out and corrects its colour, I plugged it into the Express server as an image provider with a timeout and one retry, and the server places the product on a lit studio backdrop with a soft contact shadow. The product\'s own pixels are never regenerated, so labels stay readable. The top pack adds a duo shot, a second blurred copy behind the product for depth of field, laid out differently every time. I also redesigned the web app (home page, order flow, a how-it-works page). Payment is still a stand-in, and WhatsApp delivery waits until after the pilot.',
    tags: ['Node.js', 'Express', 'Python', 'FastAPI', 'React'],
    links: [{ label: 'GitHub', url: 'https://github.com/gretil3/fotoin' }],
  },
  {
    id: 'legato',
    date: '2026-10',
    title: 'Legato',
    tagline: 'A music and audiobook player for the files already on my phone.',
    video: '/projects/legato.mp4',
    period: 'Oct 2026',
    categories: ['Mobile'],
    description:
      'A music and audiobook player for Android, for the files already on my phone. It has a full library (songs, albums, artists, playlists), a play queue, ReplayGain, and tag editing that writes into the files themselves, one at a time or in bulk. Audiobooks pick up where you left off, with chapters, a speed menu and a sleep timer. A built-in converter turns a YouTube video or playlist into tagged audio with its cover, and a playlist can become one audiobook with its chapters in order. I built it for myself and sideload it.',
    tags: ['Kotlin', 'Jetpack Compose', 'Media3', 'Room'],
    links: [{ label: 'GitHub', url: 'https://github.com/phuuun/Legato' }],
  },
  {
    id: 'stravibe',
    date: '2026-10',
    title: 'Stravibe',
    tagline: 'Strava for vibecoding: every Claude Code session becomes an activity.',
    video: '/projects/stravibe.mp4',
    period: 'Oct 2026',
    categories: ['Web'],
    description:
      'Strava for vibecoding. Two Claude Code plugins that record every session as an activity: moving time, commits, lines changed, a "heart rate" zone from tokens per minute, cadence, and a rage meter for how often you correct Claude. The hero stat is pace in minutes per commit. One plugin prints a text card with /stravibe:activity, and the other opens a live pane beside the chat with animated charts, a mascot that runs at your pace, and your usage limit drawn as a road you run along, either a 5-hour track or a weekly marathon.',
    tags: ['TypeScript', 'JavaScript', 'Claude Code Plugins'],
    links: [{ label: 'GitHub', url: 'https://github.com/MakiKainan/Stravibe' }],
  },
  {
    id: 'salahbro',
    date: '2026-10',
    title: 'Salahbro',
    period: 'Oct 2026 — Present',
    status: 'In progress',
    categories: ['Games', 'Web'],
    description:
      'Balatro, the poker roguelike, rebuilt in one HTML file with a Windows 7 Solitaire look. Play poker hands to beat each blind\'s score across 8 antes, level hands up with planet cards, and spend your winnings in a shop of 77 jokers, tarot cards and card enhancements. There is no build step and no backend. Boss blinds, editions, seals, booster packs and saving aren\'t in yet, and it\'s a personal project, so there\'s no public build.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    links: [],
  },
  {
    id: 'bullshiton',
    date: '2026-10',
    title: 'Inconvenient Controls',
    tagline: 'Three everyday controls, made deliberately worse.',
    video: '/projects/inconvenient.mp4',
    period: 'Oct 2026',
    note: 'Bullshiton submission',
    categories: ['Web', 'Games'],
    description:
      'Made with a friend for Bullshiton, a hackathon run backwards: instead of solving a problem, you take something that already works and make it as complicated and painful as you can. We picked three everyday controls. To join a wifi network you play Flappy Bird and die with each number of its IP as your score, in order, then type the password one letter per mate-in-one chess puzzle, and one wrong move wipes it. Brightness only goes up as fast as you type. The volume bar only rises while you hold space and scream into the mic.',
    tags: ['JavaScript', 'Canvas', 'Web Audio API'],
    links: [],
    // Three separate apps, so the frame opens a window listing each one's demo and code.
    parts: [
      {
        name: 'Wifi',
        blurb: 'Flappy Bird for the IP, chess puzzles for the password.',
        demo: 'https://inconvenient-wifi.vercel.app',
        github: 'https://github.com/phuuun/Inconvenient-Wifi',
      },
      {
        name: 'Brightness',
        blurb: 'Only goes up as fast as you type.',
        demo: 'https://inconvenient-brightness.vercel.app',
        github: 'https://github.com/phuuun/Inconvenient-Brightness',
      },
      {
        name: 'Volume bar',
        blurb: 'Hold space and scream to turn it up.',
        demo: 'https://inconvenient-volume-bar.vercel.app',
        github: 'https://github.com/phuuun/Inconvenient-Volume-Bar',
      },
    ],
  },
  {
    id: 'owi',
    date: '2026-09',
    title: 'OWI',
    period: 'Sep 2026 — Present',
    status: 'In progress',
    video: '/projects/owi.mp4',
    categories: ['Backend', 'AI & ML', 'Web'],
    description:
      'Will read the comment section under a social media post and report which way it leans, and whether that lean grew on its own or was pushed by buzzers. It looks for coordination, not a lopsided score. It\'s early days: the interface is built and the live demo answers from five sample cases, and we\'ve scraped our first few thousand comments. No model has been trained yet.',
    tags: ['TypeScript', 'React', 'Express', 'Data Scraping'],
    links: [
      { label: 'Live demo', url: 'https://owi-tau.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/phuuun/owi' },
    ],
  },
  {
    id: 'beenoise',
    date: '2026-10',
    title: 'BeeNoise',
    tagline: 'Denoised audio and speaker-labelled subtitles from any noisy recording.',
    period: 'Sep — Oct 2026',
    video: '/projects/beenoise.mp4',
    note: 'Speech Recognition coursework',
    categories: ['AI & ML'],
    description:
      'Give it a noisy vlog, lecture or group conversation and it returns denoised audio plus timestamped subtitles with a speaker name on every line — enrolled people by name, everyone else as Speaker 1, Speaker 2. It runs locally for now, and a public demo is planned.',
    tags: ['Python', 'Whisper', 'pyannote', 'DeepFilterNet'],
    links: [{ label: 'GitHub', url: 'https://github.com/gretil3/BeeNoise' }],
  },
  {
    id: 'superhoop',
    date: '2026-09',
    title: 'SuperHoop',
    period: 'Sep 2026 — Present',
    status: 'In progress',
    image: '/projects/superhoop.webp',
    categories: ['Hardware'],
    description:
      'The Timezone basketball arcade machine, rebuilt small. A projector throws the scoreboard, timer and backboard onto the wall around a mini hoop, and an Arduino with an ultrasonic sensor will count the baskets. The projected game works, with a key press standing in for the sensor, but the Arduino isn\'t hooked up yet.',
    tags: ['React', 'Arduino', 'Web Serial API', 'Embedded Systems'],
    links: [{ label: 'GitHub', url: 'https://github.com/MakiKainan/superhoop' }],
  },
  {
    id: 'tsundoku',
    date: '2026-09',
    title: 'Tsundoku',
    tagline: 'A personal library for the books you own, have read, and still mean to.',
    video: '/projects/tsundoku.mp4',
    period: 'Sep 2026',
    categories: ['Mobile'],
    description:
      'A personal library for the books you own, the ones you have read, and the pile you still mean to get to. Scan a barcode to add a book, then log finish dates, ratings, reviews and rereads — with import from Goodreads and StoryGraph.',
    tags: ['Kotlin Multiplatform', 'Compose Multiplatform', 'Android', 'Open Library API'],
    links: [
      { label: 'Download', url: 'https://github.com/phuuun/Tsundoku/releases' },
      { label: 'GitHub', url: 'https://github.com/phuuun/Tsundoku' },
    ],
  },
  {
    id: 'before',
    date: '2026-09',
    title: 'Before',
    period: 'Sep 2026 — Present',
    status: 'In progress',
    categories: ['Backend', 'Mobile'],
    description:
      'A photo app for before-and-after pairs. Snap the BEFORE and it waits as a draft with a running timer and an optional reminder, then snap the AFTER and the pair posts to a full-screen feed where you drag to wipe from one photo to the other. It\'s a private app for our team of four, with Google sign-in, likes and comments. I moved it from a local prototype onto Firebase and own its backend: the Firestore data model, the security rules that decide who can read and write what, and seven Cloud Functions in Node.js for friend requests, notifications, streaks, account deletion and clean-up. Every function is safe to retry, so a repeated event never notifies or counts twice, and a spend lock shuts the app with deny-all rules if the monthly bill reaches its budget. Over 200 tests cover the rules and functions. On the app side I built GIF capture and the share export, which renders the reveal as a 9:16 video for Instagram or WhatsApp, frame by frame through the phone\'s video encoder.',
    tags: ['Firebase', 'Cloud Functions', 'Node.js', 'Firestore Rules', 'Kotlin'],
    links: [],
  },
  {
    id: 'notredstone2d',
    date: '2026-06',
    title: 'NotRedstone2D',
    period: 'Jun 2026 — Present',
    status: 'In progress',
    image: '/projects/notredstone2d.png',
    categories: ['Games'],
    description:
      'Minecraft redstone on a flat 2D grid. Place levers, wire, lamps and repeaters, drag to draw wire, and flip a lever to watch the signal travel. Like the real thing, the signal starts at 15 and loses 1 per tile of wire, and repeaters boost it back to full in one direction. There are no torches yet, so you can\'t build logic gates like NOT and AND.',
    tags: ['Godot', 'GDScript', 'Simulation'],
    links: [{ label: 'GitHub', url: 'https://github.com/phuuun/NotRedstone2D' }],
  },
  {
    id: 'glitchmare',
    date: '2026-12',
    title: 'Glitchmare',
    tagline: 'A horror platformer with ghosts from Indonesian folklore.',
    video: '/projects/glitchmare.mp4',
    period: 'Aug — Dec 2026',
    categories: ['Games'],
    description:
      'A 2D pixel-art horror platformer with ghosts from Indonesian folklore. Each of its two levels hides nine puzzle pieces, and you need all of them to cast the spell on the ghost at the end: a kuntilanak in the forest, a pocong in the ruined castle. I made the first version in Unity, then moved the whole game to Godot and added lantern checkpoints, new lighting, sounds and animations. It plays with a keyboard, a controller or touch, in the browser or as a download. Automated tests play both levels from start to finish. Two friends did the original art and level design.',
    tags: ['Godot', 'GDScript', 'Unity', 'C#', 'Pixel Art'],
    links: [
      { label: 'Live demo', url: 'https://phuuun.itch.io/glitchmare' },
      { label: 'GitHub', url: 'https://github.com/phuuun/Glitchmare' },
    ],
  },
  {
    id: 'kratt',
    date: '2026-08',
    title: 'Kratt',
    video: '/projects/kratt.mp4',
    period: 'Jul — Aug 2026',
    note: 'UNESCO Youth Hackathon 2026',
    categories: ['AI & ML', 'Web'],
    description:
      'A media-literacy tool. Paste a YouTube link and Kratt estimates how much of the comment section is bot activity, split into ads & spam, copy-paste, low-effort filler and genuine. It shows the flagged comments as evidence, and it asks for your guess first so you learn to spot bots yourself. My part was the data: I scraped the YouTube comments the BERT model was trained on, and helped on the backend.',
    tags: ['Data Scraping', 'YouTube Data API', 'BERT', 'FastAPI'],
    links: [
      { label: 'Live demo', url: 'https://kratt-5433f.web.app' },
      { label: 'GitHub', url: 'https://github.com/gretil3/kratt' },
    ],
  },
  {
    id: 'bone-fracture',
    date: '2026-07',
    title: 'Bone Fracture Detection',
    video: '/projects/bone-fracture.mp4',
    period: 'Feb — Jul 2026',
    categories: ['AI & ML'],
    description:
      'Flags fractures in X-rays without deep learning. I built the backend: a classical computer vision pipeline (contrast boost, denoising, Sobel and Canny edges, Hough lines, watershed segmentation) that turns each X-ray into 42 hand-picked features. I then compared SVM, Random Forest and Gradient Boosting on those features, and Random Forest won. In the app you can step through every stage to see what the model saw, and set the fracture threshold yourself.',
    tags: ['Computer Vision', 'OpenCV', 'scikit-learn', 'Streamlit'],
    links: [
      { label: 'Live demo', url: 'https://bone-fracture-detection4.streamlit.app' },
      { label: 'GitHub', url: 'https://github.com/geraldadli/bone_fracture' },
    ],
  },
  {
    id: 'beenet',
    date: '2026-07',
    title: 'BeeNET',
    video: '/projects/beenet.mp4',
    period: 'Feb — Jul 2026',
    categories: ['Web'],
    description:
      'A campus sports hub for Binus students. Start or join pick-up matches, book courts across the Binus campuses, and swap tips on an upvoted forum, with separate student, moderator and admin roles. The live site is a front-end demo. It started on a PocketBase backend, but now each visitor gets their own sandbox saved in the browser, seeded with demo data.',
    tags: ['TypeScript', 'React', 'Tailwind CSS'],
    links: [
      { label: 'Live demo', url: 'https://bee-net.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/MakiKainan/BeeNET' },
    ],
  },
  {
    id: 'saysomething',
    date: '2026-06',
    title: 'SaySomething',
    video: '/projects/saysomething.mp4',
    period: 'Feb — Jun 2026',
    categories: ['AI & ML', 'Web'],
    description:
      'A toxic comment classifier. Type a comment and four models I trained on Jigsaw score it across six labels, side by side: TF-IDF, an LSTM, DistilBERT and a fine-tuned RoBERTa. You see where each one breaks, like TF-IDF missing negation or the LSTM never flagging threats. All four run in your browser, with no backend. One ~240 MB download caches the models, and your text never leaves the page.',
    tags: ['NLP', 'RoBERTa', 'ONNX Runtime Web', 'TypeScript'],
    links: [
      { label: 'Live demo', url: 'https://say-something-tan.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/MakiKainan/SaySomething' },
    ],
  },
  {
    id: 'c-vs-python',
    date: '2026-06',
    title: 'C vs Python Study',
    video: '/projects/c-vs-python.mp4',
    period: 'Feb — Jun 2026',
    note: 'Research Methodology coursework',
    categories: ['Research'],
    description:
      'A controlled experiment run by my research group. 20 student volunteers solved the same nine problems in both C and Python, and we measured how long each solution took to write and how fast it ran. In Python, writing took 1.6× less time and 56% fewer lines. C ran a large matrix transpose 31× faster. Python won the sorting benchmark, but only because most volunteers hand-wrote bubble sort in C and used the built-in sort in Python.',
    tags: ['C', 'Python', 'Jupyter', 'Statistics'],
    links: [
      { label: 'Paper', url: '/projects/c-vs-python-paper.pdf' },
      { label: 'GitHub', url: 'https://github.com/phuuun/C-vs-Python-Study' },
    ],
  },
  {
    id: 'skibidifinder',
    date: '2025-06',
    title: 'SkibidiFinder',
    video: '/projects/skibidifinder.mp4',
    period: 'Feb — Jun 2025',
    note: 'HCI coursework',
    categories: ['Web'],
    description:
      'A clickable prototype of a restroom-finder app, and where I learned HTML and CSS. It walks through the whole flow: a list of nearby toilets with ratings, busy hours and reviews, a review form, and points you trade for vouchers. It is a UI/UX mock, not a working service. The toilets are hard-coded, the map is a static image, and there is no backend.',
    tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
    links: [
      { label: 'Live demo', url: 'https://skibidifinder.vercel.app' },
      { label: 'GitHub', url: 'https://github.com/phuuun/skibidifinder' },
    ],
  },
];
