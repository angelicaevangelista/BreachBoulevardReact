export const faqGroups = [
  {
    title: 'Getting started',
    items: [
      [
        'Do I need experience?',
        'No. Start with a beginner lab and use the hints whenever you need them. Curiosity is a great first step.',
      ],
      [
        'How do I get access?',
        'Choose Get Started and sign in with Google or a confirmed email account. Then enter the course access code shared by your administrator.',
      ],
      [
        'My access code is not working. What now?',
        'Codes are case-sensitive and can expire. Check the capital letters first, then ask your administrator for a new code or an extension.',
      ],
    ],
  },
  {
    title: 'Labs and missions',
    items: [
      [
        'Are these real attacks?',
        'The guided practice labs simulate vulnerable behavior using fictional data. They’re a controlled place to learn how weaknesses work and how to fix them.',
      ],
      [
        'What is the difference between guided labs and CTFs?',
        'Guided labs teach one weakness at a time and end with a lesson. In a CTF, you recover a hidden flag and submit it to finish the challenge.',
      ],
      [
        'What is Fix-it mode?',
        'After you break a supported lab, you repair the code behind it. Your fix is checked against the attack and a normal sign-in. It starts with the SQL injection lab.',
      ],
      [
        'Can I try these techniques on other websites?',
        'Only where you have clear permission. Testing systems without permission can be illegal, even when you mean well.',
      ],
    ],
  },
  {
    title: 'Your account',
    items: [
      [
        'Will my progress be saved?',
        'Yes. When you sign in, completed guided labs are saved to your account so you can return to your learning path.',
      ],
      [
        'How do streaks work?',
        'Finish a guided lab or submit a CTF flag to count the day. Replays count too. Missing a day resets your current streak, but your best streak stays.',
      ],
      [
        'Is Honey a real AI?',
        'Honey follows prepared conversations and guided hints. That keeps her help focused on the lab in front of you.',
      ],
    ],
  },
];
const all = faqGroups.flatMap((group) => group.items);
export const homeFaqs = [
  'Do I need experience?',
  'Are these real attacks?',
  'Will my progress be saved?',
  'How do I get access?',
].map((question) => all.find((item) => item[0] === question));
