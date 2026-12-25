export interface SiteConfig {
  brandName: string;
  shortName: string;
  tagline: string;
  isDemoSite: boolean;
  demoNotice: string;
  location: {
    area: string;
    city: string;
    state: string;
    country: string;
    display: string;
    addressNotice: string;
    googleMapsEmbedUrl: string;
    googleMapsLinkUrl: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string | null;
    emailPlaceholder: string;
    officeHoursPlaceholder: string;
    whatsappNumber: string;
    defaultWhatsAppMessage: string;
    enquiryEndpoint: string;
  };
  socialLinks: Array<{
    platform: string;
    label: string;
    href: string;
    isPlaceholder: boolean;
  }>;
  seo: {
    siteUrl: string;
    defaultTitle: string;
    defaultDescription: string;
  };
}

const envWhatsapp =
  (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, '') ?? '';
const envEndpoint = (import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined)?.trim() ?? '';
const envSiteUrl =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.trim() ||
  'https://nicocoachingclasses.vercel.app';

export const siteConfig: SiteConfig = {
  brandName: 'Nico Coaching Classes',
  shortName: 'Nico Coaching',
  tagline: 'Offline classroom coaching in Thane, Maharashtra.',
  isDemoSite: true,
  demoNotice:
    'Portfolio site with [PLACEHOLDER] markers where real centre address, phone number, faculty bios, and student marks still need to be added.',
  location: {
    area: 'Thane',
    city: 'Thane',
    state: 'Maharashtra',
    country: 'India',
    display: 'Thane, Maharashtra',
    addressNotice:
      '[PLACEHOLDER: Add exact shop/floor number, building name, and Thane East or West landmark near the station]',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Thane,Maharashtra&t=&z=13&ie=UTF8&iwloc=&output=embed',
    googleMapsLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Thane+Maharashtra',
  },
  contact: {
    phoneDisplay: '[PLACEHOLDER: +91 phone number for admission desk]',
    phoneHref: null,
    emailPlaceholder: '[PLACEHOLDER: admissions email address]',
    officeHoursPlaceholder: '[PLACEHOLDER: Morning & evening office hours, Mon–Sat]',
    whatsappNumber: envWhatsapp,
    defaultWhatsAppMessage:
      'Hello Nico Coaching Classes, I would like batch and fee details for my course in Thane.',
    enquiryEndpoint: envEndpoint,
  },
  socialLinks: [
    {
      platform: 'Instagram',
      label: '[PLACEHOLDER: Instagram handle]',
      href: '#social-placeholder',
      isPlaceholder: true,
    },
    {
      platform: 'YouTube',
      label: '[PLACEHOLDER: YouTube channel]',
      href: '#social-placeholder',
      isPlaceholder: true,
    },
  ],
  seo: {
    siteUrl: envSiteUrl,
    defaultTitle: 'Nico Coaching Classes | Offline Coaching in Thane, Maharashtra',
    defaultDescription:
      'Offline classroom coaching in Thane, Maharashtra for Classes 1–9, SSC (10th), HSC (11th–12th Science & Commerce), NEET, JEE, B.Com, and CA.',
  },
};

export function buildWhatsAppUrl(customMessage?: string): string | null {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  if (!digits || digits.length < 10) {
    return null;
  }
  const message = customMessage?.trim() || siteConfig.contact.defaultWhatsAppMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
