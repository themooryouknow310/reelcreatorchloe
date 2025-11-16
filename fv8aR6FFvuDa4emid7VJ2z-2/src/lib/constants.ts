export const HOOK_TYPES = {
  contradiction: {
    name: 'Contradiction Hook',
    description: 'Creates cognitive dissonance that demands resolution',
    examples: [
      'I ghosted him… and it saved our relationship',
      'The worst date ever… became my best relationship',
      'I said yes to a second date even though I felt nothing'
    ]
  },
  specificity: {
    name: 'Hyper-Specific Hook',
    description: 'Paint such a specific scenario viewers instantly recognize',
    examples: [
      'If you\'ve ever pretended your phone died to avoid ending a bad date…',
      'When they say \'I\'m 5 minutes away\' but you checked Find My Friends…',
      'That moment when you\'re both reaching for the check…'
    ]
  },
  timeframe: {
    name: 'Time Compression Hook',
    description: 'Dramatic transformation in unexpected timeframe',
    examples: [
      '3 dates in… and I knew I\'d marry them',
      'One message changed my entire dating strategy',
      '48 hours after deleting the apps… this happened'
    ]
  },
  pov: {
    name: 'POV Advice Hook',
    description: 'Present advice as a relatable scenario',
    examples: [
      'POV: You finally learned to spot red flags before the first date',
      'POV: You stopped trying to impress them and they got more interested',
      'POV: Your date checks their phone constantly (here\'s what you do)'
    ]
  },
  question: {
    name: 'Question Hook',
    description: 'Ask a question the video will answer',
    examples: [
      'Why do guys always…?',
      'What\'s the #1 thing that kills attraction?',
      'Are you making this texting mistake?'
    ]
  },
  'pattern-interrupt': {
    name: 'Pattern Interrupt Hook',
    description: 'Something unexpected, loud, or visually jarring',
    examples: [
      'STOP swiping right on everyone',
      'This is why your dates go nowhere',
      'DELETE THESE APPS IF YOU\'RE NOT DOING THIS'
    ]
  },
  'social-proof': {
    name: 'Social Proof Hook',
    description: 'Lead with credibility indicators or results',
    examples: [
      'After matching with 500+ people, here\'s what I learned…',
      'Dating coaches don\'t want you to know this…',
      'The profile that got me 10x more quality matches…'
    ]
  }
};

export const CONTENT_PILLARS = {
  'dating-tips': {
    name: 'Dating Tips & Advice',
    description: 'Profile optimization, first date advice, dating psychology',
    percentage: 30
  },
  'success-stories': {
    name: 'Success Stories',
    description: 'Real couple testimonials, transformation stories',
    percentage: 40
  },
  'ai-features': {
    name: 'AI Features Showcase',
    description: 'RealConnection AI matching intelligence, smart features',
    percentage: 15
  },
  'data-insights': {
    name: 'Data & Insights',
    description: 'Dating behavior insights, trend reports, statistics',
    percentage: 10
  },
  'humor': {
    name: 'Humor & Relatability',
    description: 'POV content, dating struggles, relatable moments',
    percentage: 15
  }
};

export const VIRAL_STRATEGIES = {
  hookTiming: '0.5-3 seconds',
  optimalLength: {
    'quick-tip': '15-30s',
    'story': '45-60s',
    'tutorial': '30-45s',
    'pov': '15-30s',
    'transformation': '30-60s'
  },
  cutFrequency: '2-3 seconds',
  completionRateTarget: '60-70%',
  engagementRateTarget: '5-10%'
};
