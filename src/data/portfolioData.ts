export interface EngineeringStory {
  id: string;
  headline: string;
  subtitle: string;
  featured?: boolean;
  muted?: boolean;
  challenge: string;
  approach: string;
  result: string;
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  location: string;
  current?: boolean;
  bullets: string[];
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export const DEVELOPER = {
  initials: 'MM',
  name: 'Marwan Mohamed',
  shortTitle: 'Junior Mobile Developer',
  availability: 'Open to new roles · Cairo, Egypt',
  headline: 'I build Flutter apps from clean UI to real-time cloud backends.',
  bio: 'Junior Mobile Developer & Faculty of Commerce (English) student at Beni Suef University. Trained at DEPI and GDG on Campus, building cross-platform Android & iOS apps with Flutter, Dart, BLoC/Cubit, Clean Architecture, Firebase, Supabase, and Google Maps.',
  currently: {
    label: 'CURRENTLY',
    value: 'GDG on Campus & DEPI Flutter Trainee',
  },
  recentHighlight: {
    label: 'RECENT HIGHLIGHT',
    value: 'Sikka — DEPI Graduation App',
  },
  avatarPath: 'assets/marwan-hero.jpg',
  aboutPhotoPath: 'assets/marwan-about.jpg',
  cvPath: 'assets/Marwan-Mohamed-CV.pdf',
  email: 'notch9330@gmail.com',
  phoneDisplay: '+20 114 777 9419',
  whatsappUrl: 'https://wa.me/201147779419',
  linkedinUrl: 'https://www.linkedin.com/in/marwan-mohamed-494866381/',
  githubUrl: 'https://github.com/Notch99',
  metrics: [
    {
      value: '2025–2029',
      label: 'B.Sc. Commerce (EN) · Beni Suef',
    },
    {
      value: '[2]',
      label: 'Flagship Flutter apps',
    },
    {
      value: '2 platforms',
      label: 'Android · iOS (Flutter)',
    },
  ],
  domains: [
    'Coffee POS & Ordering',
    'Corridor Ride-Sharing',
    'Real-Time Cloud Sync',
    'Maps & Geolocation',
    'QR Camera Scanning',
  ],
};

export const POS_DATA = {
  id: 'pos' as const,
  name: 'Atelier Roast',
  company: 'Personal Project · Coffee Shop & Mobile POS',
  description:
    'A full-featured Flutter POS & customer ordering system synchronized in real time via Firebase Cloud Firestore—empowering customers to customize drinks and track QR tickets while baristas manage queues, stock, and sales by PIN level.',
  pills: ['POS & Ordering', 'Android · iOS', 'Arabic / English'],
  bullets: [
    'Dynamic drink modifiers (cup size, milk base, notes), 5% tax & ROAST10 promo checkout.',
    'Atomic sequential order IDs (#A-248) with qr_flutter tickets & camera mobile_scanner.',
    '3-tier Barista Passkey auth (Levels 1–3), live 86’d stock toggles & sales reports.',
  ],
  tags: ['BLoC/Cubit', 'Cloud Firestore', 'qr_flutter', 'mobile_scanner', 'LocaleCubit'],
  repoUrl: 'https://github.com/Notch99/POS',
  screenshots: [
    { src: 'assets/screens/pos-1-menu.png', alt: 'Atelier Roast Customer Menu screen' },
    { src: 'assets/screens/pos-2-qr.png', alt: 'Atelier Roast Order #A-248 QR Pickup screen' },
    { src: 'assets/screens/pos-3-passkey.png', alt: 'Atelier Roast Barista Passkey PIN screen' },
  ],
};

export const SIKKA_DATA = {
  id: 'sikka' as const,
  name: 'Sikka',
  company: 'DEPI Graduation Project · Corridor Ride-Sharing',
  description:
    'Cross-platform carpooling app connecting passengers and captains along shared Egyptian routes. Contributed core UI flows (Active Ride, Booking Confirmation, My Rides, Captain Verification) and 40+ vector assets under UI → Cubit → Repo → Supabase.',
  pills: ['Smart Transportation', 'DEPI Graduation', 'Team Project'],
  bullets: [
    'Built ActiveRideScreen, DriverMapCard & PassengersSection wired to reactive RidesCubit state.',
    'Implemented BookingConfirmationScreen with 10-second live countdown & MyRidesScreen.',
    'Integrated Google Maps / flutter_map, OSRM road routing, Supabase backend & 40+ SVG icons.',
  ],
  tags: ['BLoC/Cubit', 'Supabase', 'Google Maps', 'GoRouter', 'flutter_map'],
  repoUrl: 'https://github.com/mosaeed11/sikka',
  screenshots: [
    { src: 'assets/screens/sikka-1-home.png', alt: 'Sikka Passenger Home screen' },
    { src: 'assets/screens/sikka-2-request.png', alt: 'Sikka Request Ride & Corridor Map screen' },
    { src: 'assets/screens/sikka-3-matches.png', alt: 'Sikka Matching Results screen' },
  ],
};

export const ENGINEERING_STORIES: EngineeringStory[] = [
  {
    id: 'qr-expedite',
    headline: 'scan · expedite · serve',
    featured: true,
    subtitle: 'QR order tickets & camera kitchen flow',
    challenge:
      'Counter staff needed instant lookup of mobile orders without typing long Firestore IDs during rush hours.',
    approach:
      'Generated atomic sequential codes (#A-248) via Firestore Transactions, rendered QR codes with qr_flutter, and wired mobile_scanner directly to OrderExpediteScreen.',
    result:
      'One camera scan jumps baristas straight into the item-by-item fulfillment checklist.',
  },
  {
    id: 'booking-timer',
    headline: '10s · match · ride',
    subtitle: 'Real-time booking confirmation window',
    challenge:
      'Passengers needed immediate clarity on whether a matched captain accepts their ride request before moving on.',
    approach:
      'Built BookingConfirmationScreen and BookingConfirmationCubit synced with Supabase streams and a 10-second timer state.',
    result:
      'Clean accept, decline, or expired state transitions keeping passenger & captain UIs synchronized.',
  },
  {
    id: 'bilingual-rtl',
    headline: 'EN ⇄ AR',
    subtitle: 'Instant bilingual RTL / LTR coffee POS',
    challenge:
      'Customers and baristas in Egypt switch between Arabic and English preferences mid-session.',
    approach:
      'Created LocaleCubit wrapping MaterialApp with reactive Directionality and typed AppStrings dictionaries.',
    result:
      'Single tap flips entire customer & staff POS layouts cleanly between RTL and LTR.',
  },
  {
    id: 'corridor-maps',
    headline: 'route → fare → ride',
    subtitle: 'Corridor mapping & seat-based pricing',
    challenge:
      'Static distance estimates fail on real city corridors where pickup points and seat counts vary.',
    approach:
      'Integrated Google Maps, flutter_map, OSRM road geometry, DriverMapCard, and Egyptian license plate widgets inside ActiveRideScreen.',
    result:
      'Transparent corridor matching, live street polylines, and seat-multiplied fares.',
  },
  {
    id: 'staff-levels',
    headline: 'PIN · 3 tiers · 86’d',
    subtitle: 'Role-based staff POS permissions',
    challenge:
      'A single POS app needed to restrict manager tools (reports, adding products) from junior staff.',
    approach:
      'Built 4-digit Barista Passkey auth loaded from Firestore staff collection unlocking Level 1–3 navigation tabs.',
    result:
      'Lead baristas manage reports & stock 86’d toggles while brew bar & pastry focus on live orders.',
  },
  {
    id: 'clean-arch',
    headline: 'UI → Cubit → Repo',
    muted: true,
    subtitle: 'Feature-first separation of concerns',
    challenge:
      'Growing team codebases quickly break when UI widgets call Firebase or Supabase directly.',
    approach:
      'Enforced strict UI → Cubit → Repository layering across auth, captain, rides, bookings, and wallet modules.',
    result:
      'Modular screens that merge cleanly in Git teams and remain easy to test and extend.',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    role: 'Google Developer Groups (GDG) on Campus — Program Participant',
    org: 'GDG on Campus · Student',
    period: '10/2026 – Present',
    location: 'Beni Suef, Egypt',
    current: true,
    bullets: [
      'Selected to participate in the GDG on Campus technical learning program.',
      'Developing software & mobile engineering skills through practical learning and hands-on projects.',
    ],
  },
  {
    role: 'Flutter Development Trainee',
    org: 'DEPI (Digital Egypt Pioneers Initiative) · Student',
    period: '07/2026 – 12/2026',
    location: 'Beni Suef, Egypt',
    bullets: [
      'Completed practical Flutter development tasks using Dart and modern mobile architecture.',
      'Built hands-on experience integrating REST APIs and Supabase while implementing state management with Cubit.',
      'Delivered Sikka (cross-platform carpooling app) as the DEPI graduation project.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages & Frameworks',
    items: ['Dart', 'Flutter', 'Android', 'iOS'],
  },
  {
    title: 'Architecture & State',
    items: ['BLoC / Cubit', 'Clean Architecture', 'Feature-First', 'Equatable', 'GoRouter'],
  },
  {
    title: 'Real-Time & Backend',
    items: ['Firebase Auth', 'Cloud Firestore', 'Supabase', 'REST APIs', 'PostgreSQL'],
  },
  {
    title: 'Maps & Device APIs',
    items: ['Google Maps', 'flutter_map', 'Geolocator', 'OSRM Routing', 'qr_flutter', 'mobile_scanner'],
  },
  {
    title: 'UI & Localization',
    items: ['UI Implementation', 'RTL / LTR Localization', 'Responsive Layouts', 'flutter_svg', 'google_fonts'],
  },
  {
    title: 'Tools & Workflow',
    items: ['Git', 'GitHub', 'VS Code', 'Android Studio', 'Flutter DevTools'],
  },
];
