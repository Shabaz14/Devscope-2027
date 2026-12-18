// The 12 zodiac signs shown in the form.
// "\uFE0E" forces the plain text symbol instead of a colourful emoji.

export const ZODIAC_SIGNS = [
  { id: "aries", name: "Aries", glyph: "\u2648\uFE0E", dates: "Mar 21 – Apr 19" },
  { id: "taurus", name: "Taurus", glyph: "\u2649\uFE0E", dates: "Apr 20 – May 20" },
  { id: "gemini", name: "Gemini", glyph: "\u264A\uFE0E", dates: "May 21 – Jun 20" },
  { id: "cancer", name: "Cancer", glyph: "\u264B\uFE0E", dates: "Jun 21 – Jul 22" },
  { id: "leo", name: "Leo", glyph: "\u264C\uFE0E", dates: "Jul 23 – Aug 22" },
  { id: "virgo", name: "Virgo", glyph: "\u264D\uFE0E", dates: "Aug 23 – Sep 22" },
  { id: "libra", name: "Libra", glyph: "\u264E\uFE0E", dates: "Sep 23 – Oct 22" },
  { id: "scorpio", name: "Scorpio", glyph: "\u264F\uFE0E", dates: "Oct 23 – Nov 21" },
  { id: "sagittarius", name: "Sagittarius", glyph: "\u2650\uFE0E", dates: "Nov 22 – Dec 21" },
  { id: "capricorn", name: "Capricorn", glyph: "\u2651\uFE0E", dates: "Dec 22 – Jan 19" },
  { id: "aquarius", name: "Aquarius", glyph: "\u2652\uFE0E", dates: "Jan 20 – Feb 18" },
  { id: "pisces", name: "Pisces", glyph: "\u2653\uFE0E", dates: "Feb 19 – Mar 20" },
] as const;

export type ZodiacId = (typeof ZODIAC_SIGNS)[number]["id"];
