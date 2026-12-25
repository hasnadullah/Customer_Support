export interface PhoneNumber {
  display: string;
  tel: string;
}

export const BUSINESS_INFO = {
  name: "Pizza Club",
  city: "Akora Khattak",
  fullName: "Pizza Club (Akora Khattak)",
  address:
    "Main GT Road, Near Khushal Khan Khattak Library, Ali Garh U-Turn, Akora Khattak",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Main+GT+Road+Near+Khushal+Khan+Khattak+Library+Ali+Garh+U-Turn+Akora+Khattak",
  phones: [
    { display: "0331-3005858", tel: "tel:03313005858" },
    { display: "0347-0196754", tel: "tel:03470196754" },
    { display: "0313-9692652", tel: "tel:03139692652" },
  ] as PhoneNumber[],
  hours: "12:00 PM – 2:00 AM (Daily)",
  hoursShort: "12:00 PM – 2:00 AM",
  deliveryPolicy: "Free home delivery up to 5 KM.",
  dineInPerks: [
    "Separate Family Hall",
    "Kids Playing Area",
  ],
  facebookUrl: "https://facebook.com",
  offerValidity: {
    startDateISO: "2026-12-17",
    durationDays: 15,
    label: "Grand Opening Offer • Valid 15 Days (Dec 17 – Dec 31, 2026)",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Featured Food", href: "#featured-food" },
  { label: "Offers", href: "#offers" },
  { label: "Contact", href: "#contact" },
] as const;

export function getOfferValidityStatus(referenceDate: Date): {
  isActive: boolean;
  daysRemaining: number;
  statusText: string;
} {
  const start = new Date("2026-12-17T00:00:00+05:00");
  const end = new Date("2026-12-31T23:59:59+05:00");
  if (referenceDate < start) {
    return {
      isActive: false,
      daysRemaining: 15,
      statusText: "Starts Dec 17, 2026 • Valid for 15 Days",
    };
  }
  if (referenceDate > end) {
    return {
      isActive: false,
      daysRemaining: 0,
      statusText: "Grand Opening 15-Day Offer Ended (Dec 17 – Dec 31, 2026)",
    };
  }
  const diffMs = end.getTime() - referenceDate.getTime();
  const daysRemaining = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  return {
    isActive: true,
    daysRemaining,
    statusText: `Limited Time • ${daysRemaining} Days Left (Valid until Dec 31, 2026)`,
  };
}
