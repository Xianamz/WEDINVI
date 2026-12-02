import type { WeddingConfig } from '../types/wedding';

// Fallback content shown before the admin has configured anything in Firestore,
// and used to seed `weddingConfig/main` the first time the admin dashboard loads.
export const DEFAULT_WEDDING_CONFIG: WeddingConfig = {
  coupleNames: 'Juan & Maria',
  weddingDateISO: new Date(Date.now() + 1000 * 60 * 60 * 24 * 180).toISOString(),
  location: 'Manila, PH',
  hashtag: '#JuanAndMariaForever',
  scriptureVerse: '"So they are no longer two, but one flesh." — Matthew 19:6',
  theme: {
    primaryColor: '#B5654A',
    backgroundColor: '#FFFBF6',
    textColor: '#3A2E28',
    fontFamily: 'system',
  },

  backgroundImageUrl: '',
  backgroundMusicUrl: '',
  heroPhotos: [],
  galleryPhotos: [],
  storyVideoUrl: '',

  ceremonyVenue: {
    name: 'Ceremony Venue',
    address: 'Add the ceremony address in Admin > Details',
    time: '3:00 PM',
    photoUrl: '',
  },
  receptionVenue: {
    name: 'Reception Venue',
    address: 'Add the reception address in Admin > Details',
    time: '5:30 PM',
    photoUrl: '',
  },
  dressCode: {
    description: 'Formal attire. Please avoid wearing white.',
    swatches: [],
  },
  entourage: {
    parentsOfGroom: [],
    parentsOfBride: [],
    principalSponsors: [],
    bestMan: '',
    maidOfHonor: '',
    groomsmen: [],
    bridesmaids: [],
    flowerGirls: [],
    itemBearers: [],
    candleSponsors: [],
    veilSponsors: [],
    cordSponsors: [],
  },
  giftNote:
    'Your presence is the greatest gift of all. Should you wish to give further, a monetary gift would be deeply appreciated.',
  reminders: [
    'Please RSVP so we can finalize seating.',
    'Kindly arrive 30 minutes before the ceremony.',
    'This will be an unplugged ceremony — please silence phones and cameras.',
  ],
  faqs: [
    {
      question: 'Can I bring my children?',
      answer: 'We love your little ones, but to keep the celebration relaxed for all our guests, this will be an adults-only event.',
    },
    {
      question: 'Is there parking available?',
      answer: 'Yes, parking is available on-site for all guests.',
    },
  ],

  sectionTransitions: {
    hero: 'fade',
    countdown: 'fade',
    scripture: 'fade',
    gallery: 'slide',
    video: 'fade',
    venues: 'slide',
    dressCode: 'fade',
    entourage: 'fade',
    giftNote: 'fade',
    reminders: 'fade',
    faq: 'fade',
  },
};
