export interface Artifact {
  id: string;
  title: string;
  artist: string;
  year: string;
  category: "Original Art" | "Historic Photography" | "Limited Edition Print" | "Rare Manuscript";
  medium: string;
  dimensions: string;
  edition: string;
  provenance: string;
  curatorNote: string;
  historicalContext: string;
  accentColor: string;
  badge: string;
  status: "Available via Vault" | "Inquire for Private View" | "Museum Reserve" | "Acquired - Private Collection";
  image: string;
  details: {
    photographerOrArtistBio: string;
    authenticationCert: string;
    conditionReport: string;
    exhibitionHistory: string[];
    priceEstimate: string;
  };
}

export const ARTIFACTS: Artifact[] = [
  {
    id: "pink-floyd-gerald-scarfe",
    title: "Pink Floyd - The Wall: Original Animation Artworks & Storyboards",
    artist: "Gerald Scarfe, CBE",
    year: "1979 - 1982",
    category: "Original Art",
    medium: "Original watercolor, gouache, and ink on archival animation paper",
    dimensions: "24 x 36 in (61 x 91.4 cm)",
    edition: "Unique Original Masterwork (1 of 1)",
    provenance: "Direct from the Private Archive of Gerald Scarfe to SFAE Archives",
    curatorNote: "The seminal visceral illustrations and character designs that formed the visual bedrock for Roger Waters' magnum opus 'The Wall'. Featuring the iconic Screaming Face and marching hammers.",
    historicalContext: "Commissioned by Pink Floyd in 1979 for their double album and Alan Parker's 1982 film, Gerald Scarfe's nightmarish, haunting grotesque imagery redefined rock iconography forever.",
    accentColor: "#E05A47",
    badge: "Vault Masterpiece",
    status: "Inquire for Private View",
    image: "/images/pink-floyd-the-wall.jpg",
    details: {
      photographerOrArtistBio: "Gerald Scarfe is a celebrated English caricaturist and illustrator whose biting political cartoons and surrealist rock collaborations defined British artistic counter-culture.",
      authenticationCert: "SFAE Certificate of Provenance #PF-GS-1982-004; Countersigned by Gerald Scarfe and Theron Kabrich.",
      conditionReport: "Museum Conservation Grade A+. Stored in climate-controlled micro-chamber with anti-reflective UV99 Optium museum acrylic.",
      exhibitionHistory: [
        "San Francisco Art Exchange Premier Retrospective (1998)",
        "Victoria and Albert Museum - 'Their Mortal Remains' (2017)",
        "SFAE 40th Anniversary Pop Culture Retrospective (2023)"
      ],
      priceEstimate: "Available upon Confidential Curator Request"
    }
  },
  {
    id: "jimi-hendrix-monterey-1967",
    title: "Jimi Hendrix Burning his Guitar at Monterey Pop Festival",
    artist: "Ed Caraeff",
    year: "1967",
    category: "Historic Photography",
    medium: "Archival Silver Gelatin Darkroom Print, Signed & Numbered",
    dimensions: "30 x 40 in (76.2 x 101.6 cm)",
    edition: "Limited Edition #7 of 25 Worldwide",
    provenance: "From the Original 35mm Master Negative; Hand-Printed by Ed Caraeff Studio",
    curatorNote: "The singular photograph that captured rock's most incendiary ceremonial ritual. Caraeff stood just inches from the stage as Hendrix kneeled over his Stratocaster in flames.",
    historicalContext: "On June 18, 1967, Jimi Hendrix concluded 'Wild Thing' by dousing his Fender Stratocaster in lighter fluid and kneeling before it in sacrificial ecstasy. The photograph became the cover of Rolling Stone Issue #27.",
    accentColor: "#F59E0B",
    badge: "Historic Negative",
    status: "Available via Vault",
    image: "/images/jimi-hendrix-burning.jpg",
    details: {
      photographerOrArtistBio: "Ed Caraeff was only 17 years old when he captured this legendary frame at Monterey Pop without a press pass, launching an iconic 4-decade rock photography career.",
      authenticationCert: "Embossed SFAE Platinum Seal & Hand-Signed by Photographer Ed Caraeff with negative stamp.",
      conditionReport: "Pristine fiber-base silver gelatin print mounted on acid-free 8-ply rag museum board.",
      exhibitionHistory: [
        "Rock and Roll Hall of Fame Permanent Collection",
        "San Francisco Art Exchange Iconic Rock Vault",
        "Smithsonian National Portrait Gallery Exhibition"
      ],
      priceEstimate: "$28,500 USD (Framed Museum Grade)"
    }
  },
  {
    id: "beatles-pillow-fight-paris-1964",
    title: "Beatles Pillow Fight at the Hotel George V, Paris",
    artist: "Harry Benson, CBE",
    year: "1964",
    category: "Historic Photography",
    medium: "Museum Archival Bromide Print on Fiber-Base Paper",
    dimensions: "36 x 48 in (91.4 x 121.9 cm)",
    edition: "Rare Collector's Edition #3 of 15 Large Scale",
    provenance: "Authenticated Harry Benson Private Studio Archive; Co-Represented by SFAE",
    curatorNote: "Captured at 3 AM upon receiving news that 'I Want to Hold Your Hand' had reached #1 in the United States, launching Beatlemania in America.",
    historicalContext: "In January 1964, Brian Epstein entered their hotel suite with the telegram confirming their first US Billboard #1. In unbridled youthful joy, John, Paul, George, and Ringo engaged in an ecstatic midnight pillow fight.",
    accentColor: "#38BDF8",
    badge: "Iconic Moment",
    status: "Available via Vault",
    image: "/images/beatles-pillow-fight.jpg",
    details: {
      photographerOrArtistBio: "Harry Benson has photographed every US President since Eisenhower, but his intimate, unfiltered access to The Beatles during their initial worldwide invasion remains peerless.",
      authenticationCert: "Hand-Signed in Archival Ink by Harry Benson; SFAE Holographic Authenticity Seal affixed verso.",
      conditionReport: "Archival mint condition. Dry mounted with archival linen hinge and Tru-Vue UltraVue glass.",
      exhibitionHistory: [
        "Scottish National Portrait Gallery",
        "SFAE 'Beatles 50 Years in America' Master Exhibition",
        "Palais de Tokyo Photography Biennial"
      ],
      priceEstimate: "$34,000 USD"
    }
  },
  {
    id: "carlos-santana-altamont-1969",
    title: "Carlos Santana Performing at Altamont Speedway Free Festival",
    artist: "Jim Marshall",
    year: "1969",
    category: "Historic Photography",
    medium: "Vintage Estate Silver Gelatin Print",
    dimensions: "20 x 24 in (50.8 x 61 cm)",
    edition: "Estate Authorized Limited Edition of 50",
    provenance: "Jim Marshall Photography LLC Archive / Exclusive SFAE Representation",
    curatorNote: "A spellbinding, visceral portrait of Carlos Santana in raw transcendence playing 'Soul Sacrifice' during the turbulent December 1969 Altamont concert.",
    historicalContext: "Jim Marshall was the only photographer granted unrestricted stage access at Woodstock, Monterey, and Altamont. This image captures Santana's blistering polyrhythmic fusion at the close of the 1960s counterculture era.",
    accentColor: "#A78BFA",
    badge: "Estate Vintage",
    status: "Inquire for Private View",
    image: "/images/carlos-santana-altamont.jpg",
    details: {
      photographerOrArtistBio: "Jim Marshall (1936-2010) was awarded the Grammy Trustees Award (posthumous) for his incomparable chronicle of jazz, blues, and rock royalty.",
      authenticationCert: "Official Jim Marshall Estate Embossment & Signature Certification by Amelia Davis.",
      conditionReport: "Flawless estate print with deep selenium toning for maximum tonal longevity.",
      exhibitionHistory: [
        "San Francisco Museum of Modern Art (SFMOMA)",
        "SFAE San Francisco Golden Era Showcase",
        "Grammy Museum Los Angeles"
      ],
      priceEstimate: "$19,500 USD"
    }
  },
  {
    id: "rolling-stones-exile-main-st",
    title: "The Rolling Stones 'Exile on Main St.' Contact Sheet",
    artist: "Norman Seeff",
    year: "1972",
    category: "Limited Edition Print",
    medium: "Hand-Signed Oversize Contact Proof Lithograph on Heavy Somerset Rag",
    dimensions: "40 x 40 in (101.6 x 101.6 cm)",
    edition: "Signed Edition #12 of 30",
    provenance: "Norman Seeff Studio Archive",
    curatorNote: "The raucous, chaotic marathon session in Los Angeles that produced the sprawling collaged inner sleeves for rock's greatest double album.",
    historicalContext: "Seeff's session captured Mick Jagger, Keith Richards, and the band in an uninhibited blur of physical choreography and raw rock spirit.",
    accentColor: "#EC4899",
    badge: "Rare Lithograph",
    status: "Available via Vault",
    image: "/images/rolling-stones-exile.jpg",
    details: {
      photographerOrArtistBio: "Norman Seeff served as Art Director at United Artists and photographed hundreds of cultural visionaries, capturing authentic unmasked human intimacy.",
      authenticationCert: "Hand-Signed and Titled by Norman Seeff in graphite; SFAE Archive Registry #NS-EX-72.",
      conditionReport: "Archival Fine Art Condition, 100% Cotton Rag paper with deckled edges.",
      exhibitionHistory: ["Rock Heritage Gallery London", "SFAE Icons of Sound"],
      priceEstimate: "$16,000 USD"
    }
  }
];

export const STATS = [
  { value: "1983", label: "Year Founded", detail: "40+ Years of Provenance" },
  { value: "$120M+", label: "Masterworks Transacted", detail: "Global Museum & VIP Sales" },
  { value: "4,500+", label: "Verified Historic Negatives", detail: "From World-Renowned Artists" },
  { value: "100%", label: "Guaranteed Authenticity", detail: "Lifetime Provenance Certificate" }
];
