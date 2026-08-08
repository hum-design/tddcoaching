/** Full long-form articles for the journal. Keyed by slug. */

export type ArticleBlock =
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "quote"; text: string }
  | { kind: "list"; items: string[] };

export type Article = {
  slug: string;
  title: string;
  category: string;
  read: string;
  excerpt: string;
  description: string;
  tags: string[];
  featuredQuote: string;
  blocks: ArticleBlock[];
};

export const ARTICLES: Article[] = [
  {
    slug: "discipline-problem-clarity-problem",
    title: "You Don't Have a Discipline Problem. You Have a Clarity Problem.",
    category: "Clarity",
    read: "6 min",
    excerpt: "Motivation collapses when the destination is blurry. Here's how to tell the difference.",
    description:
      "Think you lack discipline? Sometimes the real problem is unclear direction. Learn how to distinguish a discipline problem from a clarity problem — and discover what may actually be keeping you stuck.",
    tags: [
      "Clarity",
      "Overthinking",
      "Motivation",
      "Self-Awareness",
      "Personal Growth",
      "Decision Making",
      "Purpose",
    ],
    featuredQuote:
      "Before you demand more discipline from yourself, make sure you know what you're asking yourself to be disciplined toward.",
    blocks: [
      { kind: "p", text: "You make the plan." },
      { kind: "p", text: "You download the planner." },
      { kind: "p", text: "You promise yourself, \u201CThis time I'll actually stick to it.\u201D" },
      { kind: "p", text: "For a few days, everything feels different." },
      {
        kind: "list",
        items: [
          "You wake up early.",
          "You exercise.",
          "You work on your goals.",
          "You stop scrolling.",
          "You finally start that thing you've been postponing.",
        ],
      },
      { kind: "p", text: "And then\u2026 something changes." },
      { kind: "p", text: "You miss one day. Then two. The excitement disappears. The plan starts feeling heavy." },
      { kind: "p", text: "And eventually, you tell yourself: \u201CI just don't have enough discipline.\u201D" },
      { kind: "p", text: "Maybe." },
      { kind: "p", text: "But before you label yourself undisciplined, ask yourself a better question:" },
      { kind: "quote", text: "Do I actually know where I'm going \u2014 and why I want to get there?" },
      { kind: "p", text: "Because sometimes what looks like a discipline problem is actually a clarity problem." },

      { kind: "h2", text: "Discipline becomes difficult when the destination doesn't feel real." },
      { kind: "p", text: "Think about driving somewhere you've never been. If someone tells you: \u201CJust keep driving.\u201D You'll eventually ask: Where?" },
      { kind: "p", text: "You could have the best car. A full tank of fuel. A perfectly organised playlist. And plenty of motivation." },
      { kind: "p", text: "But without knowing the destination, every turn becomes a question. Should I go left? Should I turn back? Is this the right road? How much longer?" },
      { kind: "p", text: "Eventually, you stop driving. Not because your car doesn't work. Because you don't know where you're supposed to be going." },
      { kind: "p", text: "Life can work the same way. You may be working hard. Trying different habits. Starting new routines. Taking courses. Setting goals. Watching motivational videos." },
      { kind: "p", text: "But somewhere underneath all that activity, there may be one unanswered question:" },
      { kind: "quote", text: "What am I actually trying to create?" },

      { kind: "h2", text: "The difference between \u201CI can't\u201D and \u201CI don't know.\u201D" },
      { kind: "p", text: "This distinction matters. A discipline problem sounds like:" },
      {
        kind: "quote",
        text: "I know exactly what I need to do. I genuinely want the result. I've decided this matters to me. But I'm struggling to consistently follow through.",
      },
      { kind: "p", text: "That may require better systems, accountability, environmental design, habit formation, or simply practising consistency." },
      { kind: "p", text: "But a clarity problem sounds different. It sounds like:" },
      {
        kind: "list",
        items: [
          "\u201CI keep setting goals, but I don't know if I actually want them.\u201D",
          "\u201CEveryone tells me I should do this, but I don't know why I'm doing it.\u201D",
          "\u201CI start things and lose interest.\u201D",
          "\u201CI want change, but I don't know what change I actually want.\u201D",
          "\u201CI have too many options.\u201D",
          "\u201CI know what I don't want anymore, but I don't know what I want instead.\u201D",
        ],
      },
      { kind: "p", text: "That's not necessarily laziness. That's internal ambiguity. And ambiguity makes sustained action much harder." },

      { kind: "h2", text: "When motivation keeps collapsing, look underneath it." },
      { kind: "p", text: "Motivation is often treated as something you either have or don't have. But motivation isn't magic. It needs something to move towards." },
      { kind: "p", text: "Imagine trying to climb a staircase when you can't see the floor above you. Every step requires effort. Every step raises another question. \u201CWhy am I doing this?\u201D" },
      { kind: "p", text: "But when the destination becomes meaningful and visible, the same staircase feels different. The effort hasn't necessarily changed. The meaning of the effort has." },
      { kind: "p", text: "That's why you can spend two hours doing something you genuinely care about and barely notice the time \u2014 while struggling to spend twenty minutes on something you believe you \u201Cshould\u201D be doing." },
      { kind: "p", text: "The issue isn't always your ability to act. Sometimes it's your relationship with the outcome." },

      { kind: "h2", text: "Three signs your \u201Cdiscipline problem\u201D might actually be a clarity problem" },

      { kind: "h3", text: "01 \u2014 You keep changing your goals." },
      { kind: "p", text: "One month it's a new career. Then a business. Then another course. Then fitness. Then a completely different direction." },
      { kind: "p", text: "You aren't necessarily incapable of commitment. You may simply be searching. Your mind is trying different possible futures because it hasn't found one that feels clear enough to commit to." },
      { kind: "p", text: "Constantly changing direction is often a signal worth investigating \u2014 not a character flaw to punish." },

      { kind: "h3", text: "02 \u2014 You are extremely productive, but strangely unfulfilled." },
      { kind: "p", text: "This one is easy to miss. You aren't lazy. You're busy. Very busy." },
      { kind: "p", text: "You answer messages. Complete tasks. Attend meetings. Learn new things. Help everyone around you. Tick things off your list." },
      { kind: "p", text: "And yet, at the end of the day, something feels wrong. You think: \u201CI'm doing so much. Why does it feel like I'm getting nowhere?\u201D" },
      { kind: "p", text: "Because movement isn't always progress. You can move very quickly in the wrong direction." },
      { kind: "p", text: "Clarity helps you distinguish between:" },
      {
        kind: "list",
        items: [
          "What is urgent.",
          "What is expected.",
          "What you're capable of doing.",
          "And what actually matters to you.",
        ],
      },

      { kind: "h3", text: "03 \u2014 You know what you \u201Cshould\u201D do, but you keep resisting it." },
      {
        kind: "list",
        items: [
          "\u201CI should exercise.\u201D",
          "\u201CI should start my business.\u201D",
          "\u201CI should leave this relationship.\u201D",
          "\u201CI should study more.\u201D",
          "\u201CI should wake up earlier.\u201D",
          "\u201CI should finally take care of myself.\u201D",
        ],
      },
      { kind: "p", text: "Notice the word. Should." },
      { kind: "p", text: "Sometimes \u201Cshould\u201D is useful. Sometimes it is a borrowed expectation wearing the clothes of a personal goal." },
      { kind: "p", text: "Ask yourself: if nobody was watching, judging, comparing, or expecting anything from me \u2014 would I still choose this? The answer may surprise you." },

      { kind: "h2", text: "But here's the uncomfortable part." },
      { kind: "p", text: "Clarity doesn't mean you'll suddenly become perfectly disciplined. That's another trap." },
      { kind: "p", text: "You can be completely clear about what you want and still procrastinate. You can know your destination and still take the wrong turn. You can genuinely care about something and still struggle with consistency. That's normal." },
      { kind: "quote", text: "Clarity isn't a substitute for discipline. It gives discipline somewhere meaningful to go." },
      { kind: "p", text: "You still need systems. You still need boundaries. You still need repetition. You still need to do the boring things when you don't feel motivated." },
      { kind: "p", text: "But it's much easier to build consistency around something you've consciously chosen than something you've inherited from everyone around you." },

      { kind: "h2", text: "Try this before you create another goal." },
      { kind: "p", text: "Take ten quiet minutes. Put your phone away. And finish these five sentences honestly:" },
      {
        kind: "list",
        items: [
          "What I say I want is\u2026",
          "What I actually want is\u2026",
          "If I stopped trying to impress anyone, I would\u2026",
          "The thing I keep avoiding because I don't know what to choose is\u2026",
          "If I were certain about my direction, the next step I would take is\u2026",
        ],
      },
      { kind: "p", text: "Don't try to make the answers impressive. Make them true." },
      { kind: "p", text: "Sometimes clarity doesn't arrive as a dramatic revelation. Sometimes it starts with admitting: \u201CThis isn't what I want anymore.\u201D And that's clarity too." },

      { kind: "h2", text: "You don't need another productivity system." },
      { kind: "p", text: "Maybe you don't need another planner. Another morning routine. Another motivational video. Another five-step productivity hack." },
      { kind: "p", text: "Maybe you need to pause long enough to ask: \u201CWhat am I actually building my life around?\u201D" },
      { kind: "p", text: "Because when the destination becomes clearer, decisions become easier. When decisions become easier, action becomes lighter. And when action becomes consistent, transformation becomes possible." },
      { kind: "p", text: "Not overnight. Not magically. But deliberately." },
      { kind: "p", text: "The real question isn't: \u201CWhy can't I be more disciplined?\u201D Try asking:" },
      { kind: "quote", text: "What am I asking myself to stay committed to \u2014 and have I actually chosen it?" },
      { kind: "p", text: "That question can change the conversation completely. Because sometimes the person who keeps \u201Cfailing to follow through\u201D isn't broken. They're simply trying to build a life without a clear enough direction." },
      { kind: "p", text: "And before you demand more discipline from yourself\u2026 you may need to discover what is actually worth your discipline." },

      { kind: "h2", text: "A final reflection" },
      { kind: "p", text: "If you have been telling yourself \u201CI'm lazy,\u201D \u201CI'm inconsistent,\u201D \u201CI lack discipline,\u201D for a long time, pause before making that your identity." },
      { kind: "p", text: "Look underneath the behaviour. There may be a clearer question waiting there." },
      { kind: "p", text: "What do I actually want? And perhaps more importantly: why?" },
      { kind: "p", text: "Because sometimes the first step toward moving forward isn't pushing yourself harder. It's finally seeing where you want to go." },
    ],
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}
