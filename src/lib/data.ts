// src/lib/data.ts - Shared mock data for the entire app

export const heroSlides = [
  {
    id: "1",
    image: "https://picsum.photos/seed/campusx1/1920/1080",
    lines: ["HATCH IDEAS THAT", "CHANGE THE WORLD"],
    feature: { icon: "psychology", title: "Masterclasses", sub: "Led by industry pioneers" },
    review: {
      name: "Thomas S. – 2024 Attendee",
      text: '"Excellent quality and incredible networking. 100% worth attending. The insights gained shifted my entire approach to product design."',
    },
  },
  {
    id: "8",
    image: "https://picsum.photos/seed/campusx2/1920/1080",
    lines: ["CRAFT VISIONS THAT", "DEFINE THE FUTURE"],
    feature: { icon: "visibility", title: "Future Casting", sub: "Led by industry visionaries" },
    review: {
      name: "Sarah M. – Strategy Lead",
      text: '"A transformative look into visionary strategy and future-proofing design. Every session felt carefully curated."',
    },
  },
  {
    id: "3",
    image: "https://picsum.photos/seed/campusx3/1920/1080",
    lines: ["DESIGN SPACES THAT", "INSPIRE HUMANITY"],
    feature: { icon: "architecture", title: "Digital Minimalism", sub: "Led by renowned architects" },
    review: {
      name: "David K. – UX Architect",
      text: '"An incredible exploration of architectural harmony in digital environments. I left with entirely new frameworks."',
    },
  },
];

export const upcomingAteliers = [
  {
    id: "1",
    image: "https://picsum.photos/seed/campusx4/1920/1080",
    category: "Tech & Future",
    title: "The AI Ethics Summit",
    description: "Navigating the moral landscape of artificial intelligence.",
  },
  {
    id: "2",
    image: "https://picsum.photos/seed/campusx5/1920/1080",
    category: "Music Sessions",
    title: "Underground Sound",
    description: "Electronic Waves immersive audio-visual performance.",
  },
  {
    id: "3",
    image: "https://picsum.photos/seed/campusx6/1920/1080",
    category: "Culture & Arts",
    title: "Avant-Garde Symposium",
    description: "Intersection of brutalist architecture and digital interfaces.",
  },
  {
    id: "4",
    image: "https://picsum.photos/seed/campusx6/1920/1080",
    category: "Masterclass",
    title: "Digital Brutalism",
    description: "Led by Dr. Elena Rostova.",
  },
];

export const featuredMasterclasses = [
  {
    id: "5",
    image: "https://picsum.photos/seed/campusx6/1920/1080",
    category: "Masterclass",
    title: "Digital Brutalism",
    description: "Led by Dr. Elena Rostova.",
  },
  {
    id: "6",
    image: "https://picsum.photos/seed/campusx7/1920/1080",
    category: "Leadership",
    title: "Design Leadership",
    description: "Led by Marcus Chen.",
  },
  {
    id: "7",
    image: "https://picsum.photos/seed/campusx8/1920/1080",
    category: "Literature",
    title: "Modernism in Literature",
    description: "Guest lecture by Dr. Aris Thorne.",
  },
  {
    id: "8",
    image: "https://picsum.photos/seed/campusx1/1920/1080",
    category: "Design",
    title: "The Future of UX",
    description: "Deep dive with Ana Sofía.",
  },
];

export const myTickets = [
  {
    id: "t1",
    event: "Neon Nights Festival",
    date: "Oct 24, 2024",
    time: "8:00 PM",
    location: "Main Quad, Campus Center",
    tier: "General Admission",
    ticketCode: "CMPX-2024-0918",
    status: "upcoming",
    image: "https://picsum.photos/seed/campusx9/1920/1080",
  },
  {
    id: "t2",
    event: "The Architecture of Tomorrow",
    date: "Nov 5, 2024",
    time: "7:00 PM",
    location: "Main Auditorium, West Wing",
    tier: "VIP Access",
    ticketCode: "CMPX-2024-1105",
    status: "upcoming",
    image: "https://picsum.photos/seed/campusx10/1920/1080",
  },
  {
    id: "t3",
    event: "Digital Brutalism Masterclass",
    date: "Sep 10, 2024",
    time: "6:00 PM",
    location: "Room 204, Arts Building",
    tier: "General Admission",
    ticketCode: "CMPX-2024-0910",
    status: "past",
    image: "https://picsum.photos/seed/campusx11/1920/1080",
  },
];

export const bookmarkedEvents = [
  ...upcomingAteliers.slice(0, 3),
  ...featuredMasterclasses.slice(0, 2),
];

export const analyticsData = {
  kpis: [
    { label: "Total Ticket Sales", value: "12,450", change: "+14.5% from last month", icon: "confirmation_number" },
    { label: "Engagement Rate", value: "68.2%", change: "+5.2% from last month", icon: "favorite" },
    { label: "Gross Revenue", value: "$845k", change: "+22.1% from last month", icon: "payments" },
  ],
  demographics: [
    { label: "Professionals (25-34)", pct: "42%", bg: "bg-secondary/20", text: "text-secondary", age: "25" },
    { label: "Students (18-24)", pct: "35%", bg: "bg-primary/20", text: "text-primary", age: "18" },
    { label: "Executives (35-45)", pct: "15%", bg: "bg-tertiary/20", text: "text-tertiary", age: "35" },
    { label: "Other", pct: "8%", bg: "bg-surface-variant", text: "text-on-surface-variant", age: "45+" },
  ],
  chart: [25, 50, 33, 75, 67, 100, 80],
};

export const richEventDetailsMap: Record<string, {
  title: string;
  date: string;
  location: string;
  ticketsSold: number;
  image: string;
  category: string;
  organizer: { name: string; role: string; image: string };
  description: string;
  schedule: Array<{ time: string; title: string; desc: string }>;
  speakers: Array<{ img: string; name: string; role: string }>;
  gallery: Array<string>;
  reviews: Array<{ initials: string; name: string; role: string; rating: number; color: string; stars: string; review: string }>;
  lineup: Array<{ name: string; img: string }>;
}> = {
  "1": {
    title: "The AI Ethics Summit",
    date: "Nov 12 • 2:00 PM",
    location: "West Wing, Auditorium A",
    ticketsSold: 85,
    image: "https://picsum.photos/seed/campusx4/1920/1080",
    category: "Tech & Future",
    organizer: { name: "Tech & Society Club", role: "Event Producers", image: "https://picsum.photos/seed/campusx12/1920/1080" },
    description: "Explore the profound ethical questions surrounding artificial general intelligence, algorithmic bias, and human-machine cooperation. Connect with leading researchers, ethicists, and tech architects.",
    schedule: [
      { time: "2:00 PM", title: "Keynote: The AI Alignment Paradigm", desc: "A visionary lecture on steering foundational models toward safe human values." },
      { time: "3:30 PM", title: "Panel: Algorithmic Justice", desc: "Tackling real-world biases in computer vision and legal deployment models." },
      { time: "5:00 PM", title: "Q&A and Networking Session", desc: "Connect with university research fellows and corporate tech representatives." }
    ],
    speakers: [
      { img: "https://picsum.photos/seed/campusx13/1920/1080", name: "Dr. Alan Mercer", role: "AI Alignment Fellow" }
    ],
    gallery: [
      "https://picsum.photos/seed/campusx14/1920/1080",
      "https://picsum.photos/seed/campusx15/1920/1080"
    ],
    reviews: [
      { initials: "MB", name: "Michael B.", role: "Cognitive Science Senior", rating: 5, color: "bg-primary-container/20 text-primary-container", stars: "text-primary-container", review: "Crucial discussions that every future software engineer should participate in. Incredible panel." }
    ],
    lineup: [
      { name: "Dr. Alan Mercer", img: "https://picsum.photos/seed/campusx13/1920/1080" }
    ]
  },
  "2": {
    title: "Underground Sound",
    date: "Oct 24 • 8:00 PM",
    location: "Main Quad, Campus Center",
    ticketsSold: 70,
    image: "https://picsum.photos/seed/campusx5/1920/1080",
    category: "Music Sessions",
    organizer: { name: "Student Council", role: "Event Producers", image: "https://picsum.photos/seed/campusx12/1920/1080" },
    description: "Step into a multi-sensory environment where cutting-edge technology meets underground music culture. Neon Nights Festival transforms the Main Quad into an immersive landscape of interactive light installations, holographic displays, and performances by top electronic artists.",
    schedule: [
      { time: "8:00 PM", title: "Doors Open & Warm-up", desc: "Settle in, grab a drink, and enjoy the immersive light installations as the crowd gathers." },
      { time: "9:30 PM", title: "Main Act: DJ Zenith", desc: "An electrifying 2-hour set featuring synchronized holographic visuals and laser arrays." },
      { time: "11:30 PM", title: "Midnight Surprise Set", desc: "Special guest appearance accompanied by a massive tech showcase and drone light show." }
    ],
    speakers: [
      { img: "https://picsum.photos/seed/campusx16/1920/1080", name: "DJ Zenith", role: "Headlining DJ" },
      { img: "https://picsum.photos/seed/campusx13/1920/1080", name: "Prof. K", role: "Visual Tech Director" }
    ],
    gallery: [
      "https://picsum.photos/seed/campusx14/1920/1080",
      "https://picsum.photos/seed/campusx15/1920/1080",
      "https://picsum.photos/seed/campusx17/1920/1080"
    ],
    reviews: [
      { initials: "AM", name: "Alex M.", role: "CS Major, Senior", rating: 5, color: "bg-primary-container/20 text-primary-container", stars: "text-primary-container", review: "Best event of the year! The visuals were absolutely mind-blowing and the music kept us dancing all night. Can't wait for the next one." },
      { initials: "SJ", name: "Sarah J.", role: "Design Student", rating: 4, color: "bg-secondary-container/20 text-secondary-container", stars: "text-secondary-container", review: "Great atmosphere and crowd. The holographic displays were super innovative. Drink lines were a bit long, but overall an amazing experience." }
    ],
    lineup: [
      { name: "Zenith", img: "https://picsum.photos/seed/campusx16/1920/1080" },
      { name: "Prof. K", img: "https://picsum.photos/seed/campusx13/1920/1080" }
    ]
  },
  "3": {
    title: "Avant-Garde Symposium",
    date: "Dec 5 • 4:00 PM",
    location: "Gallery Hall, Fine Arts Wing",
    ticketsSold: 50,
    image: "https://picsum.photos/seed/campusx6/1920/1080",
    category: "Culture & Arts",
    organizer: { name: "Art Guild", role: "Creative Directors", image: "https://picsum.photos/seed/campusx12/1920/1080" },
    description: "Delve into the brutalist architecture style's revival in digital and physical interface designs. A curation of modern posters, typographic art, and live physical installations.",
    schedule: [
      { time: "4:00 PM", title: "Welcome & Gallery Tour", desc: "A guided walkthrough of our featured physical sculpture and print installations." },
      { time: "5:00 PM", title: "Structural Aesthetics Presentation", desc: "Exploration of visual balance, hierarchy, and industrial texture layouts." }
    ],
    speakers: [
      { img: "https://picsum.photos/seed/campusx13/1920/1080", name: "Marcus Vance", role: "Brutalist Designer" }
    ],
    gallery: [
      "https://picsum.photos/seed/campusx17/1920/1080"
    ],
    reviews: [
      { initials: "CW", name: "Clara W.", role: "Architecture Junior", rating: 5, color: "bg-secondary-container/20 text-secondary-container", stars: "text-secondary-container", review: "Highly cohesive and editorial event. Loved the print showcase!" }
    ],
    lineup: [
      { name: "Marcus Vance", img: "https://picsum.photos/seed/campusx13/1920/1080" }
    ]
  },
  "4": {
    title: "Digital Brutalism",
    date: "Sep 10 • 6:00 PM",
    location: "Room 204, Arts Building",
    ticketsSold: 95,
    image: "https://picsum.photos/seed/campusx6/1920/1080",
    category: "Masterclass",
    organizer: { name: "Design Lab", role: "Education Guild", image: "https://picsum.photos/seed/campusx12/1920/1080" },
    description: "A comprehensive design workshop on minimal structure, raw components, and brutalist layout paradigms in modern web engineering.",
    schedule: [
      { time: "6:00 PM", title: "Intro to Brutalist Typography", desc: "Deconstructing font scaling and vertical alignment patterns." },
      { time: "7:00 PM", title: "Live Layout Audits", desc: "Constructing pixel-perfect grids and removing unnecessary margins." }
    ],
    speakers: [
      { img: "https://picsum.photos/seed/campusx13/1920/1080", name: "Dr. Elena Rostova", role: "Interface Architect" }
    ],
    gallery: [
      "https://picsum.photos/seed/campusx14/1920/1080"
    ],
    reviews: [
      { initials: "JL", name: "James L.", role: "UX Designer", rating: 5, color: "bg-primary-container/20 text-primary-container", stars: "text-primary-container", review: "Outstanding layout deconstruction! Very practical guidelines for minimalist design." }
    ],
    lineup: [
      { name: "Elena Rostova", img: "https://picsum.photos/seed/campusx13/1920/1080" }
    ]
  },
  "5": {
    title: "Digital Brutalism",
    date: "Sep 10 • 6:00 PM",
    location: "Room 204, Arts Building",
    ticketsSold: 95,
    image: "https://picsum.photos/seed/campusx6/1920/1080",
    category: "Masterclass",
    organizer: { name: "Design Lab", role: "Education Guild", image: "https://picsum.photos/seed/campusx12/1920/1080" },
    description: "A comprehensive design workshop on minimal structure, raw components, and brutalist layout paradigms in modern web engineering.",
    schedule: [
      { time: "6:00 PM", title: "Intro to Brutalist Typography", desc: "Deconstructing font scaling and vertical alignment patterns." },
      { time: "7:00 PM", title: "Live Layout Audits", desc: "Constructing pixel-perfect grids and removing unnecessary margins." }
    ],
    speakers: [
      { img: "https://picsum.photos/seed/campusx13/1920/1080", name: "Dr. Elena Rostova", role: "Interface Architect" }
    ],
    gallery: [
      "https://picsum.photos/seed/campusx14/1920/1080"
    ],
    reviews: [
      { initials: "JL", name: "James L.", role: "UX Designer", rating: 5, color: "bg-primary-container/20 text-primary-container", stars: "text-primary-container", review: "Outstanding layout deconstruction! Very practical guidelines for minimalist design." }
    ],
    lineup: [
      { name: "Elena Rostova", img: "https://picsum.photos/seed/campusx13/1920/1080" }
    ]
  },
  "6": {
    title: "Design Leadership",
    date: "Oct 15 • 3:00 PM",
    location: "Leadership Auditorium",
    ticketsSold: 60,
    image: "https://picsum.photos/seed/campusx7/1920/1080",
    category: "Leadership",
    organizer: { name: "Entrepreneurship Club", role: "Business Lead", image: "https://picsum.photos/seed/campusx12/1920/1080" },
    description: "How to lead, scale, and inspire high-performing design organizations. Learn actionable strategies for cross-functional product alignments.",
    schedule: [
      { time: "3:00 PM", title: "Scaling Design Culture", desc: "Setting clear values and mentoring design teams." },
      { time: "4:30 PM", title: "Cross-functional Product Strategy", desc: "Aligning design objectives with core business growth." }
    ],
    speakers: [
      { img: "https://picsum.photos/seed/campusx16/1920/1080", name: "Marcus Chen", role: "VP of Product Design" }
    ],
    gallery: [
      "https://picsum.photos/seed/campusx14/1920/1080"
    ],
    reviews: [
      { initials: "TK", name: "Tim K.", role: "Design Manager", rating: 5, color: "bg-primary-container/20 text-primary-container", stars: "text-primary-container", review: "Invaluable advice on team scaling. Highly recommend this for leaders." }
    ],
    lineup: [
      { name: "Marcus Chen", img: "https://picsum.photos/seed/campusx16/1920/1080" }
    ]
  },
  "7": {
    title: "Modernism in Literature",
    date: "Oct 29 • 5:00 PM",
    location: "Humanities Hall Room 101",
    ticketsSold: 40,
    image: "https://picsum.photos/seed/campusx8/1920/1080",
    category: "Literature",
    organizer: { name: "English Department", role: "Faculty Hosts", image: "https://picsum.photos/seed/campusx12/1920/1080" },
    description: "An editorial lecture diving deep into modern literary figures, structural stream-of-consciousness writing, and post-war stylistic departures.",
    schedule: [
      { time: "5:00 PM", title: "Introduction to Modernism", desc: "A chronological overview of early 20th-century movements." },
      { time: "6:00 PM", title: "Deep Dive on Woolf & Joyce", desc: "Analyzing narrative structures and structural innovations." }
    ],
    speakers: [
      { img: "https://picsum.photos/seed/campusx13/1920/1080", name: "Dr. Aris Thorne", role: "Professor of Literature" }
    ],
    gallery: [
      "https://picsum.photos/seed/campusx14/1920/1080"
    ],
    reviews: [
      { initials: "LF", name: "Laura F.", role: "English Major", rating: 4, color: "bg-secondary-container/20 text-secondary-container", stars: "text-secondary-container", review: "Fascinating analysis. Stream of consciousness deconstruction was fantastic." }
    ],
    lineup: [
      { name: "Dr. Aris Thorne", img: "https://picsum.photos/seed/campusx13/1920/1080" }
    ]
  },
  "8": {
    title: "The Future of UX",
    date: "Nov 18 • 6:30 PM",
    location: "Innovation Sandbox Lab",
    ticketsSold: 80,
    image: "https://picsum.photos/seed/campusx1/1920/1080",
    category: "Design",
    organizer: { name: "UX Society", role: "Design Leads", image: "https://picsum.photos/seed/campusx12/1920/1080" },
    description: "Unpack future user experience dynamics including augmented spatial UI design, voice control interfaces, and adaptive responsive components.",
    schedule: [
      { time: "6:30 PM", title: "Visualizing Spatial Interfaces", desc: "Design principles for high-immersion visual applications." },
      { time: "7:30 PM", title: "Real-Time Prototype Reviews", desc: "Constructing multi-modal reactive models in Framer." }
    ],
    speakers: [
      { img: "https://picsum.photos/seed/campusx16/1920/1080", name: "Ana Sofía", role: "Spatial Interaction Designer" }
    ],
    gallery: [
      "https://picsum.photos/seed/campusx15/1920/1080"
    ],
    reviews: [
      { initials: "CL", name: "Clara L.", role: "UX Designer", rating: 5, color: "bg-primary-container/20 text-primary-container", stars: "text-primary-container", review: "Incredibly futuristic insights! Ana Sofía is an outstanding presenter." }
    ],
    lineup: [
      { name: "Ana Sofía", img: "https://picsum.photos/seed/campusx16/1920/1080" }
    ]
  },
  "neon-nights": {
    title: "Neon Nights Festival",
    date: "Oct 24 • 8:00 PM",
    location: "Main Quad, Campus Center",
    ticketsSold: 70,
    image: "https://picsum.photos/seed/campusx9/1920/1080",
    category: "Music Sessions",
    organizer: { name: "Student Council", role: "Event Producers", image: "https://picsum.photos/seed/campusx12/1920/1080" },
    description: "Step into a multi-sensory environment where cutting-edge technology meets underground music culture. Neon Nights Festival transforms the Main Quad into an immersive landscape of interactive light installations, holographic displays, and performances by top electronic artists. Join thousands of students for the most anticipated social event of the semester.",
    schedule: [
      { time: "8:00 PM", title: "Doors Open & Warm-up", desc: "Settle in, grab a drink, and enjoy the immersive light installations as the crowd gathers." },
      { time: "9:30 PM", title: "Main Act: DJ Zenith", desc: "An electrifying 2-hour set featuring synchronized holographic visuals and laser arrays." },
      { time: "11:30 PM", title: "Midnight Surprise Set", desc: "Special guest appearance accompanied by a massive tech showcase and drone light show." }
    ],
    speakers: [
      { img: "https://picsum.photos/seed/campusx16/1920/1080", name: "DJ Zenith", role: "Headlining DJ" },
      { img: "https://picsum.photos/seed/campusx13/1920/1080", name: "Prof. K", role: "Visual Tech Director" }
    ],
    gallery: [
      "https://picsum.photos/seed/campusx14/1920/1080",
      "https://picsum.photos/seed/campusx15/1920/1080",
      "https://picsum.photos/seed/campusx17/1920/1080"
    ],
    reviews: [
      { initials: "AM", name: "Alex M.", role: "CS Major, Senior", rating: 5, color: "bg-primary-container/20 text-primary-container", stars: "text-primary-container", review: "Best event of the year! The visuals were absolutely mind-blowing and the music kept us dancing all night. Can't wait for the next one." },
      { initials: "SJ", name: "Sarah J.", role: "Design Student", rating: 4, color: "bg-secondary-container/20 text-secondary-container", stars: "text-secondary-container", review: "Great atmosphere and crowd. The holographic displays were super innovative. Drink lines were a bit long, but overall an amazing experience." }
    ],
    lineup: [
      { name: "Zenith", img: "https://picsum.photos/seed/campusx16/1920/1080" },
      { name: "Prof. K", img: "https://picsum.photos/seed/campusx13/1920/1080" }
    ]
  }
};

