export const bookClubGuides = [
  {
    id: "jade-city",
    title: "Jade City Book Club Guide",
    subtitle: "A Book Club & Solo Reading Companion for Fonda Lee’s Jade City",
    question: "What happens when a character’s loyalties are divided?",
    description:
      "Built for readers who have finished Jade City, this 21-page editorial guide examines what loyalty asks of the Kaul family—and of us. Inside, you’ll find two original essays, a close look at Hilo and Wen’s wedding and how Fonda Lee shapes the story, and discussion questions that move through the rest of the novel without reducing complex characters to easy answers.",
    contents: [
      "A flexible 60- to 90-minute session plan for in-person or online groups",
      "Book snapshot and Who’s who in Janloon character refresher",
      "Two essays on loyalty, vows, and craft",
      "Guided discussion questions on loyalty in the rest of the novel and being pulled in three directions",
      "Closing reflections, Keep reading picks, and an ink-friendly printable reader handout",
    ],
    pages: 21,
    cover: "/guides/jade-city-guide-cover.jpg",
    spoiler: "Contains full spoilers for Jade City.",
  },
  {
    id: "jade-war",
    title: "Jade War Book Club Guide",
    subtitle: "A Book Club & Solo Reading Companion for Fonda Lee’s Jade War",
    question: "When does good become gray?",
    secondQuestion:
      "Once you’ve decided a character is a good person, what would it take to change your mind?",
    description:
      "Written for readers who have finished Jade War, this 19-page editorial guide explores how allegiance to the Kaul family quietly shapes the way we judge everyone else in the novel.",
    contents: [
      "A flexible 60- to 90-minute session plan, including a 60-second Quick Essay Recap",
      "Book snapshot and updated Who’s who in Jade War refresher",
      "Original opening essay, “When Good Becomes Gray”",
      "“The Goodness of Others” — five chapter-referenced character studies of Shae, Tar & Mudt, Wen, Ayt Mada, and Maro & Anden, with tailored discussion questions",
      "Closing reflections, Keep reading picks, and an ink-friendly printable reader handout",
    ],
    pages: 19,
    cover: "/guides/jade-war-guide-cover.jpg",
    spoiler: "Contains full spoilers for Jade War.",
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
