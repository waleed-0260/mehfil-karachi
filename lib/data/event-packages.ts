export type EventPackage = {
  id: string;
  name: string;
  guestRange: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  isPlaceholder: true;
};

export const eventPackages: EventPackage[] = [
  {
    id: "intimate-gathering",
    name: "Intimate Gathering",
    guestRange: "Up to 50 guests",
    description:
      "A warm, candlelit corner of the rooftop reserved for close-knit celebrations — engagements, birthdays, and small family mehfils.",
    highlights: [
      "Dedicated lounge section",
      "Curated set menu or à la carte",
      "Personalised table styling",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "grand-mehfil",
    name: "Grand Mehfil",
    guestRange: "Up to 150 guests",
    description:
      "Our signature banquet experience for weddings, corporate galas, and milestone celebrations, with the full rooftop ambiance.",
    highlights: [
      "Full banquet setup & staging",
      "Live music & entertainment coordination",
      "Custom menu tasting session",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
  {
    id: "full-rooftop-buyout",
    name: "Full Rooftop Buyout",
    guestRange: "Full venue, custom capacity",
    description:
      "Exclusive use of the entire rooftop — for brands, large weddings, and private parties that want Mehfil all to themselves.",
    highlights: [
      "Exclusive venue access",
      "Bespoke décor & production support",
      "Dedicated event manager",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?q=80&w=1200&auto=format&fit=crop",
    isPlaceholder: true,
  },
];

export function getEventPackageById(id: string): EventPackage | undefined {
  return eventPackages.find((pkg) => pkg.id === id);
}
