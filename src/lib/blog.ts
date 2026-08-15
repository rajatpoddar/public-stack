export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  readTime: string
  tags: string[]
  body: { heading: string; text: string }[]
}

export const posts: BlogPost[] = [
  {
    slug: 'nrega-portal-automation',
    title: 'How NREGA portal automation saves block offices hours every day',
    excerpt:
      'Manual data entry on the NREGA portal is one of the biggest time sinks in block offices. Here is what automation actually looks like — and what it is worth.',
    date: '15 Aug 2026',
    readTime: '4 min read',
    tags: ['NREGA', 'Automation', 'Government'],
    body: [
      {
        heading: 'The problem: hours lost to repetitive portal work',
        text: 'Every day, block-level staff sit in front of the NREGA portal doing the same cycle — entering muster roll data, verifying job cards, matching payments, correcting rejected entries. It is slow, boring, and error-prone, and the portal itself does nothing to speed it up. For a busy office, this quietly consumes 2–4 hours a day of someone\u2019s time.',
      },
      {
        heading: 'What automation actually does',
        text: 'A desktop automation bot takes over the repetitive part of the workflow. It fills forms from your data, submits them, reads back the portal\u2019s response, flags anything that needs a human decision, and keeps a clean log of everything it did. The operator supervises instead of typing. The result is the same portal, the same rules, but minutes of work instead of hours — and no more typos that trigger rejection.',
      },
      {
        heading: 'What it is worth',
        text: 'If one employee saves even two hours a day, that is roughly 40 hours a month — about a week of someone\u2019s working time. Across a year that pays for the tool many times over. Offices we work with typically see their daily portal work drop from hours to under half an hour, with rejection rates falling to near zero because entries stop being re-typed by hand.',
      },
      {
        heading: 'Getting started',
        text: 'Start small: pick one repetitive workflow (entry or verification), automate that, measure the time saved for two weeks, then expand. If you would like help scoping this for your office, send us a brief — we reply within 24 hours with a plan and a fixed quote.',
      },
    ],
  },
  {
    slug: 'billing-software-small-business-india',
    title: 'Billing software for small businesses in India: custom vs off-the-shelf',
    excerpt:
      'Your shop has a register, or a generic billing app that does not fit. When does a custom system make sense — and how much should it cost?',
    date: '10 Aug 2026',
    readTime: '5 min read',
    tags: ['SMB', 'Billing', 'India'],
    body: [
      {
        heading: 'The real question is fit, not features',
        text: 'A cable operator, a water-jar distributor, and a sweet shop all "sell things" — but their workflows are completely different. One tracks subscriptions and disconnections, another manages delivery routes and bottle returns, a third needs expiry dates and weight-based pricing. Generic billing software handles the common 20%; the 80% that is specific to your business stays manual, and that is where the time goes.',
      },
      {
        heading: 'When off-the-shelf is the right answer',
        text: 'If your business is simple and a standard product covers it — accept the product\u2019s workflow and use it. Monthly subscription is cheap, updates are handled for you, and there is no build risk. This is the right choice for many businesses, and an honest developer will tell you so.',
      },
      {
        heading: 'When custom wins',
        text: 'Custom software wins when the standard product forces you to change how you run your business: multiple units or branches, delivery and stock tracking tied to billing, staff who are not comfortable with complex screens, or compliance reporting you cannot get out of the box. A custom system is built around your workflow, so adoption is faster and the daily time saving is real.',
      },
      {
        heading: 'What it costs in India',
        text: 'A practical custom billing + stock system for a small business typically starts around ₹1.5 lakh, with simple versions possible below that and ERP-level systems above ₹5 lakh. Compare that with the hours it saves every month and the mistakes it prevents — most owners we work with recover the cost within the first year. Whatever you choose, get a fixed quote with a written scope and 50/50 milestone payments; that keeps both sides safe.',
      },
    ],
  },
  {
    slug: 'days-not-months',
    title: 'Why "days, not months" changes your software project',
    excerpt:
      'Delivery speed is not just convenience — it changes what you can build, how you de-risk it, and what the project costs in the end.',
    date: '5 Aug 2026',
    readTime: '4 min read',
    tags: ['Process', 'Development'],
    body: [
      {
        heading: 'Slow delivery hides a bigger cost',
        text: 'When a software project takes six months, two things happen. First, your requirement changes by the time it ships — what you asked for in month one is often not what you need in month six. Second, you pay for six months of overhead before you see a single screen. The long timeline does not make the product better; it makes it more expensive and more likely to miss.',
      },
      {
        heading: 'Fast delivery is a de-risking tool',
        text: 'A first working build in days means you see the real product while the decision is still fresh. You catch misunderstandings early, adjust scope while changes are cheap, and know within a week whether the developer actually understood your business. By the time you have paid the final milestone, there are no surprises left — you have been using the thing.',
      },
      {
        heading: 'Speed is not the same as rushing',
        text: 'Fast delivery works because it is built on a narrow, well-defined first version — the 20% of features that deliver 80% of the value — with everything else scoped as follow-ups. That is not cutting corners; it is sequencing. Quality standards, testing, and documentation stay the same; what changes is that you are not polishing features nobody asked for.',
      },
      {
        heading: 'How to evaluate a developer',
        text: 'Ask three questions: When will I see the first working version? How do you handle scope changes? Is the price fixed with a written scope? If the answers are vague, walk away. A developer who promises days and delivers a real build is worth more than a team that promises months and disappears into meetings.',
      },
    ],
  },
]
