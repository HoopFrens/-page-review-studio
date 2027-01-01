export const bookClubGuides = [
  {
    id: "jade-city",
    title: "Jade City Book Club Guide",
    subtitle: "A Book Club & Solo Reading Companion for Fonda Lee’s Jade City",
    question: "What happens when a character’s loyalties are divided?",
    description:
      "Built for readers who have finished Jade City, this 12-page editorial guide examines what loyalty asks of the Kaul family and of us. Inside, you’ll find an original essay on divided loyalties, three reflection questions, and an activity that explores the promises we make to family, clan, and self.",
    contents: [
      "Original essay, “The Weight of Two Promises”",
      "Three reflection questions",
      "Activity, “Pulled in Three Directions,” with guidance for solo readers",
      "Closing invitation, with an additional prompt for solo readers",
      "Optional reference section with a book overview, a Who’s who in Janloon character refresher, and reading recommendations",
    ],
    pages: 12,
    cover: "/guides/jade-city-guide-cover.jpg",
    spoiler: "Contains full spoilers for Jade City. Designed for book clubs, libraries, and solo readers.",
    payhipUrl: "https://payhip.com/b/Ptw1I",
  },
  {
    id: "jade-war",
    title: "Jade War Book Club Guide",
    subtitle: "A Book Club & Solo Reading Companion for Fonda Lee’s Jade War",
    question: "When does good become gray?",
    secondQuestion:
      "Once you’ve decided a character is a good person, what would it take to change your mind?",
    description:
      "For readers who have read Jade War through Chapter 59, this 12-page editorial guide explores how allegiance to the Kaul family quietly shapes the way we judge everyone else in the novel.",
    contents: [
      "Original essay, “When Good Becomes Gray”",
      "Three reflection questions",
      "Activity, “The Goodness of Others,” with three character studies and prompts for groups and solo readers",
      "Closing invitation",
      "Optional reference section with a book overview, a Who’s who in Jade War character refresher, and reading recommendations",
    ],
    pages: 12,
    cover: "/guides/jade-war-guide-cover.jpg",
    spoiler:
      "Contains spoilers for Jade City and for Jade War through Chapter 59. Designed for book clubs, libraries, and solo readers.",
    payhipUrl: "https://payhip.com/b/rQWZV",
  },
  {
    id: "jade-legacy",
    title: "Jade Legacy Book Club Guide",
    subtitle: "A Book Club & Solo Reading Companion for Fonda Lee’s Jade Legacy",
    question:
      "What happens when one judgment becomes the whole of what we allow ourselves to see?",
    description:
      "For readers who have read Jade Legacy through Chapter 22, this 12-page editorial guide explores the words we use to judge people and what those judgments keep us from seeing.",
    contents: [
      "Original essay, “What We Leave Unexplored”",
      "Three reflection questions",
      "Activity, “Two Pillars, Two Words”",
      "Closing invitation, with a prompt for solo readers",
      "Optional reference section with a book overview, a character refresher through Chapter 22, and reading recommendations",
    ],
    pages: 12,
    cover: "/guides/jade-legacy-guide-cover.jpg",
    spoiler:
      "Contains spoilers for Jade City, Jade War, and Jade Legacy through Chapter 22. Designed for book clubs, libraries, and solo readers.",
    payhipUrl: "https://payhip.com/b/dSBXF",
  },
] as const;

export type BookClubGuide = (typeof bookClubGuides)[number];
export type BookClubGuideId = BookClubGuide["id"];

export function findBookClubGuide(id: unknown): BookClubGuide | undefined {
  if (typeof id !== "string") return undefined;
  return bookClubGuides.find((guide) => guide.id === id);
}

export function isBookClubGuideId(id: string): id is BookClubGuideId {
  return bookClubGuides.some((guide) => guide.id === id);
}
