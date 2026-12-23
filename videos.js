// YouTube episodes. To add one, copy a block and fill it in; order doesn't matter.
// The newest date automatically leads the Videos page and the homepage "Latest video" section.
//   id:    the code at the end of the YouTube link
//   topic: optional related page on this site
//   question, answer: optional; shown above the player on the Videos page
const videos = [
  {
    id: "pbrYuSSBaJc",
    date: "2026-12-22",
    title: "California Prop 19 Explained: Take Your Property Tax Base With You After 55",
    description:
      "How longtime California homeowners 55 and older can move their property tax base to a new home. It's your tax base, not your tax bill, and only if you qualify and file the claim.",
    question: "Can you transfer your property tax base in California after 55?",
    answer:
      "Often, yes. Prop 19 lets eligible California homeowners 55 and older move their tax base to a new home. It's your tax base, not your tax bill, and only if you qualify and file the claim.",
    topic: { url: "/prop-19/", label: "Read the full Prop 19 guide" },
  },
  {
    id: "TsuwQm_NQN8",
    date: "2026-12-14",
    title: "Selling Your LA Home After Decades? Meet Alex Padilla",
    description: "Alex Padilla introduces the What's Happening in LA video series.",
  },
];

module.exports = videos.sort((a, b) => b.date.localeCompare(a.date));
