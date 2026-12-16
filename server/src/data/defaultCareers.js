export const defaultCareers = [
  {
    id: 'software-developer',
    title: 'Software Developer',
    industry: 'Technology & Apps',
    category: 'Coding & Building',
    difficulty: 'Beginner to Intermediate',
    shortDescription: 'Build websites, phone apps, and computer programs that people use every day.',
    description: 'Software Developers are the builders of the digital world. If you enjoy solving puzzles, creating things from scratch, and figuring out how things work behind the scenes, this career is like digital LEGOs—you write code to make computers do amazing things.',
    overview: 'As a Software Developer, you build the websites and apps people use every day (like Instagram, Spotify, or Uber). You work with a friendly team of designers and managers to build new features, fix glitches, and test your code so millions of people can use it without issues.',
    dayInTheLife: [
      { time: '10:00 AM', activity: 'Morning Team Catch-up: 15-minute quick chat with your team to share what you built yesterday and plan today’s goals.' },
      { time: '10:30 AM', activity: 'Hands-on Coding: Writing clean code to add a new "Dark Mode" toggle or payment checkout button.' },
      { time: '1:00 PM', activity: 'Lunch & Relax: Playing games or having lunch with teammates.' },
      { time: '2:00 PM', activity: 'Code Review: Checking a teammate’s code to help spot typos or suggest faster ways to write a function.' },
      { time: '3:30 PM', activity: 'Problem Solving: Fixing a bug where discounts weren’t showing up properly in the cart.' },
      { time: '5:00 PM', activity: 'Testing & Wrap-up: Running tests to confirm everything works smoothly before signing off.' }
    ],
    salaryInsights: {
      entryLevel: '₹4.5 - ₹9 LPA (India) / $70,000 - $95,000 (US)',
      growth: 'High demand across every industry (finance, gaming, healthcare, startups)',
      disclaimer: 'Based on open industry survey averages (Glassdoor, AmbitionBox 2024). Actual offers depend on your project portfolio and skills.'
    },
    pros: [
      'High flexibility: Lots of options to work remotely or from home',
      'Instant gratification: You write code and immediately see it come alive on screen',
      'Endless learning: You can build websites, games, mobile apps, or AI'
    ],
    cons: [
      'Requires patience: Sometimes fixing a tiny bug takes a couple of hours',
      'Lots of screen time: You spend most of your day on a computer'
    ],
    responsibilities: [
      'Write clean, readable code for websites and mobile applications',
      'Team up with UI designers to turn visual designs into working screens',
      'Track down and fix bugs so apps run fast and smoothly',
      'Test your features with sample user inputs to make sure nothing crashes'
    ],
    requiredSkills: [
      { name: 'JavaScript / Python', level: 'Beginner Friendly', category: 'Programming', weight: 0.9, simpleDesc: 'The languages used to tell computers what to do' },
      { name: 'Problem Solving & Logic', level: 'Intermediate', category: 'Thinking', weight: 0.85, simpleDesc: 'Breaking big challenges down into small, solvable steps' },
      { name: 'Git & GitHub', level: 'Beginner', category: 'Tools', weight: 0.8, simpleDesc: 'The "Save / Undo" tool for programmers working in teams' },
      { name: 'Bug Hunting & Fixing', level: 'Beginner', category: 'Practice', weight: 0.85, simpleDesc: 'Finding where the code made a mistake and correcting it' },
      { name: 'Web Basics (HTML/CSS)', level: 'Beginner', category: 'Frontend', weight: 0.8, simpleDesc: 'Building the visual buttons, colors, and layout of web pages' }
    ],
    preferredEducation: 'Any college degree (B.Tech, BCA, B.Sc, or any other field) OR self-taught with personal coding projects and a GitHub profile.',
    exampleTasks: [
      'Create a shopping cart where students can apply promo codes',
      'Fix a bug where the profile picture was not updating',
      'Connect the login page so users can sign in with Google'
    ],
    learningResources: [
      { title: 'The Odin Project (Free full-stack curriculum)', url: 'https://www.theodinproject.com', type: 'Free Course', free: true },
      { title: 'freeCodeCamp (Interactive browser coding)', url: 'https://www.freecodecamp.org', type: 'Hands-on Practice', free: true },
      { title: 'JavaScript.info (Friendly, plain-English guides)', url: 'https://javascript.info', type: 'Tutorial', free: true },
      { title: 'CS50: Introduction to Computer Science (Harvard)', url: 'https://cs50.harvard.edu', type: 'Video Lectures', free: true }
    ],
    simulationId: 'sim-software-developer',
    matchKeywords: ['coding', 'programming', 'software', 'logic', 'apps', 'websites', 'puzzle', 'building']
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    industry: 'Business & Tech',
    category: 'Numbers & Insights',
    difficulty: 'Beginner Friendly',
    shortDescription: 'Uncover hidden stories in numbers and create colorful charts to help companies make smart choices.',
    description: 'Data Analysts are the detectives of the business world. Every company—from Netflix and Spotify to Nike and Zomato—collects huge amounts of data. Data Analysts look at customer habits, find out what is working or failing, and use charts to explain it clearly to managers.',
    overview: 'If you enjoy organizing information, spotting trends, and answering questions like "Which songs are trending this week?" or "Why did sales drop in July?", Data Analytics is an exciting, high-growth career that does not require deep math genius—just curiosity and logical thinking.',
    dayInTheLife: [
      { time: '9:30 AM', activity: 'Coffee & Metrics Check: Checking yesterday’s app sales dashboard to see if numbers are on track.' },
      { time: '10:30 AM', activity: 'Data Investigation: A manager asks: "Why did orders drop in the Midwest region?" You write a database query (SQL) to pull the numbers.' },
      { time: '1:00 PM', activity: 'Lunch Break & Walk: Refreshing your mind after looking at tables.' },
      { time: '2:00 PM', activity: 'Creating Visual Charts: Using Excel or Tableau to turn raw numbers into clear, colorful bar and line charts.' },
      { time: '3:30 PM', activity: 'The "Aha!" Moment: You discover delivery delays from a specific warehouse were causing customer cancellations.' },
      { time: '4:30 PM', activity: 'Team Presentation: Showing a 3-slide summary to the team so they can fix the delivery partner problem.' }
    ],
    salaryInsights: {
      entryLevel: '₹4.0 - ₹8 LPA (India) / $65,000 - $85,000 (US)',
      growth: 'Every modern business relies on data to decide what products to launch',
      disclaimer: 'Based on public salary aggregators (Glassdoor, Payscale). High portfolios with real project charts fetch top compensation.'
    },
    pros: [
      'Very high demand: Every industry (sports, music, finance, food delivery) hires data analysts',
      'Low coding barrier: You don’t need to be a hardcore programmer; SQL and Excel take you far',
      'Real impact: Your insights directly influence what companies do next'
    ],
    cons: [
      'Data cleaning: Sometimes raw data is messy and requires patience to format',
      'Explaining to non-tech people: You need to translate technical findings into everyday language'
    ],
    responsibilities: [
      'Ask questions to understand what business problem needs solving',
      'Pull data from company databases using simple SQL search commands',
      'Clean up duplicate or missing information in spreadsheets',
      'Build colorful, easy-to-understand dashboards in tools like PowerBI, Tableau, or Excel'
    ],
    requiredSkills: [
      { name: 'SQL (Database Search)', level: 'Beginner to Intermediate', category: 'Data Querying', weight: 0.9, simpleDesc: 'A simple way to ask a database: "Show me all sales from last month"' },
      { name: 'Excel & Google Sheets', level: 'Beginner Friendly', category: 'Spreadsheets', weight: 0.85, simpleDesc: 'Sorting, formulas (VLOOKUP, SUMIFS), and pivot tables' },
      { name: 'Data Storytelling & Charts', level: 'Beginner', category: 'Visuals', weight: 0.8, simpleDesc: 'Choosing the right bar, line, or pie chart so anyone can understand it' },
      { name: 'Curiosity & Detective Thinking', level: 'Natural Aptitude', category: 'Thinking', weight: 0.85, simpleDesc: 'Wanting to know "Why did this happen?" and digging deeper' }
    ],
    preferredEducation: 'Any degree in Commerce, Economics, Engineering, Mathematics, or Science. Practical project case studies matter most.',
    exampleTasks: [
      'Find out which product was the most returned item last month',
      'Make a colorful dashboard showing customer signups by city',
      'Figure out why delivery took 5 days longer in winter'
    ],
    learningResources: [
      { title: 'SQLBolt (Learn SQL in your browser in 1 hour)', url: 'https://sqlbolt.com', type: 'Interactive Practice', free: true },
      { title: 'Kaggle Micro-courses (Free Python & Data Cleaning)', url: 'https://www.kaggle.com/learn', type: 'Free Course', free: true },
      { title: 'Google Data Analytics Certificate (Coursera)', url: 'https://grow.google/certificates/data-analytics', type: 'Video Course', free: false },
      { title: 'Storytelling With Data (Friendly design tips for charts)', url: 'https://www.storytellingwithdata.com', type: 'Blog & Guides', free: true }
    ],
    simulationId: 'sim-data-analyst',
    matchKeywords: ['data', 'numbers', 'excel', 'charts', 'trends', 'sql', 'investigation', 'statistics']
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    industry: 'Design & Creative',
    category: 'Design & Creativity',
    difficulty: 'Beginner Friendly',
    shortDescription: 'Design how websites and apps look, feel, and work so they are fun and easy for anyone to use.',
    description: 'UI/UX Designers make technology human-friendly. Have you ever used an app that was confusing, ugly, or frustrating? A UI/UX designer solves that! "UI" means User Interface (the colors, buttons, and visual look), and "UX" means User Experience (how smooth and simple it feels to complete a task).',
    overview: 'You don’t need to know how to code to be a great designer. If you have an eye for clean aesthetics, love sketching ideas, and enjoy understanding human psychology and emotions, UI/UX is one of the most rewarding and creative careers in tech.',
    dayInTheLife: [
      { time: '10:00 AM', activity: 'Inspiration & Coffee: Browsing creative designs on Mobbin or Dribbble for fresh layout ideas.' },
      { time: '10:30 AM', activity: 'User Interview: Chatting with an actual college student for 20 minutes to watch how they use the app and listen to what confuses them.' },
      { time: '12:00 PM', activity: 'Pen & Paper Sketching: Drawing 4 quick rough layouts for a simplified checkout screen.' },
      { time: '1:00 PM', activity: 'Lunch & Relax: Relaxing with design teammates.' },
      { time: '2:00 PM', activity: 'Figma Time: Turning your paper sketch into high-resolution screens with friendly fonts, vibrant buttons, and smooth animations.' },
      { time: '4:00 PM', activity: 'Developer Hand-off: Walking the engineers through the prototype so they know how the buttons should behave when tapped.' }
    ],
    salaryInsights: {
      entryLevel: '₹4.0 - ₹8.5 LPA (India) / $65,000 - $90,000 (US)',
      growth: 'Companies realize good design beats bad design every time; huge demand in startups',
      disclaimer: 'Based on industry averages. A great Figma case study portfolio is 10x more important than a degree.'
    },
    pros: [
      'No hardcore math or coding required: Focus on creativity, colors, and empathy',
      'Visible pride: You can pull out your phone and show friends the exact app you designed',
      'Fun, collaborative work with lots of visual creativity'
    ],
    cons: [
      'Subjective feedback: People often have different opinions on colors and layouts',
      'Requires revisions: You will tweak and polish designs based on user tests'
    ],
    responsibilities: [
      'Listen to users to understand what makes an app confusing or hard to use',
      'Sketch quick wireframes (blueprints) for new app screens',
      'Pick clean fonts, pleasing color palettes, and friendly icons',
      'Build interactive clickable prototypes in Figma that feel like a real app'
    ],
    requiredSkills: [
      { name: 'Figma (Design Tool)', level: 'Beginner Friendly', category: 'Software', weight: 0.9, simpleDesc: 'The standard app used by designers worldwide to create screen mockups' },
      { name: 'User Empathy', level: 'Natural Aptitude', category: 'Thinking', weight: 0.85, simpleDesc: 'Caring about the user and spotting when something feels confusing' },
      { name: 'Visual Layout & Typography', level: 'Beginner', category: 'Aesthetics', weight: 0.8, simpleDesc: 'Knowing where to place text, headings, and buttons so it looks neat' },
      { name: 'Usability Testing', level: 'Beginner', category: 'Research', weight: 0.75, simpleDesc: 'Watching real people try your design to see where they get stuck' }
    ],
    preferredEducation: 'Any background! Graphic design, psychology, literature, or engineering graduates all succeed with a strong Figma portfolio.',
    exampleTasks: [
      'Redesign a messy payment screen so users can checkout in 2 taps',
      'Create an onboarding tour that explains how an app works to first-time users',
      'Design accessible buttons so elderly people can read text easily'
    ],
    learningResources: [
      { title: 'Figma for Beginners (Official YouTube Course)', url: 'https://youtube.com', type: 'Free Videos', free: true },
      { title: 'Laws of UX (Easy rules for making apps simple to use)', url: 'https://lawsofux.com', type: 'Visual Guide', free: true },
      { title: 'Refactoring UI (Quick practical visual tips)', url: 'https://www.refactoringui.com', type: 'Design Book', free: false },
      { title: 'Mobbin (Look at how famous apps like Airbnb & Spotify design screens)', url: 'https://mobbin.com', type: 'Inspiration', free: true }
    ],
    simulationId: 'sim-ui-ux-designer',
    matchKeywords: ['design', 'ui', 'ux', 'figma', 'creative', 'art', 'empathy', 'prototyping', 'visuals']
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Defender',
    industry: 'Security & Defense',
    category: 'Protection & Safety',
    difficulty: 'Intermediate',
    shortDescription: 'Protect people and companies from hackers, scammers, and digital security threats.',
    description: 'Cybersecurity Analysts are the digital bodyguards of the internet. They protect bank accounts, hospital patient records, and company data from hackers and online thieves. They monitor network activity, spot suspicious logins, and prevent digital attacks before they cause harm.',
    overview: 'If you are intrigued by ethical hacking, digital mystery-solving, and keeping people safe from cyber criminals, cybersecurity offers incredible job security and thrilling, puzzle-like investigations.',
    dayInTheLife: [
      { time: '9:30 AM', activity: 'Security Briefing: Checking global cyber threat alerts for new zero-day vulnerabilities.' },
      { time: '11:00 AM', activity: 'Investigating an Alert: A notification shows 500 failed password attempts on an employee account in 2 minutes. You block the attacker’s IP address.' },
      { time: '1:00 PM', activity: 'Lunch & Cyber News: Catching up with latest security podcasts.' },
      { time: '2:30 PM', activity: 'Vulnerability Scan: Testing company servers to make sure all security patches and updates are properly installed.' },
      { time: '4:00 PM', activity: 'Phishing Awareness Simulation: Creating a friendly test email to teach teammates how to spot fake scam links.' }
    ],
    salaryInsights: {
      entryLevel: '₹5.0 - ₹9.5 LPA (India) / $75,000 - $100,000 (US)',
      growth: 'Massive global shortage of security professionals; exceptional long-term stability',
      disclaimer: 'Certifications like CompTIA Security+ give freshers a huge hiring advantage.'
    },
    pros: [
      'Heroic mission: You directly protect people from cyber scams and data theft',
      'High job security: As cyber attacks rise, every company needs defenders',
      'Exciting challenge: Constant cat-and-mouse puzzle against clever threats'
    ],
    cons: [
      'Can be urgent: If a breach happens, you may need to respond quickly',
      'Steeper technical curve: You need to learn how networks and operating systems communicate'
    ],
    responsibilities: [
      'Watch monitoring dashboards for unusual traffic or unauthorized access',
      'Help teammates identify scam emails (phishing) before clicking suspicious links',
      'Scan servers and software for known security weaknesses',
      'Write short reports explaining how an attack was stopped'
    ],
    requiredSkills: [
      { name: 'Basic Networking', level: 'Beginner', category: 'Concepts', weight: 0.85, simpleDesc: 'Understanding IP addresses, Wi-Fi security, and how the internet connects' },
      { name: 'Security Defense Tools', level: 'Beginner', category: 'Tools', weight: 0.85, simpleDesc: 'Software that alerts you when someone tries a suspicious login' },
      { name: 'Linux Basics', level: 'Beginner', category: 'Operating Systems', weight: 0.75, simpleDesc: 'Simple terminal commands used by servers worldwide' },
      { name: 'Attention to Detail', level: 'Natural Aptitude', category: 'Mindset', weight: 0.85, simpleDesc: 'Spotting strange patterns that others might miss' }
    ],
    preferredEducation: 'B.Tech / B.Sc in Computer Science, IT, or industry certifications like CompTIA Security+, CEH.',
    exampleTasks: [
      'Identify and stop an automated bot attempting password guesses',
      'Verify that all company laptops have hard drive encryption enabled',
      'Teach colleagues how to spot a fake bank login email'
    ],
    learningResources: [
      { title: 'TryHackMe (Learn cybersecurity in gamified browser rooms)', url: 'https://tryhackme.com', type: 'Hands-on Labs', free: true },
      { title: 'OverTheWire Bandit (Fun terminal puzzle game for beginners)', url: 'https://overthewire.org', type: 'Interactive Game', free: true },
      { title: 'Professor Messer Security+ Free Video Training', url: 'https://www.professormesser.com', type: 'Free Videos', free: true }
    ],
    simulationId: 'sim-cybersecurity-analyst',
    matchKeywords: ['security', 'cyber', 'hack', 'network', 'firewall', 'protection', 'defense', 'safety']
  },
  {
    id: 'digital-marketer',
    title: 'Digital Marketer',
    industry: 'Marketing & Social Media',
    category: 'Growth & Creative',
    difficulty: 'Beginner Friendly',
    shortDescription: 'Help cool products get noticed by the right audience through creative campaigns, social media, and search.',
    description: 'Digital Marketers are the voice of a product. If a great app launches but nobody knows about it, it fails. Digital Marketers create engaging social media posts, run online ads, collaborate with creators, and optimize Google search results so customers discover and love the brand.',
    overview: 'If you love storytelling, social media trends, psychology, and seeing your creative campaigns reach thousands of people, Digital Marketing is a fun, fast-moving field with low entry barriers.',
    dayInTheLife: [
      { time: '9:30 AM', activity: 'Social & Trends Check: Checking what memes, hashtags, or topics are trending on Twitter, Instagram, or LinkedIn.' },
      { time: '11:00 AM', activity: 'Ad Campaign Review: Checking yesterday’s Google or Meta ad results to see which headline got the most clicks.' },
      { time: '1:00 PM', activity: 'Team Lunch: Brainstorming fun campaign hooks with the creative team.' },
      { time: '2:30 PM', activity: 'Content Writing: Writing an exciting blog post or newsletter announcing a new product feature.' },
      { time: '4:00 PM', activity: 'A/B Testing: Setting up two different images for a landing page to see which one converts more signups.' }
    ],
    salaryInsights: {
      entryLevel: '₹3.5 - ₹7 LPA (India) / $55,000 - $75,000 (US)',
      growth: 'Huge freelance and remote agency opportunities worldwide',
      disclaimer: 'Based on marketing industry reports. Real experience managing live ad budgets boosts starting salaries.'
    },
    pros: [
      'Very creative and fun: You experiment with video ideas, copy, and campaigns',
      'Accessible for all majors: English, Arts, Commerce, or Science students all thrive',
      'Instant feedback: You can see how many people clicked or shared your work within hours'
    ],
    cons: [
      'Algorithms change frequently: Social media platforms update rules regularly',
      'Requires staying updated: Trends move fast and require continuous curiosity'
    ],
    responsibilities: [
      'Create catchy marketing posts, newsletters, and ad headlines',
      'Optimize blog articles so they appear on page 1 of Google (SEO)',
      'Manage advertising budgets on Google and Instagram to bring in customers',
      'Check analytics to see which campaigns made people buy or signup'
    ],
    requiredSkills: [
      { name: 'Creative Copywriting', level: 'Beginner', category: 'Writing', weight: 0.85, simpleDesc: 'Writing friendly, persuasive sentences that make people curious' },
      { name: 'Social Media & Trends', level: 'Beginner', category: 'Content', weight: 0.8, simpleDesc: 'Knowing how to create content that resonates with audiences' },
      { name: 'Google Search Basics (SEO)', level: 'Beginner', category: 'Search', weight: 0.85, simpleDesc: 'Helping your website show up when people search for answers' },
      { name: 'Campaign Analytics', level: 'Beginner', category: 'Analytics', weight: 0.75, simpleDesc: 'Reading simple charts to see how many people visited from your post' }
    ],
    preferredEducation: 'Any background! Communications, Business, Literature, or self-taught marketers with personal social media or blog projects.',
    exampleTasks: [
      'Write a 3-email welcome series for new app users',
      'Run a ₹500 test ad on Instagram and measure how many people clicked',
      'Improve website headlines to increase signups by 15%'
    ],
    learningResources: [
      { title: 'HubSpot Academy Inbound Marketing (Free Certificate)', url: 'https://academy.hubspot.com', type: 'Free Course', free: true },
      { title: 'Google Digital Garage: Fundamentals of Digital Marketing', url: 'https://grow.google', type: 'Free Certification', free: true },
      { title: 'Backlinko SEO Beginner Guide', url: 'https://backlinko.com', type: 'Free Guide', free: true }
    ],
    simulationId: 'sim-digital-marketer',
    matchKeywords: ['marketing', 'social media', 'creative', 'writing', 'ads', 'growth', 'seo', 'content']
  },
  {
    id: 'project-manager',
    title: 'Project Coordinator / Manager',
    industry: 'Management & Tech',
    category: 'Leadership & Teamwork',
    difficulty: 'Beginner to Intermediate',
    shortDescription: 'Lead team members, organize timelines, and make sure cool projects launch smoothly without stress.',
    description: 'Project Managers are the captains of the team. Imagine you want to build a rocket or launch a new game. You have coders, artists, writers, and marketers. The Project Manager brings everyone together, sets realistic deadlines, clears roadblocks, and keeps the team happy and focused.',
    overview: 'If you are naturally organized, enjoy communicating with diverse people, love keeping things on track, and want to guide big ideas into reality, Project Management is one of the highest-paying leadership tracks in tech.',
    dayInTheLife: [
      { time: '9:30 AM', activity: 'Daily Standup: Leading a fun 15-minute sync with developers and designers to remove any roadblocks.' },
      { time: '10:30 AM', activity: 'Roadblock Clearing: A designer is waiting for content from the marketing team; you connect them so work keeps moving.' },
      { time: '1:00 PM', activity: 'Lunch with Teammates: Building team rapport and chatting about weekend plans.' },
      { time: '2:30 PM', activity: 'Schedule Planning in Trello/Jira: Breaking down a big upcoming app launch into small 2-week milestones.' },
      { time: '4:00 PM', activity: 'Executive Update: Sharing a quick bulleted progress report with company leaders showing everything is on schedule.' }
    ],
    salaryInsights: {
      entryLevel: '₹4.5 - ₹8.5 LPA (India) / $70,000 - $95,000 (US)',
      growth: 'Fast-track to senior product management, operations leadership, and executive roles',
      disclaimer: 'Based on management survey data. Strong communication skills and leadership confidence stand out.'
    },
    pros: [
      'Broad view: You see how the whole company fits together, not just one piece',
      'Leadership track: Fastest path to management and strategic decision making',
      'People-oriented: Great for extroverts and natural organizers'
    ],
    cons: [
      'Balancing schedules: Sometimes teams need encouragement to hit dates',
      'Lots of communication: Lots of meetings, messages, and follow-ups'
    ],
    responsibilities: [
      'Help the team break huge complex goals into simple daily tasks',
      'Keep track of timelines using visual boards (like Trello, Notion, or Jira)',
      'Spot risks or delays early and help find smart solutions',
      'Make sure everyone on the team has what they need to do their best work'
    ],
    requiredSkills: [
      { name: 'Clear Communication', level: 'Natural Aptitude', category: 'People Skills', weight: 0.9, simpleDesc: 'Explaining things clearly and keeping everyone on the same page' },
      { name: 'Team Planning (Agile/Scrum)', level: 'Beginner', category: 'Methodology', weight: 0.85, simpleDesc: 'The friendly framework tech teams use to work in 2-week bursts' },
      { name: 'Organization & Follow-up', level: 'Natural Aptitude', category: 'Habits', weight: 0.85, simpleDesc: 'Keeping track of to-do lists and deadlines without forgetting things' },
      { name: 'Empathy & Conflict Resolution', level: 'Soft Skill', category: 'Leadership', weight: 0.8, simpleDesc: 'Helping teammates resolve disagreements calmly' }
    ],
    preferredEducation: 'Any college degree. People with strong organization, student club leadership, or team sports experience thrive naturally.',
    exampleTasks: [
      'Organize a 2-week sprint plan for launching an app update',
      'Help a designer and developer agree on a deadline',
      'Send a weekly 1-minute summary email to the team'
    ],
    learningResources: [
      { title: 'Google Project Management Certificate (Coursera)', url: 'https://grow.google', type: 'Course', free: false },
      { title: 'Scrum in 10 Minutes (Atlassian Guide)', url: 'https://www.atlassian.com/agile/scrum', type: 'Free Guide', free: true },
      { title: 'Trello Beginner Guides & Video Tutorials', url: 'https://trello.com/guide', type: 'Free Tutorial', free: true }
    ],
    simulationId: null,
    matchKeywords: ['management', 'leadership', 'team', 'planning', 'organization', 'coordination', 'communication']
  }
];
