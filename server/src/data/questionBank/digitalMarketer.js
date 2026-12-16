// ============================================================================
// CAREERPATH QUESTION BANK: DIGITAL MARKETER (30 Questions: 10 Easy, 10 Medium, 10 Hard)
// Fictional E-Commerce Company: CareerPath
// ============================================================================

export const digitalMarketerQuestions = [
  // --------------------------------------------------------------------------
  // LEVEL 1: EASY (BEGINNER) - 10 QUESTIONS
  // Focus: Marketing fundamentals, SEO basics, organic vs paid traffic, CTR calculation
  // --------------------------------------------------------------------------
  {
    id: 'dm-l1-q1',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 1,
    title: 'Organic vs Paid Traffic',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Website visitors arrive through different channels: some click free search results (organic), while others click sponsored ads the company paid for (paid).',
      keyTerms: [
        { term: 'Organic Traffic', definition: 'Visitors who discover your website through unpaid search results, social posts, or direct word-of-mouth.' },
        { term: 'Paid Traffic', definition: 'Visitors who click on advertisements where the business pays for impressions or clicks (e.g. Google Ads, Instagram Sponsored).' }
      ],
      realWorldExample: 'A customer searches Google for "best gaming laptops 2026" and clicks the top search result for CareerPath.',
      whatYouWillDo: 'Identify the difference between organic and paid marketing channels.',
      microExample: 'Free search ranking = Organic; "Sponsored" tag with fee = Paid.'
    },
    instruction: 'A customer searches Google for "wireless earbuds under ₹2,000" and clicks on CareerPath\'s regular, unpaid search result. What type of traffic is this?',
    options: [
      {
        id: 'opt-a',
        text: 'Organic Search traffic',
        isCorrect: true,
        explanation: 'Correct! Traffic arriving from standard unpaid search engine rankings earned through good content and SEO is classified as Organic Search.',
        skillPoints: { 'Marketing Channels': 100, 'Traffic Analysis': 95 }
      },
      {
        id: 'opt-b',
        text: 'Paid Sponsored advertisement',
        isCorrect: false,
        explanation: 'Paid traffic requires purchasing ad placement through auction platforms like Google Ads.',
        skillPoints: { 'Marketing Channels': 15 }
      },
      {
        id: 'opt-c',
        text: 'Direct Radio broadcast',
        isCorrect: false,
        explanation: 'Clicking a link in a web search engine is digital search traffic, not traditional radio.',
        skillPoints: { 'Marketing Channels': 5 }
      },
      {
        id: 'opt-d',
        text: 'Illegal hacker traffic',
        isCorrect: false,
        explanation: 'Regular search engine discovery is completely normal, desirable customer behavior.',
        skillPoints: { 'Marketing Channels': 5 }
      }
    ],
    hint: 'Think about whether CareerPath paid Google for that specific click.',
    explanation: 'Organic traffic represents sustainable, unpaid brand discovery driven by Search Engine Optimization (SEO) and high-quality product pages.',
    skillsAssessed: ['Marketing Channels', 'Traffic Analysis']
  },
  {
    id: 'dm-l1-q2',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 2,
    title: 'SEO Basics: Product Page Title Tags',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Search Engine Optimization (SEO) helps Google understand what your product is so it ranks high when customers search for it.',
      keyTerms: [
        { term: 'Title Tag', definition: 'The clickable headline that appears in Google search engine results pages (SERPs).' },
        { term: 'Keyword', definition: 'The search terms customers type into Google when looking for products.' }
      ],
      realWorldExample: 'CareerPath sells the "SonicPro Wireless ANC Headphones".',
      whatYouWillDo: 'Select the best SEO-optimized title tag for the product page.',
      microExample: 'Brand + Specific Product + Key Feature + Store Name.'
    },
    instruction: 'Which title tag is best optimized for search engines and potential buyers searching for wireless headphones on CareerPath?',
    options: [
      {
        id: 'opt-a',
        text: 'SonicPro Wireless Noise-Cancelling Headphones (Bluetooth 5.3) | CareerPath',
        isCorrect: true,
        explanation: 'Spot on! It includes the specific product model, core search keywords ("Wireless Noise-Cancelling Headphones", "Bluetooth 5.3"), and the store brand.',
        skillPoints: { 'SEO Strategy': 100, 'On-Page SEO': 95 }
      },
      {
        id: 'opt-b',
        text: 'Click here right now please please please please',
        isCorrect: false,
        explanation: 'Desperate clickbait without keywords will rank poorly on Google and turns off real buyers.',
        skillPoints: { 'SEO Strategy': 10 }
      },
      {
        id: 'opt-c',
        text: 'Page 4928174.html',
        isCorrect: false,
        explanation: 'A raw filename provides zero keyword relevance to search engines or humans.',
        skillPoints: { 'SEO Strategy': 5 }
      },
      {
        id: 'opt-d',
        text: 'Electronics Electronics Electronics Electronics Electronics',
        isCorrect: false,
        explanation: 'Keyword stuffing is penalized by search engines and looks spammy.',
        skillPoints: { 'SEO Strategy': 15 }
      }
    ],
    hint: 'Look for the title that clearly states the product brand, key features/specs, and the website name.',
    explanation: 'Effective title tags balance high-intent search keywords with compelling, readable copy for human click-throughs.',
    skillsAssessed: ['SEO Strategy', 'On-Page SEO']
  },
  {
    id: 'dm-l1-q3',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 3,
    title: 'Numerical: Calculating Click-Through Rate (CTR)',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Click-Through Rate (CTR) measures the percentage of people who clicked your advertisement after seeing it on their feed.',
      keyTerms: [
        { term: 'Impression', definition: 'Every time an ad is displayed on a user’s screen.' },
        { term: 'CTR Formula', definition: '(Total Clicks ÷ Total Impressions) × 100%' }
      ],
      realWorldExample: 'CareerPath displays an Instagram ad for smartwatch accessories to 10,000 users. 400 people click through to the store.',
      whatYouWillDo: 'Calculate the Click-Through Rate (CTR).',
      microExample: '400 clicks ÷ 10,000 impressions = 0.04 = 4.0% CTR.'
    },
    instruction: 'CareerPath\'s Instagram ad for gaming laptops was shown 10,000 times (impressions) and generated 400 clicks. What was the Click-Through Rate (CTR)?',
    options: [
      {
        id: 'opt-a',
        text: '4.0% (400 clicks ÷ 10,000 impressions × 100%)',
        isCorrect: true,
        explanation: 'Correct! 400 / 10,000 = 0.04 or 4.0% CTR. In e-commerce social advertising, a 4.0% CTR is well above the average 1.5–2% benchmark.',
        skillPoints: { 'Marketing Math': 100, 'Campaign Performance': 95 }
      },
      {
        id: 'opt-b',
        text: '40%',
        isCorrect: false,
        explanation: 'Off by a factor of 10. 400 divided by 10,000 is 4%, not 40%.',
        skillPoints: { 'Marketing Math': 20 }
      },
      {
        id: 'opt-c',
        text: '0.4%',
        isCorrect: false,
        explanation: '0.4% would be 40 clicks out of 10,000.',
        skillPoints: { 'Marketing Math': 20 }
      },
      {
        id: 'opt-d',
        text: '400%',
        isCorrect: false,
        explanation: 'Clicks cannot exceed total impressions.',
        skillPoints: { 'Marketing Math': 10 }
      }
    ],
    hint: 'Divide the number of clicks (400) by impressions (10,000) and multiply by 100.',
    explanation: 'CTR is a primary diagnostic metric: high CTR signals compelling ad creative and strong audience targeting.',
    skillsAssessed: ['Marketing Math', 'Campaign Performance']
  },
  {
    id: 'dm-l1-q4',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 4,
    title: 'Audience Targeting: Selling Mechanical Keyboards',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Digital ads let you show promotions strictly to people interested in your specific niche rather than wasting money on the general public.',
      keyTerms: [
        { term: 'Target Audience', definition: 'The specific demographic and interest group most likely to buy your product.' },
        { term: 'Interest Targeting', definition: 'Selecting user hobbies and interests (e.g., PC Gaming, Mechanical Keyboards).' }
      ],
      realWorldExample: 'CareerPath launches a high-end RGB Mechanical Gaming Keyboard for ₹4,999.',
      whatYouWillDo: 'Choose the most relevant audience interest profile for the campaign.',
      microExample: 'Target: Gamers, PC builders, software coders; Not: Antique knitting enthusiasts.'
    },
    instruction: 'Which audience interest profile should you target with Meta/Instagram ads to promote CareerPath\'s new RGB Mechanical Gaming Keyboard?',
    options: [
      {
        id: 'opt-a',
        text: 'Users aged 18–35 interested in PC Gaming, Esports, Mechanical Keyboards, and Custom PC Building',
        isCorrect: true,
        explanation: 'Spot on! This audience matches the exact customer profile passionate about ergonomic and RGB gaming peripherals.',
        skillPoints: { 'Audience Targeting': 100, 'Campaign Strategy': 95 }
      },
      {
        id: 'opt-b',
        text: 'Users aged 70+ interested exclusively in antique gardening tools and classical ballroom dancing',
        isCorrect: false,
        explanation: 'Mismatched audience: very few would be interested in high-performance RGB mechanical gaming hardware.',
        skillPoints: { 'Audience Targeting': 10 }
      },
      {
        id: 'opt-c',
        text: 'Target every single human being on Earth with no filters at all',
        isCorrect: false,
        explanation: 'Broad untargeted ads burn marketing budget rapidly on people with zero buying interest.',
        skillPoints: { 'Audience Targeting': 15 }
      },
      {
        id: 'opt-d',
        text: 'Only people who do not own any computers or electricity',
        isCorrect: false,
        explanation: 'People without computers cannot use a computer keyboard.',
        skillPoints: { 'Audience Targeting': 5 }
      }
    ],
    hint: 'Who actually uses and gets excited about mechanical gaming keyboards?',
    explanation: 'Precision interest targeting maximizes relevance, lowers advertising cost per click, and increases purchase intent.',
    skillsAssessed: ['Audience Targeting', 'Campaign Strategy']
  },
  {
    id: 'dm-l1-q5',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 5,
    title: 'Match Marketing Channels to Objectives',
    type: 'matching',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Different marketing channels excel at different phases of the customer journey, from awareness to immediate purchase.',
      keyTerms: [
        { term: 'Search Ads (Intent-Based)', definition: 'Targeting users who are actively searching for a specific product right now.' },
        { term: 'Social Media Ads (Discovery)', definition: 'Introducing exciting new products to users while they browse their feeds.' },
        { term: 'Email Marketing (Retention)', definition: 'Re-engaging past customers with personalized discounts and updates.' }
      ],
      realWorldExample: 'CareerPath uses Google Search for high-intent shoppers and Instagram Reels for viral gadget discovery.',
      whatYouWillDo: 'Match each channel to its primary operational strength.',
      microExample: 'Google Search = High Intent; Email = Retention.'
    },
    instruction: 'Match each digital marketing channel with its greatest strategic advantage for CareerPath:',
    matchingPairs: [
      { id: 'c1', left: 'Google Search Ads', right: 'Captures high-intent shoppers actively searching to buy right now' },
      { id: 'c2', left: 'Instagram / TikTok Ads', right: 'Visual product discovery and impulse buys through short-form video demo reels' },
      { id: 'c3', left: 'Email Newsletters', right: 'Cost-effective retention to re-engage existing customers with VIP loyalty sales' }
    ],
    hint: 'Search is intent; Social is discovery; Email is retention.',
    explanation: 'A balanced marketing mix leverages each channel’s unique position across the customer acquisition funnel.',
    skillsAssessed: ['Channel Strategy', 'Marketing Funnel']
  },
  {
    id: 'dm-l1-q6',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 6,
    title: 'True or False: Landing Page Alignment',
    type: 'true-false',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'When an ad promises a 50% discount on headphones, clicking the ad MUST take the user directly to those headphones—not the generic homepage or kitchen appliances.',
      keyTerms: [
        { term: 'Message Match', definition: 'Ensuring the ad headline, image, and offer match the landing page content exactly.' },
        { term: 'Bounce Rate', definition: 'The percentage of visitors who leave immediately after clicking a link because of disappointment or confusion.' }
      ],
      realWorldExample: 'A customer clicks an ad for "Noise-Cancelling Headphones ₹1,999" and is dumped on a page selling hair dryers.',
      whatYouWillDo: 'Evaluate whether sending all ads to the generic homepage is good marketing practice.',
      microExample: 'Ad for Earbuds -> Goes straight to Earbuds page (High conversion).'
    },
    instruction: 'Statement: "If CareerPath runs an ad for a specific wireless mouse, it is best practice to send users to the generic homepage and make them search for the mouse themselves."',
    options: [
      {
        id: 'opt-true',
        text: 'True',
        isCorrect: false,
        explanation: 'False! Making users hunt for the advertised product causes frustration, immediate page bounces, and wasted ad spend.',
        skillPoints: { 'Landing Page UX': 10 }
      },
      {
        id: 'opt-false',
        text: 'False',
        isCorrect: true,
        explanation: 'Correct! Great marketers maintain strong "Message Match"—sending the click directly to the exact product page with the advertised price and offer.',
        skillPoints: { 'Landing Page UX': 100, 'Conversion Optimization': 95 }
      }
    ],
    hint: 'If you clicked an ad for a discount mouse, would you want to search the entire store to find it again?',
    explanation: 'Direct landing page alignment minimizes friction and dramatically increases conversion rates from paid ad campaigns.',
    skillsAssessed: ['Landing Page UX', 'Conversion Optimization']
  },
  {
    id: 'dm-l1-q7',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 7,
    title: 'Ad Copywriting: Crafting High-Converting Headlines',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Compelling ad copy highlights benefits (what the product does for the user) rather than just dry technical specifications.',
      keyTerms: [
        { term: 'Benefit-Driven Copy', definition: 'Focusing on the emotional and practical improvement to the user’s life.' },
        { term: 'Social Proof', definition: 'Demonstrating that other real customers love the product (e.g. 4.8-star rating, 10,000+ happy buyers).' }
      ],
      realWorldExample: 'Selling noise-cancelling headphones for students studying in noisy dorm rooms or cafes.',
      whatYouWillDo: 'Choose the most persuasive benefit-driven ad copy.',
      microExample: 'Benefit: "Block Out Distractions & Study in Silence" vs Feature: "Has 40mm Neodymium Magnets".'
    },
    instruction: 'Which ad copy headline and hook is most compelling for CareerPath’s Noise-Cancelling Headphones aimed at college students?',
    options: [
      {
        id: 'opt-a',
        text: '"Study Anywhere in Pure Silence. 🎧 Block 95% of cafe noise with 40-hr battery life. Rated 4.9★ by 5,000+ students. Shop 25% Off Today!"',
        isCorrect: true,
        explanation: 'Spot on! It highlights a clear user benefit (pure silence for studying), provides social proof (4.9★ rating), and gives a clear discount CTA.',
        skillPoints: { 'Copywriting': 100, 'Persuasion Strategy': 95 }
      },
      {
        id: 'opt-b',
        text: '"This device contains plastic, wires, and screws manufactured in a facility."',
        isCorrect: false,
        explanation: 'Boring factual specifications with zero emotional appeal or user benefits.',
        skillPoints: { 'Copywriting': 10 }
      },
      {
        id: 'opt-c',
        text: '"BUY THIS NOW OR ELSE WE WILL BE SAD"',
        isCorrect: false,
        explanation: 'Guilt-tripping copy is unprofessional and repulsive to prospective customers.',
        skillPoints: { 'Copywriting': 5 }
      },
      {
        id: 'opt-d',
        text: '"We do not know what these are, please buy one and tell us."',
        isCorrect: false,
        explanation: 'Demonstrates zero brand credibility.',
        skillPoints: { 'Copywriting': 5 }
      }
    ],
    hint: 'Look for the copy that combines customer benefits, social proof, and a clear call to action.',
    explanation: 'Benefit-driven copywriting backed by social proof consistently outperforms sterile technical feature lists.',
    skillsAssessed: ['Copywriting', 'Persuasion Strategy']
  },
  {
    id: 'dm-l1-q8',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 8,
    title: 'Ordering: Launching a Digital Ad Campaign',
    type: 'ordering',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Professional marketing campaigns follow a structured sequence to ensure budgets are spent responsibly and tracked accurately.',
      keyTerms: [
        { term: 'Tracking Pixel', definition: 'A code snippet on the website that reports completed purchases back to ad platforms (e.g. Meta Pixel).' },
        { term: 'Creative Assets', definition: 'The images, videos, and headlines used in the advertisements.' }
      ],
      realWorldExample: 'CareerPath plans the Mega Festive Flash Sale campaign launch.',
      whatYouWillDo: 'Arrange the campaign launch steps in the proper chronological order.',
      microExample: 'Objective -> Audience -> Creative & Tracking -> Launch -> Optimize.'
    },
    instruction: 'Arrange these five steps of launching a CareerPath paid advertising campaign in the proper chronological order:',
    orderingItems: [
      { id: 's1', text: 'Define campaign goal and key metric (e.g., Target: 1,000 headphone sales at ₹500 CPA)', correctOrder: 1 },
      { id: 's2', text: 'Select target audience parameters (demographics, location, tech interests)', correctOrder: 2 },
      { id: 's3', text: 'Design ad creatives (photos, videos, compelling benefit copy) and install tracking pixels', correctOrder: 3 },
      { id: 's4', text: 'Launch campaign with allocated budget and set daily spending caps', correctOrder: 4 },
      { id: 's5', text: 'Monitor analytics daily, pause low-performing ads, and scale winning creatives', correctOrder: 5 }
    ],
    hint: 'Always establish goals first, design creatives before launch, and optimize post-launch.',
    explanation: 'Following this disciplined workflow guarantees that ad dollars are tracked accurately and optimized toward high-converting creatives.',
    skillsAssessed: ['Campaign Operations', 'Digital Workflow']
  },
  {
    id: 'dm-l1-q9',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 9,
    title: 'Workplace Decision: Responding to Underperforming Ads',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'Not every advertisement is a winner. Great marketers monitor campaigns closely and make fast, data-driven budget adjustments.',
      keyTerms: [
        { term: 'Ad Fatigue', definition: 'When an audience has seen an ad too many times and stops clicking.' },
        { term: 'A/B Creative Testing', definition: 'Running two different images or headlines side-by-side to see which wins.' }
      ],
      realWorldExample: 'An ad for wireless earbuds has spent ₹10,000 over 4 days, but generated zero sales and has an unacceptably low 0.2% CTR.',
      whatYouWillDo: 'Decide the best marketing response to cut losses and find a winning angle.',
      microExample: 'Pause the failing ad; test new hooks and creatives.'
    },
    instruction: 'Ad Creative A has spent ₹10,000 with 0 sales and a 0.2% CTR, while Ad Creative B has generated 25 sales with a 3.8% CTR. What should the marketer do?',
    options: [
      {
        id: 'opt-a',
        text: 'Pause Ad Creative A immediately to stop burning money, and shift the remaining budget into Ad Creative B while testing fresh variations',
        isCorrect: true,
        explanation: 'Spot on! Cut losing ads quickly and reallocate budget into proven winners to maximize return on investment (ROI).',
        skillPoints: { 'Budget Management': 100, 'Campaign Optimization': 95 }
      },
      {
        id: 'opt-b',
        text: 'Pour all remaining company money into Creative A and pray harder',
        isCorrect: false,
        explanation: 'Pouring budget into failing ads burns cash with zero data justification.',
        skillPoints: { 'Budget Management': 10 }
      },
      {
        id: 'opt-c',
        text: 'Turn off all computers in the marketing department and go home',
        isCorrect: false,
        explanation: 'Unprofessional abandonment of duties.',
        skillPoints: { 'Budget Management': 5 }
      },
      {
        id: 'opt-d',
        text: 'Double product prices so the zero sales make more money',
        isCorrect: false,
        explanation: 'Zero sales multiplied by any price is still zero revenue.',
        skillPoints: { 'Budget Management': 10 }
      }
    ],
    hint: 'Pause the failing ad that generates no sales, and scale the winning ad.',
    explanation: 'Fast pruning of low-performing ad creative protects profitability and channels budget into high-performing customer acquisition.',
    skillsAssessed: ['Budget Management', 'Campaign Optimization']
  },
  {
    id: 'dm-l1-q10',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 10,
    title: 'Numerical: Calculating Cost Per Click (CPC)',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Cost Per Click (CPC) measures how much money the business spends on average for each visitor who clicks an ad.',
      keyTerms: [
        { term: 'CPC Formula', definition: 'Total Ad Spend ÷ Total Clicks Received.' }
      ],
      realWorldExample: 'CareerPath spends ₹5,000 on Google Search ads for "best smartphone chargers" and receives 500 clicks.',
      whatYouWillDo: 'Calculate the Cost Per Click (CPC).',
      microExample: '₹5,000 spend ÷ 500 clicks = ₹10 per click.'
    },
    instruction: 'CareerPath spent ₹5,000 on a Google Search ad campaign and received 500 website visitors (clicks). What was the Cost Per Click (CPC)?',
    options: [
      {
        id: 'opt-a',
        text: '₹10 per click (₹5,000 spend ÷ 500 clicks)',
        isCorrect: true,
        explanation: 'Correct! ₹5,000 total ad spend divided by 500 clicks equals ₹10 per visitor.',
        skillPoints: { 'Marketing Math': 100, 'CPC Analysis': 95 }
      },
      {
        id: 'opt-b',
        text: '₹100 per click',
        isCorrect: false,
        explanation: 'Off by a factor of 10. 5,000 / 500 = 10, not 100.',
        skillPoints: { 'Marketing Math': 20 }
      },
      {
        id: 'opt-c',
        text: '₹1 per click',
        isCorrect: false,
        explanation: '₹1 per click would mean 5,000 clicks for ₹5,000 spend.',
        skillPoints: { 'Marketing Math': 20 }
      },
      {
        id: 'opt-d',
        text: '₹2,500 per click',
        isCorrect: false,
        explanation: 'Incorrect calculation.',
        skillPoints: { 'Marketing Math': 10 }
      }
    ],
    hint: 'Divide the total spend (₹5,000) by the number of clicks (500).',
    explanation: 'CPC informs profitability: if you pay ₹10 per click and 5% of visitors buy a ₹1,000 item, your customer acquisition economics are strong.',
    skillsAssessed: ['Marketing Math', 'CPC Analysis']
  },

  // --------------------------------------------------------------------------
  // LEVEL 2: MEDIUM (INTERMEDIATE) - 10 QUESTIONS
  // Focus: ROAS, Conversion Rates, Abandoned Cart email flows, A/B testing ad creative
  // --------------------------------------------------------------------------
  {
    id: 'dm-l2-q1',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 1,
    title: 'Return on Ad Spend (ROAS) Calculation',
    type: 'numerical',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Return on Ad Spend (ROAS) tells a business how many dollars in revenue are generated for every single dollar spent on advertising.',
      keyTerms: [
        { term: 'ROAS Formula', definition: 'Total Revenue Generated ÷ Total Ad Spend.' },
        { term: 'Breakeven ROAS', definition: 'The minimum ROAS needed to cover product cost and marketing spend.' }
      ],
      realWorldExample: 'CareerPath spends ₹1,00,000 on Diwali Facebook ads and generates ₹4,50,000 in tracked order revenue.',
      whatYouWillDo: 'Calculate the campaign ROAS.',
      microExample: '₹4,50,000 revenue ÷ ₹1,00,000 spend = 4.5x ROAS (or 450%).'
    },
    instruction: 'CareerPath invested ₹1,00,000 in a Diwali promotional ad campaign and generated ₹4,50,000 in verified sales. What was the Return on Ad Spend (ROAS)?',
    options: [
      {
        id: 'opt-a',
        text: '4.5x ROAS (or 450% Return: ₹4.50 earned for every ₹1.00 spent)',
        isCorrect: true,
        explanation: 'Spot on! ₹4,50,00,000 / ₹1,00,000 = 4.5x ROAS. A 4.5x return is highly profitable for consumer electronics e-commerce.',
        skillPoints: { 'ROAS Mastery': 100, 'Financial Marketing': 95 }
      },
      {
        id: 'opt-b',
        text: '0.45x ROAS (Losing 55% of your money)',
        isCorrect: false,
        explanation: 'Revenue was 4.5 times larger than spend, not a fraction of it.',
        skillPoints: { 'ROAS Mastery': 20 }
      },
      {
        id: 'opt-c',
        text: '45x ROAS',
        isCorrect: false,
        explanation: 'Off by a factor of 10.',
        skillPoints: { 'ROAS Mastery': 20 }
      },
      {
        id: 'opt-d',
        text: '1.0x ROAS (Exactly breaking even)',
        isCorrect: false,
        explanation: 'Revenue significantly exceeded spend.',
        skillPoints: { 'ROAS Mastery': 15 }
      }
    ],
    hint: 'Divide total revenue (4,50,000) by total ad spend (1,00,000).',
    explanation: 'ROAS is the primary scorecard metric for performance marketing teams to evaluate channel efficiency.',
    skillsAssessed: ['ROAS Mastery', 'Financial Marketing']
  },
  {
    id: 'dm-l2-q2',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 2,
    title: 'Automated Abandoned Cart Email Sequence',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Around 70% of shoppers leave items in their cart without buying. Automated email drip sequences recover up to 15-20% of these lost sales.',
      keyTerms: [
        { term: 'Abandoned Cart Email', definition: 'A triggered email sent automatically when a user adds items to cart and exits without purchasing.' },
        { term: 'Timing Cadence', definition: 'Sending the first reminder within 1 to 3 hours while purchase intent is still fresh in memory.' }
      ],
      realWorldExample: 'A customer adds a laptop to cart at 2:00 PM, gets interrupted by a phone call, and forgets.',
      whatYouWillDo: 'Identify the most effective timing and message structure for the recovery email.',
      microExample: '1 hour later: Friendly reminder + photo of item + 1-click resume checkout link.'
    },
    instruction: 'What is the most effective best practice for CareerPath\'s automated abandoned cart recovery email workflow?',
    options: [
      {
        id: 'opt-a',
        text: 'Send a friendly reminder 1–2 hours after abandonment showing the exact product image with a direct "Resume Your Cart" link and customer review ratings',
        isCorrect: true,
        explanation: 'Correct! Timely reminders within 1–2 hours capture shoppers while purchase intent is high, recovering significant abandoned revenue.',
        skillPoints: { 'Email Automation': 100, 'Lifecycle Marketing': 95 }
      },
      {
        id: 'opt-b',
        text: 'Wait 3 years before sending an angry email demanding they explain themselves',
        isCorrect: false,
        explanation: 'Waiting years is useless, and aggressive emails alienate customers.',
        skillPoints: { 'Email Automation': 5 }
      },
      {
        id: 'opt-c',
        text: 'Send 500 emails in the first 10 minutes until their inbox crashes',
        isCorrect: false,
        explanation: 'Spamming triggers immediate spam complaints and gets domain email servers blacklisted.',
        skillPoints: { 'Email Automation': 5 }
      },
      {
        id: 'opt-d',
        text: 'Never send emails because customers hate buying electronics',
        isCorrect: false,
        explanation: 'Abandoned cart emails have the highest open and conversion rates in e-commerce.',
        skillPoints: { 'Email Automation': 10 }
      }
    ],
    hint: 'Think about timing (1-2 hours) and showing the exact item with a direct link to resume checkout.',
    explanation: 'Automated email sequences provide automated, zero-marginal-cost revenue recovery for e-commerce brands.',
    skillsAssessed: ['Email Automation', 'Lifecycle Marketing']
  },
  {
    id: 'dm-l2-q3',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 3,
    title: 'Match Google Ads Keyword Match Types',
    type: 'matching',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Google Ads allows advertisers to control how closely a customer\'s search query must match their keyword using match types.',
      keyTerms: [
        { term: 'Exact Match [keyword]', definition: 'Triggers ads only when query matches the exact meaning or close variant.' },
        { term: 'Phrase Match "keyword"', definition: 'Triggers ads when the query includes the meaning of the keyword phrase.' },
        { term: 'Broad Match keyword', definition: 'Triggers ads on related searches, synonyms, and variations.' }
      ],
      realWorldExample: 'CareerPath bids on keywords for Bluetooth headphones.',
      whatYouWillDo: 'Match each keyword match type with its targeting behavior.',
      microExample: '[smartwatch] = exact only; "smartwatch" = phrase; smartwatch = broad.'
    },
    instruction: 'Match each Google Ads keyword match type with its matching rule in CareerPath search campaigns:',
    matchingPairs: [
      { id: 'k1', left: 'Exact Match [wireless earbuds]', right: 'Triggers only for searches with the exact meaning: "wireless earbuds"' },
      { id: 'k2', left: 'Phrase Match "wireless earbuds"', right: 'Triggers for searches that include the phrase: "best wireless earbuds for gym"' },
      { id: 'k3', left: 'Negative Keyword -cheap', right: 'Prevents ads from showing if a user types words like "cheap" or "free"' }
    ],
    hint: 'Exact uses brackets []; Phrase uses quotes ""; Negative uses minus - to exclude.',
    explanation: 'Mastering keyword match types and negative keywords prevents wasting ad budget on irrelevant search queries.',
    skillsAssessed: ['Google Search Ads', 'PPC Strategy']
  },
  {
    id: 'dm-l2-q4',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 4,
    title: 'A/B Creative Testing: Thumb-Stopping Video Ads',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'On TikTok and Instagram Reels, users scroll rapidly. The first 3 seconds (the "Hook") determine whether they watch or swipe away.',
      keyTerms: [
        { term: 'Hook Rate (3-Sec View Rate)', definition: 'The percentage of users who watch past the first 3 seconds of a video ad.' },
        { term: 'User-Generated Content (UGC)', definition: 'Authentic smartphone-style review videos filmed by real customers.' }
      ],
      realWorldExample: 'CareerPath tests a glossy TV-style commercial against an authentic unboxing video filmed on an iPhone.',
      whatYouWillDo: 'Identify which ad format typically drives higher social media conversion for consumer electronics.',
      microExample: 'UGC Unboxing with instant hook > sterile 30-second corporate logo intro.'
    },
    instruction: 'Why do authentic User-Generated Content (UGC) unboxing videos consistently outperform glossy corporate logo commercials on TikTok/Reels?',
    options: [
      {
        id: 'opt-a',
        text: 'Because UGC videos blend naturally into the social feed, show real-life product scale and honest reactions within the first 3 seconds, building relatable social proof',
        isCorrect: true,
        explanation: 'Spot on! Native-feeling UGC hooks viewers before they realize it is a sponsored ad, driving higher engagement and purchase trust.',
        skillPoints: { 'Social Media Marketing': 100, 'Content Strategy': 95 }
      },
      {
        id: 'opt-b',
        text: 'Because customers love watching 30 seconds of spinning corporate logos with elevator music',
        isCorrect: false,
        explanation: 'Users swipe past slow corporate logo intros in under 1 second.',
        skillPoints: { 'Social Media Marketing': 10 }
      },
      {
        id: 'opt-c',
        text: 'Because phone cameras make products 500% larger in physical reality',
        isCorrect: false,
        explanation: 'Optical sensors do not alter the physical dimensions of products.',
        skillPoints: { 'Social Media Marketing': 5 }
      },
      {
        id: 'opt-d',
        text: 'Social media users hate all electronics',
        isCorrect: false,
        explanation: 'Tech and gadgets are among the most viewed categories on social platforms.',
        skillPoints: { 'Social Media Marketing': 5 }
      }
    ],
    hint: 'Think about authenticity, blending into the feed, and immediate visual hooks.',
    explanation: 'Native, unpolished UGC video creative matches user behavior on modern social feeds, reducing ad blindness.',
    skillsAssessed: ['Social Media Marketing', 'Content Strategy']
  },
  {
    id: 'dm-l2-q5',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 5,
    title: 'Multiple Select: Defending Customer Ad Privacy & Tracking',
    type: 'multi-select',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Modern browsers and operating systems (Apple iOS 14.5+ ATT, Google Chrome third-party cookie phase-out) restrict traditional ad tracking cookies.',
      keyTerms: [
        { term: 'First-Party Data', definition: 'Information collected directly on your own website (customer email lists, purchase history).' },
        { term: 'Conversions API (CAPI)', definition: 'Sending server-side purchase events directly to ad networks rather than relying on browser cookies.' }
      ],
      realWorldExample: 'CareerPath loses 30% of browser cookie tracking after customers update their iPhones.',
      whatYouWillDo: 'Select TWO durable strategies marketers use to thrive in a privacy-first world.',
      microExample: 'Build direct first-party email lists + implement Server-Side Conversions API.'
    },
    instruction: 'Which TWO strategies ensure CareerPath can accurately measure ad performance despite privacy restrictions on third-party cookies? (Select 2)',
    options: [
      {
        id: 'opt-a',
        text: 'Implement Server-Side Tracking (e.g. Meta Conversions API / Google Enhanced Conversions) to send purchase data directly from the backend server',
        isCorrect: true,
        explanation: 'Correct! Server-side APIs bypass browser ad-blockers and cookie restrictions, restoring reliable purchase tracking.',
        skillPoints: { 'Marketing Analytics': 50, 'Privacy Compliance': 50 }
      },
      {
        id: 'opt-b',
        text: 'Build strong first-party customer data through email signups, SMS loyalty programs, and verified user accounts',
        isCorrect: true,
        explanation: 'Correct! First-party data is owned directly by the brand and is immune to third-party ad network algorithm shifts.',
        skillPoints: { 'First-Party Data': 50, 'Retention Marketing': 50 }
      },
      {
        id: 'opt-c',
        text: 'Secretly install spyware viruses on every customer\'s smartphone',
        isCorrect: false,
        explanation: 'Criminal malware activity violates cybersecurity laws and ethics.',
        skillPoints: { 'Marketing Analytics': 0 }
      },
      {
        id: 'opt-d',
        text: 'Stop selling products entirely and shut down the company',
        isCorrect: false,
        explanation: 'Adapting to modern tracking standards is routine for professional growth teams.',
        skillPoints: { 'Marketing Analytics': 0 }
      }
    ],
    hint: 'Look for server-side API tracking and building owned first-party customer email/SMS lists.',
    explanation: 'Server-side tracking and owned first-party data insulate e-commerce brands from browser cookie phase-outs.',
    skillsAssessed: ['Marketing Analytics', 'First-Party Data']
  },
  {
    id: 'dm-l2-q6',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 6,
    title: 'Influencer Marketing: Evaluating Engagement Rate',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Follower count can be faked with bots. Smart marketers evaluate Engagement Rate (likes, comments, shares) to verify real audience influence.',
      keyTerms: [
        { term: 'Engagement Rate', definition: '((Likes + Comments + Shares) ÷ Total Followers) × 100%' },
        { term: 'Nano/Micro-Influencers', definition: 'Creators with 10k–50k niche followers who often have 3x higher engagement than celebrities.' }
      ],
      realWorldExample: 'Influencer A has 1,000,000 followers but only 200 likes (0.02% engagement). Influencer B has 50,000 followers and 3,500 likes (7% engagement).',
      whatYouWillDo: 'Choose the creator who will deliver real buyer interest for CareerPath.',
      microExample: 'Pick high real engagement (7%) over hollow fake followers (0.02%).'
    },
    instruction: 'CareerPath wants to sponsor a tech creator to review its wireless earbuds. Which creator offers the highest likelihood of genuine customer sales?',
    options: [
      {
        id: 'opt-a',
        text: 'Creator B: 50,000 engaged tech followers with an active 7.0% comment/engagement rate and detailed video reviews',
        isCorrect: true,
        explanation: 'Spot on! High engagement rates and niche audience relevance drive far higher conversion than millions of passive or bot followers.',
        skillPoints: { 'Influencer Marketing': 100, 'Partnership Evaluation': 95 }
      },
      {
        id: 'opt-b',
        text: 'Creator A: 2,000,000 followers with 100 likes per post (0.005% engagement) and disabled comments',
        isCorrect: false,
        explanation: 'Severe indicator of fake/purchased bot followers; provides near-zero real audience conversion.',
        skillPoints: { 'Influencer Marketing': 15 }
      },
      {
        id: 'opt-c',
        text: 'An account with 0 followers that has never posted a video',
        isCorrect: false,
        explanation: 'An account with no audience has no reach.',
        skillPoints: { 'Influencer Marketing': 5 }
      },
      {
        id: 'opt-d',
        text: 'Pay ₹1 Crore to put a sticker on a passing pigeon',
        isCorrect: false,
        explanation: 'Absurd expenditure with zero marketing attribution.',
        skillPoints: { 'Influencer Marketing': 5 }
      }
    ],
    hint: 'Look for active, authentic engagement and relevant tech focus over inflated raw follower numbers.',
    explanation: 'Vetting creators for authentic engagement and audience alignment prevents wasting sponsorship dollars on bot farms.',
    skillsAssessed: ['Influencer Marketing', 'Partnership Evaluation']
  },
  {
    id: 'dm-l2-q7',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 7,
    title: 'Arranging Steps: Setting Up Dynamic Retargeting',
    type: 'ordering',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Dynamic retargeting automatically serves ads showing the exact product a user viewed on your website while they browse other social apps.',
      keyTerms: [
        { term: 'Product Catalog Feed', definition: 'A live data sync connecting CareerPath\'s inventory to Meta and Google Ads.' },
        { term: 'Retargeting Pixel Event', definition: 'Firing "ViewContent" and "AddToCart" with specific product SKU IDs.' }
      ],
      realWorldExample: 'A shopper views the CareerPath SonicPro headphones, leaves the site, and 10 minutes later sees an ad for those exact headphones on Instagram.',
      whatYouWillDo: 'Order the technical steps required to launch dynamic catalog retargeting.',
      microExample: 'Sync Catalog -> Install Pixel Events -> Create Audience -> Launch Carousel.'
    },
    instruction: 'Arrange these four steps to set up dynamic catalog retargeting for CareerPath:',
    orderingItems: [
      { id: 'r1', text: 'Upload and connect the live CareerPath product catalog feed (titles, images, prices, stock) to the ad manager', correctOrder: 1 },
      { id: 'r2', text: 'Configure website pixel events (ViewContent, AddToCart, Purchase) with matching product SKU IDs', correctOrder: 2 },
      { id: 'r3', text: 'Build a custom retargeting audience of users who added items to cart in the last 14 days without purchasing', correctOrder: 3 },
      { id: 'r4', text: 'Launch a dynamic product carousel ad showing the exact items each user browsed with an exclusive 10% comeback code', correctOrder: 4 }
    ],
    hint: 'Catalog feed comes first, followed by tracking events, audience creation, and dynamic ad launch.',
    explanation: 'Dynamic retargeting maintains top-of-mind recall and boasts some of the highest ROAS figures in e-commerce.',
    skillsAssessed: ['Retargeting Architecture', 'Catalog Advertising']
  },
  {
    id: 'dm-l2-q8',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 8,
    title: 'Workplace Decision: Brand Bidding in Search Ads',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'Competitors often bid on your brand name in Google Ads so when someone searches for "CareerPath", the competitor’s ad shows at the very top.',
      keyTerms: [
        { term: 'Brand Defense Campaign', definition: 'Bidding on your own company name in search to guarantee your store holds the #1 position.' },
        { term: 'Competitor Conquesting', definition: 'Bidding on competitor brand names to steal their shoppers.' }
      ],
      realWorldExample: 'A rival store starts bidding on the search keyword "CareerPath online store", stealing 15% of your direct customer navigations.',
      whatYouWillDo: 'Determine the strategic marketing response.',
      microExample: 'Launch an exact-match brand defense campaign at low CPC to lock down position #1.'
    },
    instruction: 'A rival e-commerce site begins running ads on the search keyword "CareerPath", showing their store above CareerPath\'s organic listing. What is the standard marketing defense?',
    options: [
      {
        id: 'opt-a',
        text: 'Launch a branded search campaign bidding on "[CareerPath]": brand keywords are cheap, maintain 10/10 Quality Score, and ensure CareerPath occupies the top paid and organic positions',
        isCorrect: true,
        explanation: 'Spot on! Brand defense campaigns protect existing brand equity at minimal cost, ensuring loyal searchers land directly on your store.',
        skillPoints: { 'Search Engine Marketing': 100, 'Brand Protection': 95 }
      },
      {
        id: 'opt-b',
        text: 'Change your company name every 2 hours so nobody can search for you',
        isCorrect: false,
        explanation: 'Destroys brand recognition and confuses customers.',
        skillPoints: { 'Search Engine Marketing': 5 }
      },
      {
        id: 'opt-c',
        text: 'Delete Google from the internet',
        isCorrect: false,
        explanation: 'Impossible and absurd.',
        skillPoints: { 'Search Engine Marketing': 5 }
      },
      {
        id: 'opt-d',
        text: 'Send a handwritten letter asking the competitor to be nice',
        isCorrect: false,
        explanation: 'Bidding on competitor keywords is standard commercial practice; defense requires running branded search ads.',
        skillPoints: { 'Search Engine Marketing': 10 }
      }
    ],
    hint: 'How do companies defend their own brand name at the top of Google search results?',
    explanation: 'Branded search ads have high Quality Scores and cheap CPCs, preventing competitors from poaching ready-to-buy customers.',
    skillsAssessed: ['Search Engine Marketing', 'Brand Protection']
  },
  {
    id: 'dm-l2-q9',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 9,
    title: 'Email Marketing: Open Rates & Subject Line Optimization',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Your email copy doesn’t matter if nobody opens it. The subject line is the gatekeeper of email marketing success.',
      keyTerms: [
        { term: 'Open Rate', definition: 'The percentage of delivered emails opened by recipients (e-commerce benchmark is 20–25%).' },
        { term: 'Preview Text', definition: 'The secondary snippet displayed beside the subject line in the inbox.' }
      ],
      realWorldExample: 'CareerPath announces its Diwali Early Bird VIP Access sale to 50,000 subscribers.',
      whatYouWillDo: 'Select the subject line with the highest curiosity and benefit hook.',
      microExample: 'High open rate: "Your early VIP invite: 40% off electronics unlocks now ⚡"'
    },
    instruction: 'Which email subject line and preview text combination is optimized for the highest open rate on CareerPath\'s Diwali VIP sale?',
    options: [
      {
        id: 'opt-a',
        text: 'Subject: "Your VIP early access is unlocked ⚡" | Preview: "Save up to 40% on top electronics before public launch tonight"',
        isCorrect: true,
        explanation: 'Spot on! It creates exclusive VIP urgency, uses an eye-catching emoji, and the preview text delivers a clear financial benefit.',
        skillPoints: { 'Email Optimization': 100, 'Copywriting': 95 }
      },
      {
        id: 'opt-b',
        text: 'Subject: "Corporate newsletter issue 4928" | Preview: "Here are some generic business paragraphs to read"',
        isCorrect: false,
        explanation: 'Dry corporate headers generate low open rates and are ignored as junk.',
        skillPoints: { 'Email Optimization': 15 }
      },
      {
        id: 'opt-c',
        text: 'Subject: "$$$ MAKE 1 BILLION DOLLARS RIGHT NOW FREE BITCOIN $$$" | Preview: "CLICK CLICK CLICK"',
        isCorrect: false,
        explanation: 'Spam trigger words land the email straight into the Junk/Spam folder.',
        skillPoints: { 'Email Optimization': 10 }
      },
      {
        id: 'opt-d',
        text: 'Subject: [BLANK] | Preview: [BLANK]',
        isCorrect: false,
        explanation: 'Sending blank subject lines looks like a broken glitch.',
        skillPoints: { 'Email Optimization': 5 }
      }
    ],
    hint: 'Look for personal VIP phrasing, urgency, and clear promotional value.',
    explanation: 'Engaging subject lines paired with informative preview text drive open rates and bypass email spam filters.',
    skillsAssessed: ['Email Optimization', 'Copywriting']
  },
  {
    id: 'dm-l2-q10',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 10,
    title: 'Numerical: Cost Per Acquisition (CPA) & Profit Margin',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Cost Per Acquisition (CPA) is how much ad money was spent to generate one completed purchase.',
      keyTerms: [
        { term: 'CPA Formula', definition: 'Total Ad Spend ÷ Total Completed Orders.' },
        { term: 'Allowable CPA', definition: 'The maximum CPA a business can afford while maintaining profitability.' }
      ],
      realWorldExample: 'CareerPath spends ₹40,000 on an ad campaign and generates 80 completed orders.',
      whatYouWillDo: 'Calculate the Cost Per Acquisition (CPA).',
      microExample: '₹40,000 spend ÷ 80 orders = ₹500 CPA.'
    },
    instruction: 'CareerPath spent ₹40,000 on a Meta ad campaign for smartwatch chargers and generated 80 paid orders. What was the Cost Per Acquisition (CPA)?',
    options: [
      {
        id: 'opt-a',
        text: '₹500 per order (₹40,000 spend ÷ 80 orders)',
        isCorrect: true,
        explanation: 'Correct! ₹40,000 total ad spend divided by 80 orders yields a CPA of ₹500 per customer purchase.',
        skillPoints: { 'CPA Analysis': 100, 'Marketing Math': 95 }
      },
      {
        id: 'opt-b',
        text: '₹5,000 per order',
        isCorrect: false,
        explanation: 'Math error. 40,000 / 80 is 500, not 5,000.',
        skillPoints: { 'CPA Analysis': 20 }
      },
      {
        id: 'opt-c',
        text: '₹50 per order',
        isCorrect: false,
        explanation: 'Off by a zero.',
        skillPoints: { 'CPA Analysis': 20 }
      },
      {
        id: 'opt-d',
        text: '₹80 per order',
        isCorrect: false,
        explanation: '80 is the count of orders, not the cost per order.',
        skillPoints: { 'CPA Analysis': 10 }
      }
    ],
    hint: 'Divide the total ad spend (₹40,000) by the number of acquired orders (80).',
    explanation: 'Monitoring CPA against product gross margin guarantees every acquired customer is profitable.',
    skillsAssessed: ['CPA Analysis', 'Marketing Math']
  },

  // --------------------------------------------------------------------------
  // LEVEL 3: HARD (ADVANCED) - 10 QUESTIONS
  // Focus: Attribution modeling, marketing budget optimization, full-funnel strategy
  // --------------------------------------------------------------------------
  {
    id: 'dm-l3-q1',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 1,
    title: 'Multi-Touch Attribution: First-Touch vs Last-Touch vs Data-Driven',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Customers don\'t buy on their first visit. They might see a TikTok ad on Monday, read a blog on Wednesday, and click a Google Search ad on Friday before buying.',
      keyTerms: [
        { term: 'Attribution Model', definition: 'The rule that determines how credit for a sale is assigned across touchpoints.' },
        { term: 'Last-Click Attribution', definition: 'Gives 100% of the credit to the final link clicked before checkout, unfairly ignoring top-of-funnel discovery ads.' },
        { term: 'Data-Driven Attribution', definition: 'Uses machine learning to distribute fractional credit to every touchpoint based on its true incremental lift.' }
      ],
      realWorldExample: 'A customer discovered CareerPath on Instagram Reels, but typed "CareerPath" into Google to complete the purchase.',
      whatYouWillDo: 'Identify the flaw of relying exclusively on Last-Click attribution.',
      microExample: 'Last-click gives all credit to Google Search, causing marketing to mistakenly kill the Instagram ads that introduced the brand!'
    },
    instruction: 'Why is relying solely on Last-Click Attribution dangerous for CareerPath\'s overall marketing strategy?',
    options: [
      {
        id: 'opt-a',
        text: 'It gives 100% of the credit to the final search or direct link, undervaluing top-of-funnel social video ads that originally introduced the customer to CareerPath, leading teams to mistakenly cut discovery budgets',
        isCorrect: true,
        explanation: 'Correct! Last-click biases toward bottom-of-funnel branded search. Cutting awareness ads starves the entire marketing funnel of new shoppers.',
        skillPoints: { 'Attribution Modeling': 100, 'Marketing Strategy': 95 }
      },
      {
        id: 'opt-b',
        text: 'Because Last-Click attribution causes computer monitors to turn into pumpkins at midnight',
        isCorrect: false,
        explanation: 'Nonsensical statement.',
        skillPoints: { 'Attribution Modeling': 5 }
      },
      {
        id: 'opt-c',
        text: 'Because Google automatically bans all companies using last-click',
        isCorrect: false,
        explanation: 'Last-click is still widely available, though Google and Meta now recommend Data-Driven Attribution.',
        skillPoints: { 'Attribution Modeling': 10 }
      },
      {
        id: 'opt-d',
        text: 'Last-click is flawless and has zero limitations',
        isCorrect: false,
        explanation: 'Last-click is widely recognized as heavily flawed in multi-device modern consumer journeys.',
        skillPoints: { 'Attribution Modeling': 10 }
      }
    ],
    hint: 'Think about who gets the credit: the ad that introduced the brand, or the final search right before checkout?',
    explanation: 'Multi-touch and data-driven attribution models allocate credit proportionally across the full customer discovery journey.',
    skillsAssessed: ['Attribution Modeling', 'Marketing Strategy']
  },
  {
    id: 'dm-l3-q2',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 2,
    title: 'Marketing Budget Allocation Across the Funnel (60/30/10 Rule)',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Sustainable brands don\'t spend all their money only on immediate sales (bottom of funnel). They balance brand building with conversion.',
      keyTerms: [
        { term: 'Top of Funnel (TOFU)', definition: 'Awareness and reach to new prospective customers (broad social reels, YouTube).' },
        { term: 'Middle of Funnel (MOFU)', definition: 'Consideration and product education (unboxing videos, comparison guides).' },
        { term: 'Bottom of Funnel (BOFU)', definition: 'Retargeting and direct conversion (search ads, dynamic cart retargeting).' }
      ],
      realWorldExample: 'CareerPath has a monthly marketing budget of ₹10,00,000 (10 Lakhs).',
      whatYouWillDo: 'Allocate budget following the proven e-commerce growth framework.',
      microExample: '60% TOFU (Prospecting) / 30% MOFU & BOFU (Conversion) / 10% Testing.'
    },
    instruction: 'How should CareerPath allocate a ₹10,00,000 monthly performance budget to guarantee continuous customer acquisition without exhausting retargeting pools?',
    options: [
      {
        id: 'opt-a',
        text: '60% Top-of-Funnel prospecting (new customer reach), 30% Middle & Bottom-of-Funnel (retargeting & high-intent search), and 10% for experimental creative R&D',
        isCorrect: true,
        explanation: 'Spot on! Constantly replenishing the top of the funnel with 60% of spend prevents retargeting pools from shrinking and burning out.',
        skillPoints: { 'Budget Allocation': 100, 'Growth Strategy': 95 }
      },
      {
        id: 'opt-b',
        text: 'Spend 100% of the budget on retargeting people who visited the site today until they block the company',
        isCorrect: false,
        explanation: 'Without top-of-funnel reach, retargeting pools dry up within weeks and ad frequency fatigues past users.',
        skillPoints: { 'Budget Allocation': 20 }
      },
      {
        id: 'opt-c',
        text: 'Spend ₹10 Lakhs on buying 50,000 branded coffee mugs for the marketing team',
        isCorrect: false,
        explanation: 'Buying internal company swag generates zero customer sales.',
        skillPoints: { 'Budget Allocation': 5 }
      },
      {
        id: 'opt-d',
        text: 'Keep the entire budget in cash under a mattress',
        isCorrect: false,
        explanation: 'Fails to execute the marketing plan.',
        skillPoints: { 'Budget Allocation': 5 }
      }
    ],
    hint: 'You must allocate the majority of your budget to filling the top of the funnel with fresh audiences.',
    explanation: 'Balanced funnel allocation maintains steady growth by feeding awareness into consideration and retargeting pipelines.',
    skillsAssessed: ['Budget Allocation', 'Growth Strategy']
  },
  {
    id: 'dm-l3-q3',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 3,
    title: 'Search Intent Segmentation: Navigational vs Commercial vs Transactional',
    type: 'matching',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Not every Google search means someone is ready to buy. Marketers categorize search queries by user intent to serve the right content.',
      keyTerms: [
        { term: 'Informational Intent', definition: 'Seeking answers or knowledge (e.g., "how does active noise cancellation work").' },
        { term: 'Commercial Intent', definition: 'Comparing products and reviews before deciding (e.g., "top 5 headphones under 5000").' },
        { term: 'Transactional Intent', definition: 'Ready to buy immediately (e.g., "buy sonicpro headphones coupon code").' }
      ],
      realWorldExample: 'CareerPath bids differently on educational blog searches vs checkout coupon searches.',
      whatYouWillDo: 'Match each search query to its underlying consumer intent.',
      microExample: 'how it works = Informational; vs = Commercial; buy = Transactional.'
    },
    instruction: 'Match each customer Google search query with its correct Search Intent classification in CareerPath:',
    matchingPairs: [
      { id: 'i1', left: '"how to clean wireless earbud tips"', right: 'Informational Intent (Provide a helpful tutorial blog)' },
      { id: 'i2', left: '"best noise cancelling headphones vs airpods pro"', right: 'Commercial Investigation (Provide comparison table and buyer guide)' },
      { id: 'i3', left: '"order CareerPath sonicpro black discount code"', right: 'Transactional Intent (Send directly to checkout landing page with coupon applied)' }
    ],
    hint: 'Think: Learning (Info), Comparing (Commercial), Buying (Transactional).',
    explanation: 'Matching landing page formats to specific search intent maximizes organic SEO rank and paid ad conversion.',
    skillsAssessed: ['Search Intent', 'SEO Architecture']
  },
  {
    id: 'dm-l3-q4',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 4,
    title: 'Workplace Decision: Combating Ad Fatigue in Mega Sales',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'During an intensive 14-day festive sale, ad frequency rises. When an audience sees the exact same ad 8 times, CTR crashes and CPA spikes.',
      keyTerms: [
        { term: 'Frequency', definition: 'The average number of times an individual user saw your ad in a time window.' },
        { term: 'Creative Refresh', definition: 'Rotating new angles, hooks, and video formats to revive user interest.' }
      ],
      realWorldExample: 'On Day 7 of the Diwali sale, ad frequency hits 6.8 and Cost Per Acquisition doubles.',
      whatYouWillDo: 'Choose the correct performance marketing decision to revive campaign efficiency.',
      microExample: 'Introduce fresh video hooks, customer review quotes, and countdown urgency banners.'
    },
    instruction: 'On Day 7 of CareerPath\'s Festive Sale, the top-performing Meta ad shows ad frequency spiking to 7.2 while CTR has dropped from 3.5% to 0.8%. What is the diagnosis and fix?',
    options: [
      {
        id: 'opt-a',
        text: 'Ad Fatigue: The target audience has grown blind to the same creative. Launch a fresh creative batch featuring new angles (e.g. unboxings, gift guide carousels, last-chance urgency hooks) and expand audience lookalikes.',
        isCorrect: true,
        explanation: 'Spot on! When frequency exceeds 4–5, diminishing returns set in. Introducing fresh creative angles revives engagement without resetting learnings.',
        skillPoints: { 'Creative Strategy': 100, 'Ad Fatigue Management': 95 }
      },
      {
        id: 'opt-b',
        text: 'Triple the daily budget on the exact same fatigued ad creative so users are forced to see it 20 times a day',
        isCorrect: false,
        explanation: 'Increasing budget on fatigued ads accelerates audience irritation and burns cash at higher CPAs.',
        skillPoints: { 'Creative Strategy': 10 }
      },
      {
        id: 'opt-c',
        text: 'File a police complaint against Meta for showing ads to humans',
        isCorrect: false,
        explanation: 'Absurd reaction.',
        skillPoints: { 'Creative Strategy': 0 }
      },
      {
        id: 'opt-d',
        text: 'Cancel all Diwali sales and close the business',
        isCorrect: false,
        explanation: 'Giving up during the peak shopping quarter is unacceptable.',
        skillPoints: { 'Creative Strategy': 5 }
      }
    ],
    hint: 'High frequency + crashing CTR = ad fatigue. The solution is fresh creative angles.',
    explanation: 'Continuous creative iteration is the #1 lever for maintaining scale and profitability in modern algorithmic ad platforms.',
    skillsAssessed: ['Creative Strategy', 'Ad Fatigue Management']
  },
  {
    id: 'dm-l3-q5',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 5,
    title: 'Marketing Automation: RFM Lifecycle Segmentation',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'RFM analyzes Recency (how recently they bought), Frequency (how often they buy), and Monetary (how much they spend) to trigger tailored email/SMS automations.',
      keyTerms: [
        { term: 'Champions / VIPs', definition: 'Bought recently, buy often, and spend the most. Reward with early access.' },
        { term: 'At-Risk / Lapsing', definition: 'Used to buy frequently, but haven\'t purchased in over 90 days. Trigger win-back promotions.' }
      ],
      realWorldExample: 'CareerPath has 10,000 customers who haven\'t bought anything in 120 days.',
      whatYouWillDo: 'Identify the optimal win-back lifecycle campaign.',
      microExample: '"We miss you! Here is ₹500 off your next order" win-back offer.'
    },
    instruction: 'How should CareerPath automate marketing to the "At-Risk / Lapsing" RFM segment (customers who previously bought twice but have been inactive for 90+ days)?',
    options: [
      {
        id: 'opt-a',
        text: 'Trigger an automated "We Miss You" win-back sequence highlighting newly released products, offering an exclusive comeback discount, and asking for feedback',
        isCorrect: true,
        explanation: 'Correct! Win-back campaigns reignite inactive customer relationships at a fraction of the cost of acquiring brand-new users.',
        skillPoints: { 'Lifecycle Automation': 100, 'RFM Strategy': 95 }
      },
      {
        id: 'opt-b',
        text: 'Immediately delete all their account records and ban them forever',
        isCorrect: false,
        explanation: 'Erasing past customers destroys valuable relationship equity.',
        skillPoints: { 'Lifecycle Automation': 10 }
      },
      {
        id: 'opt-c',
        text: 'Send them an invoice charging them a fee for not shopping',
        isCorrect: false,
        explanation: 'Fictitious penalty fees violate consumer protection regulations.',
        skillPoints: { 'Lifecycle Automation': 5 }
      },
      {
        id: 'opt-d',
        text: 'Do nothing because customers never buy twice in e-commerce',
        isCorrect: false,
        explanation: 'Repeat buyers represent over 40% of revenue in top e-commerce businesses.',
        skillPoints: { 'Lifecycle Automation': 10 }
      }
    ],
    hint: 'How do you win back previously happy customers who have drifted away?',
    explanation: 'Automated lifecycle re-engagement extends Customer Lifetime Value (LTV) and protects recurring revenue.',
    skillsAssessed: ['Lifecycle Automation', 'RFM Strategy']
  },
  {
    id: 'dm-l3-q6',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 6,
    title: 'Multiple Select: Defending Against Click Fraud in PPC',
    type: 'multi-select',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Malicious competitors or bot networks can click on your paid Google Ads repeatedly to drain your daily advertising budget.',
      keyTerms: [
        { term: 'Click Fraud', definition: 'Illegitimate clicks generated by bots or competitors with no intent to buy.' },
        { term: 'IP Exclusion', definition: 'Blocking offending IP addresses or data centers from being served your search ads.' }
      ],
      realWorldExample: 'CareerPath notices 200 clicks in 5 minutes originating from a single VPN server IP address with zero seconds on site.',
      whatYouWillDo: 'Select TWO countermeasures to protect your advertising budget.',
      microExample: 'Add IP exclusion rules + enable automated click-fraud detection software.'
    },
    instruction: 'Which TWO actions protect CareerPath\'s paid search budget from competitor click fraud and bot spam? (Select 2)',
    options: [
      {
        id: 'opt-a',
        text: 'Exclude suspicious repeating IP addresses in Google Ads campaign settings and report fraudulent traffic for click refunds',
        isCorrect: true,
        explanation: 'Correct! Google credits back verified invalid clicks, and IP exclusions prevent known competitor bots from viewing your ads.',
        skillPoints: { 'PPC Security': 50, 'Fraud Prevention': 50 }
      },
      {
        id: 'opt-b',
        text: 'Implement automated click fraud detection tools (e.g. ClickCease) that monitor suspicious dwell times and automatically block malicious subnets',
        isCorrect: true,
        explanation: 'Correct! Automated tools monitor click velocity and apply real-time exclusion lists to safeguard ad budgets.',
        skillPoints: { 'PPC Security': 50, 'Ad Protection': 50 }
      },
      {
        id: 'opt-c',
        text: 'Increase keyword bids to ₹50,000 per click so the bots get full',
        isCorrect: false,
        explanation: 'Astronomical bids would cause single bot clicks to consume your entire monthly budget instantly.',
        skillPoints: { 'PPC Security': 0 }
      },
      {
        id: 'opt-d',
        text: 'Only advertise on billboards on the moon',
        isCorrect: false,
        explanation: 'Absurd non-solution.',
        skillPoints: { 'PPC Security': 0 }
      }
    ],
    hint: 'Look for IP exclusions in ad settings and automated click-fraud detection monitoring.',
    explanation: 'Active click fraud defense ensures paid marketing budgets reach genuine prospective human buyers.',
    skillsAssessed: ['PPC Security', 'Fraud Prevention']
  },
  {
    id: 'dm-l3-q7',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 7,
    title: 'Arranging Steps: Comprehensive Conversion Rate Optimization (CRO) Audit',
    type: 'ordering',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Driving traffic is pointless if your store doesn\'t convert. CRO systematically finds and eliminates conversion leaks.',
      keyTerms: [
        { term: 'CRO (Conversion Rate Optimization)', definition: 'The process of increasing the percentage of visitors who complete a purchase.' },
        { term: 'Heatmap & Session Replay', definition: 'Tools like Hotjar that visually show where users click, scroll, and get stuck.' }
      ],
      realWorldExample: 'CareerPath has 100,000 monthly visitors, but checkout conversion is lagging at 1.8%.',
      whatYouWillDo: 'Order the chronological steps of an end-to-end CRO project.',
      microExample: 'Analytics Audit -> User Session Review -> Hypothesis -> A/B Test -> Implement Winner.'
    },
    instruction: 'Arrange these five steps of a CareerPath Conversion Rate Optimization (CRO) audit in the correct order:',
    orderingItems: [
      { id: 'cro1', text: 'Analyze funnel drop-offs in Google Analytics to pinpoint where users exit (e.g., Cart vs Shipping step)', correctOrder: 1 },
      { id: 'cro2', text: 'Review visual heatmaps and user session recordings to observe friction points and rage clicks', correctOrder: 2 },
      { id: 'cro3', text: 'Formulate an evidence-based test hypothesis (e.g., Adding 1-click UPI checkout will lift mobile conversion by 15%)', correctOrder: 3 },
      { id: 'cro4', text: 'Deploy an A/B split test with statistically sufficient sample size', correctOrder: 4 },
      { id: 'cro5', text: 'Evaluate significance (p < 0.05), roll out the winning variant, and document findings', correctOrder: 5 }
    ],
    hint: 'Data audit first, visual friction inspection second, hypothesis third, A/B test fourth, rollout fifth.',
    explanation: 'Methodical CRO transforms qualitative and quantitative data into compounding conversion improvements.',
    skillsAssessed: ['Conversion Rate Optimization', 'Experimentation Framework']
  },
  {
    id: 'dm-l3-q8',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 8,
    title: 'Marketing Strategy: Balancing Short-Term Sales vs Brand Building',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'Les Binet and Peter Field’s famous research shows that sustainable growth requires balancing short-term performance activation with long-term brand equity (The 60/40 Rule).',
      keyTerms: [
        { term: 'Brand Equity', definition: 'The reputation, loyalty, and recognition that makes customers search for you directly without needing ads.' },
        { term: 'Discount Addiction', definition: 'When a brand trains customers to only buy when a 50% coupon is active, destroying profit margins.' }
      ],
      realWorldExample: 'A new manager wants CareerPath to run 60% off fire sales every single weekend of the year.',
      whatYouWillDo: 'Choose the strategic response to protect brand value and long-term profit margins.',
      microExample: 'Limit extreme discounts; invest in brand storytelling and product quality reputation.'
    },
    instruction: 'A stakeholder proposes running non-stop 50% discount sales every weekend. How should the Digital Marketing Lead strategically evaluate this?',
    options: [
      {
        id: 'opt-a',
        text: 'Warn against discount addiction: perpetual sales erode brand equity, destroy gross margins, and train customers never to buy at full price. Recommend shifting toward value-add bundles, loyalty perks, and brand-building storytelling.',
        isCorrect: true,
        explanation: 'Spot on! Constant fire sales cheapen brand prestige and crush profitability. Healthy brands invest in brand storytelling and customer loyalty.',
        skillPoints: { 'Brand Strategy': 100, 'Marketing Leadership': 95 }
      },
      {
        id: 'opt-b',
        text: 'Make everything 100% free and pay customers ₹1,000 each time they take a product',
        isCorrect: false,
        explanation: 'Bankrupts the company in hours.',
        skillPoints: { 'Brand Strategy': 5 }
      },
      {
        id: 'opt-c',
        text: 'Ban all discounts forever and insult any customer who asks about prices',
        isCorrect: false,
        explanation: 'Destroys competitive market positioning.',
        skillPoints: { 'Brand Strategy': 10 }
      },
      {
        id: 'opt-d',
        text: 'Fire the marketing team and replace them with a jukebox',
        isCorrect: false,
        explanation: 'Unprofessional.',
        skillPoints: { 'Brand Strategy': 5 }
      }
    ],
    hint: 'How does constant discounting affect customer expectations and profit margins over time?',
    explanation: 'Long-term brand building creates pricing power and organic recall, reducing permanent reliance on paid discount promotions.',
    skillsAssessed: ['Brand Strategy', 'Marketing Leadership']
  },
  {
    id: 'dm-l3-q9',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 9,
    title: 'Numerical: Blended Marketing Efficiency Ratio (MER)',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Marketing Efficiency Ratio (MER), also known as "Blended ROAS", measures total store revenue divided by total marketing expenditure across all channels combined.',
      keyTerms: [
        { term: 'MER Formula', definition: 'Total Company Revenue ÷ Total Paid Marketing Spend.' },
        { term: 'Holistic Health', definition: 'MER evaluates overall business profitability without getting misled by attribution overlap.' }
      ],
      realWorldExample: 'CareerPath generates ₹50,00,000 (50 Lakhs) in total store revenue in November. Across Google, Meta, and email tools, total marketing spend was ₹10,00,000 (10 Lakhs).',
      whatYouWillDo: 'Calculate the Blended MER.',
      microExample: '₹50L Revenue ÷ ₹10L Spend = 5.0 MER.'
    },
    instruction: 'In November, CareerPath generated ₹50,00,000 in total store revenue with a total combined marketing ad spend of ₹10,00,00,0 (10 Lakhs). What was the Marketing Efficiency Ratio (MER)?',
    options: [
      {
        id: 'opt-a',
        text: '5.0 MER (₹50,00,000 revenue ÷ ₹10,00,000 ad spend = 5.0x blended return)',
        isCorrect: true,
        explanation: 'Correct! 50 Lakhs / 10 Lakhs = 5.0 MER. For every ₹1 spent on marketing, the company generated ₹5 in top-line revenue across all channels.',
        skillPoints: { 'MER Analytics': 100, 'Executive Marketing': 95 }
      },
      {
        id: 'opt-b',
        text: '0.2 MER',
        isCorrect: false,
        explanation: 'Revenue was five times higher than spend, not a fraction.',
        skillPoints: { 'MER Analytics': 20 }
      },
      {
        id: 'opt-c',
        text: '50 MER',
        isCorrect: false,
        explanation: 'Off by a factor of 10.',
        skillPoints: { 'MER Analytics': 20 }
      },
      {
        id: 'opt-d',
        text: '1.0 MER',
        isCorrect: false,
        explanation: 'Revenue significantly exceeded spend.',
        skillPoints: { 'MER Analytics': 10 }
      }
    ],
    hint: 'Divide total store revenue (50 Lakhs) by total marketing spend (10 Lakhs).',
    explanation: 'MER provides leadership with a clean macro pulse on paid marketing efficiency across the entire business.',
    skillsAssessed: ['MER Analytics', 'Executive Marketing']
  },
  {
    id: 'dm-l3-q10',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 10,
    title: 'Customer Lifetime Value (LTV) Maximization Strategy',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Top e-commerce brands know that real profitability lives in repeat orders. Maximizing 12-month Customer Lifetime Value allows you to outbid competitors for new shoppers.',
      keyTerms: [
        { term: 'Customer Lifetime Value (LTV)', definition: 'The projected total revenue a single customer generates throughout their entire relationship with your brand.' },
        { term: 'Post-Purchase Cross-Sell', definition: 'Recommending compatible accessories (e.g. charging bricks, protective cases) immediately after a customer buys a phone.' }
      ],
      realWorldExample: 'A customer buys a CareerPath smartphone for ₹30,000. CareerPath sends an email offering 20% off compatible screen protectors and earbuds.',
      whatYouWillDo: 'Identify the most effective strategy to boost 12-month LTV.',
      microExample: 'Post-purchase accessory bundling + automated VIP loyalty rewards program.'
    },
    instruction: 'Which marketing initiative most effectively increases CareerPath\'s 12-month Customer Lifetime Value (LTV)?',
    options: [
      {
        id: 'opt-a',
        text: 'Automated post-purchase accessory cross-sells, a tiered loyalty points rewards program, and personalized replenishment reminders based on product wear cycles',
        isCorrect: true,
        explanation: 'Spot on! Nurturing existing customers with relevant accessories, loyalty points, and replenishment reminders turns one-time shoppers into repeat brand advocates.',
        skillPoints: { 'LTV Maximization': 100, 'Customer Retention': 95 }
      },
      {
        id: 'opt-b',
        text: 'Never speaking to the customer again after they complete payment',
        isCorrect: false,
        explanation: 'Ignoring past buyers guarantees low repeat purchase rates.',
        skillPoints: { 'LTV Maximization': 10 }
      },
      {
        id: 'opt-c',
        text: 'Sending 40 spam emails a day selling dental equipment to smartphone buyers',
        isCorrect: false,
        explanation: 'Irrelevant spam triggers high unsubscribe rates.',
        skillPoints: { 'LTV Maximization': 10 }
      },
      {
        id: 'opt-d',
        text: 'LTV is a theoretical myth that does not exist',
        isCorrect: false,
        explanation: 'LTV is the bedrock of modern subscription and retail unit economics.',
        skillPoints: { 'LTV Maximization': 5 }
      }
    ],
    hint: 'How do you turn a one-time buyer into a loyal customer who returns to purchase accessories and upgrades?',
    explanation: 'Post-purchase loyalty programs and intelligent cross-selling dramatically expand LTV, unlocking higher allowable customer acquisition costs.',
    skillsAssessed: ['LTV Maximization', 'Customer Retention']
  }
];
