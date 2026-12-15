/**
 * All editable content for the Kuala Penyu landing page lives in this file.
 *
 * - Text: change any string below and the page updates.
 * - Images: drop a new file into /public/images and update its `src` (and `alt`).
 * - Lists (highlights, timeline, gallery, plan, facts): add, remove or reorder items freely.
 * - Contact: update the `contact` block; empty strings are hidden automatically.
 */

export type Img = {
  src: string
  /** Describe the photo for screen readers and search engines. */
  alt: string
}

export type Link = {
  label: string
  href: string
}

export const site = {
  name: 'Kuala Penyu',
  region: 'Sabah, Malaysia',
  seo: {
    title: 'Kuala Penyu, Sabah | Quiet beaches, island days & village life',
    description:
      'Discover Kuala Penyu on the west coast of Sabah, Malaysia: peaceful beaches, Pulau Tiga island trips, Dusun Tatana culture, fresh seafood, mangrove river cruises and slow village life.',
    shareDescription:
      'A peaceful coastal escape on Borneo’s west coast: beaches, islands, seafood and village life.',
    keywords: [
      'Kuala Penyu',
      'Sabah',
      'Malaysia',
      'Pulau Tiga',
      'Sawangan Beach',
      'Pulau Tiga mud volcano',
      'Borneo beaches',
      'Klias wetlands',
      'Sabah travel',
    ],
    shareImage: '/images/hero.png',
  },
}

export const navigation: { links: Link[]; cta: Link } = {
  links: [
    { label: 'Highlights', href: '#highlights' },
    { label: 'A day here', href: '#a-day-here' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Plan your visit', href: '#plan' },
  ],
  cta: { label: 'Start planning', href: '#plan' },
}

export const hero = {
  eyebrow: 'West Coast · Sabah · Malaysian Borneo',
  title: 'Kuala Penyu',
  description:
    'Named for the turtles that once nested on its shore, this quiet corner of Borneo trades crowds for long beaches, island boat rides, grilled seafood and the unhurried rhythm of village life.',
  image: {
    src: '/images/hero.png',
    alt: 'An empty golden-sand beach at sunset in Kuala Penyu, with a wooden fishing boat resting on the shore and an island on the horizon',
  } satisfies Img,
  primaryCta: { label: 'Explore the coast', href: '#highlights' } satisfies Link,
  secondaryCta: { label: 'Plan your visit', href: '#plan' } satisfies Link,
}

export const intro = {
  /** The statement is split so the middle part can be shown in the brand colour. */
  statement: {
    before: 'A small district at the tip of the Klias Peninsula, where',
    highlight: 'the river meets the South China Sea',
    after: 'and the day is measured by tides, not timetables.',
  },
  facts: [
    { label: 'From Kota Kinabalu', value: 'About 2 hours by road' },
    { label: 'To Pulau Tiga', value: 'Around 30 minutes by boat' },
    { label: 'Calmest seas', value: 'March to September' },
  ],
}

export type Destination = {
  name: string
  category: string
  description: string
  tags: string[]
  image: Img
}

export const highlights = {
  title: 'Four reasons to slow down',
  description:
    'Beaches, islands, food and culture, all within a short drive or boat ride of Kuala Penyu town.',
  items: [
    {
      name: 'Beaches & islands',
      category: 'Sand and sea',
      description:
        'Unwind at Sawangan Beach, a peaceful stretch of coast known for its scenery and sunsets. Then take a boat to Pulau Tiga, where visitors coat their skin in the naturally occurring volcanic mud, a favourite part of any trip to the island.',
      tags: ['Sawangan Beach', 'Pulau Tiga', 'Volcanic mud', 'Snake Island'],
      image: {
        src: '/images/island.png',
        alt: 'A smiling visitor covered in grey volcanic mud beside a bubbling mud pool in the Pulau Tiga rainforest',
      },
    },
    {
      name: 'Fresh from the boat',
      category: 'Seafood',
      description:
        'Fishermen land the morning catch at the jetty, and by lunch it is grilled over coals with lime, sambal and rice.',
      tags: ['Grilled fish', 'Prawns', 'Squid', 'Sago dishes'],
      image: {
        src: '/images/seafood.png',
        alt: 'Grilled fish, prawns and squid on banana leaves with lime, chili sambal and rice',
      },
    },
    {
      name: 'Living culture',
      category: 'Dusun Tatana heritage',
      description:
        'Visit stilt-house villages, watch sago being processed from the rumbia palm, and join in the Kaamatan harvest festival each May.',
      tags: ['Sago making', 'Handicrafts', 'Kaamatan'],
      image: {
        src: '/images/culture.png',
        alt: 'A woman weaving a rattan basket on the veranda of a wooden stilt house surrounded by sago palms',
      },
    },
    {
      name: 'Wild wetlands',
      category: 'Nature',
      description:
        'Glide through nipah palm and mangrove on the Klias wetlands at dusk, spotting proboscis monkeys before the riverbanks light up with fireflies.',
      tags: ['Proboscis monkeys', 'Fireflies', 'Birdwatching'],
      image: {
        src: '/images/mangrove.png',
        alt: 'A wooden boat with visitors on a calm river through mangroves while a proboscis monkey watches from a tree',
      },
    },
  ] satisfies Destination[],
}

export const dayTimeline = {
  eyebrow: 'Sunrise to fireflies',
  title: 'A day in Kuala Penyu',
  description:
    'One slow, full day that follows the light, from the fishing jetty at dawn to the glowing mangroves after dark.',
  image: {
    src: '/images/village.png',
    alt: 'Colourful fishing boats moored at a wooden village jetty at sunrise, with a fisherman mending nets',
  } satisfies Img,
  moments: [
    {
      time: '06:30',
      title: 'Sunrise at the jetty',
      description: 'Watch fishing boats return with the night’s catch as the water turns pink and gold.',
    },
    {
      time: '09:00',
      title: 'Boat to Pulau Tiga',
      description:
        'Cross to the island park, cover yourself in its natural volcanic mud, then rinse off in the sea.',
    },
    {
      time: '13:00',
      title: 'Seafood by the sea',
      description:
        'Lunch on whatever came in that morning, grilled simply and eaten with your toes in the sand.',
    },
    {
      time: '15:30',
      title: 'Village afternoon',
      description: 'Meet Dusun Tatana families, see sago turned into flour and browse handwoven crafts.',
    },
    {
      time: '17:30',
      title: 'Into the wetlands',
      description: 'Cruise the Klias river as proboscis monkeys settle into the treetops for the night.',
    },
    {
      time: '19:30',
      title: 'Fireflies',
      description: 'After dark, the mangroves blink with thousands of tiny lights. Then, the quiet.',
    },
  ],
}

export type GalleryPhoto = Img & {
  caption: string
  location: string
}

export const gallery = {
  title: 'Postcards from the coast',
  description: 'Tide flats, fishing boats, festival drums and fireflies. Tap any photo to see it full size.',
  photos: [
    {
      src: '/images/gallery-sawangan.png',
      alt: 'A quiet golden-sand beach lined with casuarina trees at sunset, with a family walking along the shore',
      caption: 'Sunset at Sawangan',
      location: 'Sawangan Beach, Kuala Penyu',
    },
    {
      src: '/images/gallery-fireflies.png',
      alt: 'Thousands of fireflies glowing on mangrove trees along a dark river at night',
      caption: 'Fireflies after dark',
      location: 'Klias wetlands',
    },
    {
      src: '/images/gallery-jetty.png',
      alt: 'Colourful wooden fishing boats moored at a village jetty at dawn',
      caption: 'Boats home at first light',
      location: 'Kuala Penyu jetty',
    },
    {
      src: '/images/gallery-sago.png',
      alt: 'Hands kneading grated sago pith in a wooden trough to extract starch',
      caption: 'Sago, made by hand',
      location: 'Dusun Tatana village',
    },
    {
      src: '/images/gallery-kaamatan.png',
      alt: 'Dusun dancers in black and gold costumes performing the sumazau at a harvest festival',
      caption: 'Sumazau at Kaamatan',
      location: 'Harvest festival, May',
    },
    {
      src: '/images/village.png',
      alt: 'Wooden stilt houses in a quiet coastal village surrounded by palms',
      caption: 'Village life on stilts',
      location: 'Kampung Kuala Penyu',
    },
  ] satisfies GalleryPhoto[],
}

/** Icon options: 'car' | 'calendar' | 'home' | 'backpack' | 'info' | 'map' */
export type PlanIcon = 'car' | 'calendar' | 'home' | 'backpack' | 'info' | 'map'

export const planVisit = {
  eyebrow: 'Plan your visit',
  title: 'Easy to reach, hard to leave',
  items: [
    {
      icon: 'car',
      title: 'Getting there',
      description:
        'Kuala Penyu is roughly 2 hours south-west of Kota Kinabalu by road, via Papar and Beaufort. Hire a car or arrange a transfer; boats to Pulau Tiga leave from the Kuala Penyu jetty.',
    },
    {
      icon: 'calendar',
      title: 'When to go',
      description:
        'March to September usually brings calmer seas and the best island-hopping. May is festive with Kaamatan celebrations. Expect rougher water during the northeast monsoon, around November to February.',
    },
    {
      icon: 'home',
      title: 'Where to stay',
      description:
        'Choose from seaside lodges along the Tempurung coast, simple island resorts on Pulau Tiga, or village homestays for a closer look at local life.',
    },
    {
      icon: 'backpack',
      title: 'Good to know',
      description:
        'Bring reef-safe sunscreen, insect repellent for the wetlands and cash for village stalls. Dress modestly when visiting villages, and always ask before taking photos of people.',
    },
  ] satisfies { icon: PlanIcon; title: string; description: string }[],
}

export const closingCta = {
  title: 'Come for the beach. Stay for the pace.',
  description:
    'Find tours, events and accommodation across the region with Sabah’s official tourism board.',
  link: { label: 'Visit Sabah Tourism', href: 'https://www.sabahtourism.com' } satisfies Link,
}

/**
 * Contact details shown in the footer.
 * Placeholder values: replace with your real details before publishing.
 * Leave any field as an empty string to hide it.
 */
export const contact = {
  heading: 'Get in touch',
  organisation: 'Kuala Penyu Visitor Information',
  address: 'Klias Peninsula, West Coast Division, 89740 Kuala Penyu, Sabah, Malaysia',
  phone: '+60 87-000 000',
  email: 'hello@example.com',
  hours: 'Mon to Fri, 8am to 5pm (MYT)',
  socials: [
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'Instagram', href: 'https://instagram.com' },
  ] satisfies Link[],
}

export const footer = {
  links: [
    { label: 'Highlights', href: '#highlights' },
    { label: 'A day here', href: '#a-day-here' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Plan your visit', href: '#plan' },
    { label: 'Back to top', href: '#top' },
  ] satisfies Link[],
}
