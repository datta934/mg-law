import { TranslationKey } from '../i18n';

export interface AboutItem {
  title?: TranslationKey;
  text: TranslationKey;
}

export interface ServiceSection {
  title: TranslationKey;
  description: TranslationKey;
  items: TranslationKey[];
  icon: string;
}

export interface Lawyer {
  image: string;
  photoAlt: TranslationKey;
  name?: string;
  designation?: TranslationKey;
  email?: string;
  location?: TranslationKey;
  bio?: TranslationKey;
}

export const ABOUT_ITEMS: AboutItem[] = [
  { title: 'about.item1.title', text: 'about.item1.text' },
  { title: 'about.item2.title', text: 'about.item2.text' },
  { title: 'about.item3.title', text: 'about.item3.text' },
  { text: 'about.item4.text' },
  { text: 'about.item5.text' },
  { text: 'about.item6.text' },
];

export const SERVICE_SECTIONS: ServiceSection[] = [
  {
    title: 'service.legislation.title',
    description: 'service.legislation.description',
    items: [],
    icon: 'fa-solid fa-gavel',
  },
  {
    title: 'service.corporate.title',
    description: 'service.corporate.description',
    items: [
      'service.corporate.item1',
      'service.corporate.item2',
      'service.corporate.item3',
      'service.corporate.item4',
      'service.corporate.item5',
      'service.corporate.item6',
      'service.corporate.item7',
    ],
    icon: 'fa-solid fa-scale-balanced',
  },
  {
    title: 'service.contract.title',
    description: 'service.contract.description',
    items: [
      'service.contract.item1',
      'service.contract.item2',
      'service.contract.item3',
      'service.contract.item4',
      'service.contract.item5',
    ],
    icon: 'fa-solid fa-file-contract',
  },
  {
    title: 'service.labour.title',
    description: 'service.labour.description',
    items: ['service.labour.item1', 'service.labour.item2', 'service.labour.item3'],
    icon: 'fa-solid fa-landmark',
  },
  {
    title: 'service.ip.title',
    description: 'service.ip.description',
    items: [],
    icon: 'fa-solid fa-pen-nib',
  },
];

export const LAWYERS: Lawyer[] = [
  {
    image: 'assets/images/team/1.webp',
    photoAlt: 'team.photo1',
    name: 'Budhaditya Mukherjee',
    designation: 'team.budhaditya.title',
    email: 'bmukherjee@mukherjeegonzalez.com.mx',
    location: 'team.budhaditya.location',
    bio: 'team.budhaditya.bio',
  },
  {
    image: 'assets/images/team/2.webp',
    photoAlt: 'team.photo2',
    name: 'Francisco González',
    designation: 'team.francisco.title',
    email: 'fgonzalez@mukherjeegonzalez.com.mx',
    location: 'team.francisco.location',
    bio: 'team.francisco.bio',
  },
  { image: 'assets/images/team/3.webp', photoAlt: 'team.photo3' },
  { image: 'assets/images/team/4.webp', photoAlt: 'team.photo4' },
  { image: 'assets/images/team/5.webp', photoAlt: 'team.photo5' },
  { image: 'assets/images/team/6.webp', photoAlt: 'team.photo6' },
  { image: 'assets/images/team/7.webp', photoAlt: 'team.photo7' },
];
