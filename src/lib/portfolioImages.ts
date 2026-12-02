export type PortfolioImageSlot =
  | 'heroMaskot'
  | 'heroProfile'
  | 'aboutPhoto'
  | 'highlightsWebdev'
  | 'projectVideo'
  | 'projectBanner'
  | 'growthCampus'
  | 'growthPersonal'
  | 'skillProgramming'
  | 'skillEditing'
  | 'skillTesting'
  | 'skillDesign'
  | 'certCreator'
  | 'certHackathon'
  | 'futureKarya1'
  | 'futureKarya2'
  | 'thanksLeft'
  | 'thanksRight';

export interface SlotSpec {
  folder: string;
  alt: string;
  width: number;
  height: number;
}

export const PORTFOLIO_IMAGE_SPECS: Record<PortfolioImageSlot, SlotSpec> = {
  heroMaskot: {
    folder: '01-hero-polaroid-kiri-maskot',
    alt: 'Maskot portofolio Muhammad Arif Murdiansyah',
    width: 600,
    height: 600,
  },
  heroProfile: {
    folder: '02-hero-polaroid-kanan-foto-profil',
    alt: 'Foto profil Muhammad Arif Murdiansyah',
    width: 600,
    height: 600,
  },
  aboutPhoto: {
    folder: '03-about-my-journey-foto-maskot',
    alt: 'Foto dan maskot Muhammad Arif Murdiansyah',
    width: 640,
    height: 640,
  },
  highlightsWebdev: {
    folder: '04-my-skill-highlights-web-development',
    alt: 'Ilustrasi dan karya Web Development',
    width: 800,
    height: 520,
  },
  projectVideo: {
    folder: '05-creative-projects-video-editing-capcut',
    alt: 'Preview proyek Video Editing menggunakan CapCut',
    width: 960,
    height: 540,
  },
  projectBanner: {
    folder: '06-creative-projects-banner-the-lab-pk-broadcast',
    alt: 'Preview desain banner The Lab PK Broadcast',
    width: 960,
    height: 540,
  },
  growthCampus: {
    folder: '07-personal-growth-foto-kampus',
    alt: 'Foto kampus Universitas Negeri Jakarta',
    width: 600,
    height: 800,
  },
  growthPersonal: {
    folder: '08-personal-growth-ilustrasi-personal',
    alt: 'Ilustrasi personal Muhammad Arif Murdiansyah',
    width: 600,
    height: 800,
  },
  skillProgramming: {
    folder: '09-my-skills-programming',
    alt: 'Visual keahlian Programing',
    width: 600,
    height: 480,
  },
  skillEditing: {
    folder: '10-my-skills-editing',
    alt: 'Visual keahlian Editing',
    width: 600,
    height: 480,
  },
  skillTesting: {
    folder: '11-my-skills-testing',
    alt: 'Visual keahlian Testing',
    width: 600,
    height: 480,
  },
  skillDesign: {
    folder: '12-my-skills-design',
    alt: 'Visual keahlian Design',
    width: 600,
    height: 480,
  },
  certCreator: {
    folder: '13-my-certifications-juara-1-content-creator',
    alt: 'Sertifikat Juara 1 Content Creator Festival Pelajar Berintegritas',
    width: 960,
    height: 640,
  },
  certHackathon: {
    folder: '14-my-certifications-ai-hackathon-technofest',
    alt: 'Sertifikat AI Hackathon Juara Terbaik Software Development Technofest 2025',
    width: 960,
    height: 640,
  },
  futureKarya1: {
    folder: '15-future-projects-karya-1',
    alt: 'Preview rencana karya 1',
    width: 600,
    height: 600,
  },
  futureKarya2: {
    folder: '16-future-projects-karya-2',
    alt: 'Preview rencana karya 2',
    width: 600,
    height: 600,
  },
  thanksLeft: {
    folder: '17-thanks-mini-polaroid-kiri',
    alt: 'Mini Polaroid penutup kiri',
    width: 400,
    height: 400,
  },
  thanksRight: {
    folder: '18-thanks-mini-polaroid-kanan',
    alt: 'Mini Polaroid penutup kanan',
    width: 400,
    height: 400,
  },
};

export type ResolvedPortfolioImages = Partial<Record<PortfolioImageSlot, string>>;
