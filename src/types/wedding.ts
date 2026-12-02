export type TransitionStyle = 'fade' | 'slide' | 'none';

export type FontKey =
  | 'system'
  | 'playfairDisplay'
  | 'cormorantGaramond'
  | 'cinzel'
  | 'ebGaramond'
  | 'lora'
  | 'dancingScript'
  | 'greatVibes'
  | 'alexBrush'
  | 'parisienne'
  | 'sacramento'
  | 'montserrat'
  | 'poppins'
  | 'raleway'
  | 'josefinSans'
  | 'quicksand';

export interface ThemeConfig {
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
  fontFamily: FontKey;
}

export interface VenueInfo {
  name: string;
  address: string;
  time: string;
  photoUrl: string;
}

export interface DressCodeInfo {
  description: string;
  swatches: string[];
}

export interface EntourageInfo {
  parentsOfGroom: string[];
  parentsOfBride: string[];
  principalSponsors: string[];
  bestMan: string;
  maidOfHonor: string;
  groomsmen: string[];
  bridesmaids: string[];
  flowerGirls: string[];
  itemBearers: string[];
  candleSponsors: string[];
  veilSponsors: string[];
  cordSponsors: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type SectionKey =
  | 'hero'
  | 'countdown'
  | 'scripture'
  | 'gallery'
  | 'video'
  | 'venues'
  | 'dressCode'
  | 'entourage'
  | 'giftNote'
  | 'reminders'
  | 'faq';

export interface WeddingConfig {
  coupleNames: string;
  weddingDateISO: string;
  location: string;
  hashtag: string;
  scriptureVerse: string;
  theme: ThemeConfig;

  backgroundImageUrl: string;
  backgroundMusicUrl: string;
  heroPhotos: string[];
  galleryPhotos: string[];
  storyVideoUrl: string;

  ceremonyVenue: VenueInfo;
  receptionVenue: VenueInfo;
  dressCode: DressCodeInfo;
  entourage: EntourageInfo;
  giftNote: string;
  reminders: string[];
  faqs: FaqItem[];

  sectionTransitions: Partial<Record<SectionKey, TransitionStyle>>;
}

export interface RsvpResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  attending: boolean;
  guestCount: number;
  message: string;
  tableNumber: string;
  submittedAt: number;
}

export interface GuestListEntry {
  id: string;
  firstName: string;
  lastName: string;
  code: string;
}
