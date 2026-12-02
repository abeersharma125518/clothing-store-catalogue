export const contactTopics = [
  "Order support",
  "Sizing & fit",
  "Returns & exchanges",
  "Press & collaborations",
  "Something else",
] as const;

export type ContactTopic = (typeof contactTopics)[number];
