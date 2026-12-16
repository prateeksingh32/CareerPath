// ============================================================================
// CAREERPATH QUESTION BANK: UI/UX DESIGNER (30 Questions: 10 Easy, 10 Medium, 10 Hard)
// Fictional E-Commerce Company: CareerPath
// ============================================================================

export const uiUxDesignerQuestions = [
  // --------------------------------------------------------------------------
  // LEVEL 1: EASY (BEGINNER) - 10 QUESTIONS
  // Focus: UI vs UX difference, visual hierarchy, button touch targets, color contrast
  // --------------------------------------------------------------------------
  {
    id: 'ux-l1-q1',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 1,
    title: 'Understanding UI vs UX',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'UI and UX are closely related, but they focus on different parts of product design.',
      keyTerms: [
        { term: 'User Interface (UI)', definition: 'The visual look and feel: buttons, typography, colors, spacing, and icons.' },
        { term: 'User Experience (UX)', definition: 'How the product feels to use: how easy, intuitive, and frictionless the journey is.' }
      ],
      realWorldExample: 'A smartphone case can look sleek and shiny (UI), but if it makes the phone slip out of your hand and blocks the charging port, it has terrible UX.',
      whatYouWillDo: 'Identify the primary focus of User Experience (UX) design.',
      microExample: 'UI is the paintbrush; UX is the journey and comfort of walking through the museum.'
    },
    instruction: 'What is the primary responsibility of User Experience (UX) design on CareerPath?',
    options: [
      {
        id: 'opt-a',
        text: 'Ensuring customers can easily find products, navigate pages, and checkout without confusion or frustration',
        isCorrect: true,
        explanation: 'Correct! UX focuses on the overall user journey, usability, information flow, and problem-solving.',
        skillPoints: { 'UX Principles': 100, 'Design Literacy': 95 }
      },
      {
        id: 'opt-b',
        text: 'Only choosing which shade of purple looks prettiest in the footer',
        isCorrect: false,
        explanation: 'Choosing colors is a small facet of visual UI design; UX encompasses the entire functional journey.',
        skillPoints: { 'UX Principles': 15 }
      },
      {
        id: 'opt-c',
        text: 'Repairing broken air conditioning units at the corporate office',
        isCorrect: false,
        explanation: 'That is facilities maintenance, not digital product design.',
        skillPoints: { 'UX Principles': 5 }
      },
      {
        id: 'opt-d',
        text: 'Writing backend database queries in SQL',
        isCorrect: false,
        explanation: 'Writing SQL is the role of developers and data analysts, not UX designers.',
        skillPoints: { 'UX Principles': 10 }
      }
    ],
    hint: 'Think about user satisfaction, ease of navigation, and frictionless purchasing.',
    explanation: 'While UI focuses on aesthetic presentation, UX focuses on human-centered usability, workflows, and task completion.',
    skillsAssessed: ['UX Principles', 'Design Literacy']
  },
  {
    id: 'ux-l1-q2',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 2,
    title: 'Visual Hierarchy on Product Cards',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Visual hierarchy guides the viewer’s eyes to the most important information first using size, contrast, and weight.',
      keyTerms: [
        { term: 'Visual Hierarchy', definition: 'Arranging elements in order of importance so users can scan quickly.' },
        { term: 'Call to Action (CTA)', definition: 'The primary button you want the user to click (e.g., "Add to Cart").' }
      ],
      realWorldExample: 'On a CareerPath product card, the product image and price must stand out before secondary details like the SKU number.',
      whatYouWillDo: 'Determine which element should have the strongest visual prominence.',
      microExample: 'Title and Price are big and bold; warranty fine print is small.'
    },
    instruction: 'On a CareerPath product listing card, which element should have the highest visual prominence (largest size and clear contrast)?',
    options: [
      {
        id: 'opt-a',
        text: 'The clear Product Image, Title, and Price with a prominent "Add to Cart" button',
        isCorrect: true,
        explanation: 'Spot on! Shoppers scan products by visual appearance, title, and cost. These elements must dominate the visual hierarchy.',
        skillPoints: { 'Visual Hierarchy': 100, 'UI Design': 95 }
      },
      {
        id: 'opt-b',
        text: 'The internal warehouse SKU code in giant 72px bold red font',
        isCorrect: false,
        explanation: 'Shoppers do not care about warehouse inventory barcode numbers; highlighting it confuses users.',
        skillPoints: { 'Visual Hierarchy': 15 }
      },
      {
        id: 'opt-c',
        text: 'A 500-word paragraph of legal terms and patent numbers',
        isCorrect: false,
        explanation: 'Legal terms clutter the product card and should be tucked away in expandable policies.',
        skillPoints: { 'Visual Hierarchy': 10 }
      },
      {
        id: 'opt-d',
        text: 'The date and time the website was originally built in 2021',
        isCorrect: false,
        explanation: 'Development timestamps are irrelevant to prospective buyers.',
        skillPoints: { 'Visual Hierarchy': 10 }
      }
    ],
    hint: 'What does a customer need to see first to decide whether they want to buy a product?',
    explanation: 'Effective visual hierarchy prioritizes the product photo, name, pricing, and main action button while de-emphasizing secondary metadata.',
    skillsAssessed: ['Visual Hierarchy', 'UI Design']
  },
  {
    id: 'ux-l1-q3',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 3,
    title: 'Color Contrast for Accessibility',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Millions of users have low vision or view screens outdoors in bright sunlight. Text must have strong contrast against its background.',
      keyTerms: [
        { term: 'Contrast Ratio', definition: 'The difference in luminance between text foreground and its background.' },
        { term: 'WCAG', definition: 'Web Content Accessibility Guidelines (recommends at least 4.5:1 contrast for normal text).' }
      ],
      realWorldExample: 'Putting light yellow text on a pure white background makes product prices impossible to read.',
      whatYouWillDo: 'Identify the color combination that provides accessible, high-contrast readability.',
      microExample: 'Dark grey text (#1f2937) on white background (#ffffff) = 12:1 ratio (Super clear).'
    },
    instruction: 'Which of the following color pairings provides the best, most readable contrast for product descriptions on CareerPath?',
    options: [
      {
        id: 'opt-a',
        text: 'Dark Charcoal (#1e293b) text on a Clean White (#ffffff) background',
        isCorrect: true,
        explanation: 'Correct! This combination offers an exceptional contrast ratio of ~15:1, easily passing WCAG AAA accessibility standards.',
        skillPoints: { 'Accessibility (A11y)': 100, 'Color Theory': 95 }
      },
      {
        id: 'opt-b',
        text: 'Light Grey (#d1d5db) text on a Light White (#f9fafb) background',
        isCorrect: false,
        explanation: 'Extremely poor contrast (~1.4:1). It is nearly invisible for people with low vision or on mobile screens outdoors.',
        skillPoints: { 'Accessibility (A11y)': 10 }
      },
      {
        id: 'opt-c',
        text: 'Neon Yellow text on a Bright Orange background',
        isCorrect: false,
        explanation: 'Vibrating, clashing colors cause eye fatigue and fail basic accessibility guidelines.',
        skillPoints: { 'Accessibility (A11y)': 15 }
      },
      {
        id: 'opt-d',
        text: 'Pure Black text on a Dark Charcoal background',
        isCorrect: false,
        explanation: 'Dark-on-dark text is unreadable.',
        skillPoints: { 'Accessibility (A11y)': 10 }
      }
    ],
    hint: 'Look for dark text on a light background for maximum contrast.',
    explanation: 'High contrast ensures that all users, including those with visual impairments or on dim mobile screens, can read effortlessly.',
    skillsAssessed: ['Accessibility (A11y)', 'Color Theory']
  },
  {
    id: 'ux-l1-q4',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 4,
    title: 'Mobile Touch Targets: The Thumb Zone',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'On mobile phones, people tap with their thumbs, not tiny pixel-accurate mouse cursors. Buttons must be large enough to tap easily.',
      keyTerms: [
        { term: 'Touch Target', definition: 'The physical clickable area of a button on a touchscreen.' },
        { term: '48x48 dp Rule', definition: 'Apple and Google guidelines recommend minimum 44 to 48 pixel button sizes to prevent accidental taps.' }
      ],
      realWorldExample: 'If a "Checkout" button is only 12 pixels tall, users accidentally tap the banner ad next to it and get frustrated.',
      whatYouWillDo: 'Identify the recommended minimum touch target size for mobile buttons.',
      microExample: 'Minimum height = 44px to 48px.'
    },
    instruction: 'According to industry design standards (Apple & Google HIG), what is the recommended minimum height/width for interactive mobile buttons?',
    options: [
      {
        id: 'opt-a',
        text: 'At least 44px to 48px to allow easy, comfortable thumb tapping without misclicks',
        isCorrect: true,
        explanation: 'Spot on! 44–48 pixels corresponds to the physical width of an adult human fingertip, ensuring comfortable mobile ergonomics.',
        skillPoints: { 'Mobile UX': 100, 'Ergonomics': 95 }
      },
      {
        id: 'opt-b',
        text: '5 pixels wide so you can fit 100 buttons on the screen at once',
        isCorrect: false,
        explanation: 'A 5px button is microscopic on mobile and virtually impossible for human fingers to tap.',
        skillPoints: { 'Mobile UX': 10 }
      },
      {
        id: 'opt-c',
        text: 'Buttons should only be clickable with a microscope',
        isCorrect: false,
        explanation: 'Absurd requirement; buttons must be thumb-friendly.',
        skillPoints: { 'Mobile UX': 5 }
      },
      {
        id: 'opt-d',
        text: 'Exactly 2,000 pixels so one button takes up 3 screens',
        isCorrect: false,
        explanation: 'Buttons taking up multiple viewports would make navigating the store impossible.',
        skillPoints: { 'Mobile UX': 10 }
      }
    ],
    hint: 'Human thumbs need approximately 44 to 48 pixels of physical surface area.',
    explanation: 'Adhering to mobile touch target guidelines eliminates "fat-finger" misclicks and dramatically reduces cart abandonment on mobile.',
    skillsAssessed: ['Mobile UX', 'Ergonomics']
  },
  {
    id: 'ux-l1-q5',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 5,
    title: 'Match Design Stages to Deliverables',
    type: 'matching',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Designers work through stages: from rough pencil sketches to interactive, pixel-perfect clickable prototypes.',
      keyTerms: [
        { term: 'Wireframe', definition: 'Low-fidelity skeletal outline focusing on layout and content structure without colors.' },
        { term: 'Mockup', definition: 'High-fidelity visual design showing exact fonts, colors, and final photography.' },
        { term: 'Prototype', definition: 'Interactive, clickable simulation showing transitions, page flows, and animations.' }
      ],
      realWorldExample: 'CareerPath tests a rough wireframe with 5 users before spending weeks creating final high-res 3D graphics.',
      whatYouWillDo: 'Match each design artifact to its correct definition.',
      microExample: 'Wireframe = blueprints; Prototype = clickable simulation.'
    },
    instruction: 'Match each UX design deliverable with its primary purpose:',
    matchingPairs: [
      { id: 'd1', left: 'Low-Fidelity Wireframe', right: 'Quick black-and-white structural layout to validate page flow and content hierarchy' },
      { id: 'd2', left: 'High-Fidelity Mockup', right: 'Pixel-perfect visual design with final brand colors, typography, and product imagery' },
      { id: 'd3', left: 'Interactive Prototype', right: 'Clickable simulation used for usability testing to observe real user behavior' }
    ],
    hint: 'Wireframe is skeletal; Mockup is visual; Prototype is clickable.',
    explanation: 'Progressing from wireframes to prototypes allows design teams to catch usability flaws early when changes are cheap and fast to make.',
    skillsAssessed: ['Design Process', 'Prototyping']
  },
  {
    id: 'ux-l1-q6',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 6,
    title: 'True or False: Form Length vs Conversion',
    type: 'true-false',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Every additional field a customer must fill out creates cognitive friction and increases the likelihood they give up.',
      keyTerms: [
        { term: 'Form Friction', definition: 'The mental effort and time required to complete required form inputs.' },
        { term: 'Conversion Optimization', definition: 'Streamlining flows to maximize completed customer actions.' }
      ],
      realWorldExample: 'Asking a customer for their fax number, mother’s maiden name, and high school mascot during checkout causes people to abandon.',
      whatYouWillDo: 'Evaluate whether adding more mandatory form fields generally hurts or helps conversion.',
      microExample: 'Short form (3 fields) converts 2x better than long form (15 fields).'
    },
    instruction: 'Statement: "Adding 10 extra mandatory fields (like requesting fax number and favorite color) to the CareerPath checkout form will increase completed sales."',
    options: [
      {
        id: 'opt-true',
        text: 'True',
        isCorrect: false,
        explanation: 'False! Excessive form fields create friction and cause customers to abandon their carts.',
        skillPoints: { 'Form Design': 10 }
      },
      {
        id: 'opt-false',
        text: 'False',
        isCorrect: true,
        explanation: 'Correct! Reducing unnecessary form fields and offering guest checkout consistently increases conversion rates.',
        skillPoints: { 'Form Design': 100, 'Conversion UX': 95 }
      }
    ],
    hint: 'Do shoppers enjoy filling out dozens of unnecessary form fields on their phones?',
    explanation: 'Checkout forms should collect strictly essential delivery and payment info; friction reduction directly drives revenue.',
    skillsAssessed: ['Form Design', 'Conversion UX']
  },
  {
    id: 'ux-l1-q7',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 7,
    title: 'Usability: Clear Error Messages',
    type: 'single-choice',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'When users make a mistake (e.g., typing an invalid pin code), error messages must explain exactly what went wrong and how to fix it.',
      keyTerms: [
        { term: 'Inline Validation', definition: 'Showing helpful feedback directly beside the field as soon as the user enters data.' },
        { term: 'Actionable Error', definition: 'An error message that clearly instructs the user on what action will fix the problem.' }
      ],
      realWorldExample: 'A customer types "5600" instead of 6 digits for their Bengaluru postal code.',
      whatYouWillDo: 'Choose the most user-friendly and actionable error message.',
      microExample: 'Bad: "Error 0x489". Good: "Please enter a valid 6-digit postal code."'
    },
    instruction: 'Which error message is the most beginner-friendly and helpful when a user mistypes their postal code during CareerPath checkout?',
    options: [
      {
        id: 'opt-a',
        text: '"Please enter a valid 6-digit postal code (e.g. 560001) so we can calculate delivery dates."',
        isCorrect: true,
        explanation: 'Spot on! It explains what is missing (needs 6 digits), provides a concrete example, and clarifies why it is needed.',
        skillPoints: { 'Microcopy & UX Writing': 100, 'Error Handling UX': 95 }
      },
      {
        id: 'opt-b',
        text: '"FATAL SYSTEM CRASH: INVALID_POSTAL_EXCEPTION_0x889B"',
        isCorrect: false,
        explanation: 'Cryptic technical codes terrify everyday shoppers and make them think the website is broken.',
        skillPoints: { 'Microcopy & UX Writing': 10 }
      },
      {
        id: 'opt-c',
        text: '"You failed. Try again."',
        isCorrect: false,
        explanation: 'Blaming the user with blunt, hostile language damages brand trust.',
        skillPoints: { 'Microcopy & UX Writing': 10 }
      },
      {
        id: 'opt-d',
        text: 'Show no message at all and silently wipe the entire form clean',
        isCorrect: false,
        explanation: 'Silent failures frustrate users and force them to re-enter all their information from scratch.',
        skillPoints: { 'Microcopy & UX Writing': 5 }
      }
    ],
    hint: 'Look for the message that provides a helpful example and polite, actionable instructions.',
    explanation: 'Effective UX writing (microcopy) guides users calmly through mistakes with clear remedies rather than technical jargon.',
    skillsAssessed: ['Microcopy & UX Writing', 'Error Handling UX']
  },
  {
    id: 'ux-l1-q8',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 8,
    title: 'Ordering: The E-Commerce Checkout Journey',
    type: 'ordering',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'A logical checkout flow reduces cognitive load by taking the user step-by-step through the purchase journey.',
      keyTerms: [
        { term: 'User Flow', definition: 'The sequential path a customer follows to achieve their goal on a website.' }
      ],
      realWorldExample: 'A customer finds a smartwatch on CareerPath and completes their order.',
      whatYouWillDo: 'Arrange the standard shopping checkout steps in the natural, frictionless order.',
      microExample: 'Cart Review -> Shipping Address -> Payment Method -> Order Confirmation.'
    },
    instruction: 'Arrange these four checkout steps in the standard, frictionless user flow for CareerPath:',
    orderingItems: [
      { id: 'c1', text: 'Cart Review: Verify selected items, quantities, and apply promo discount codes', correctOrder: 1 },
      { id: 'c2', text: 'Shipping Details: Enter delivery address and choose standard or express shipping', correctOrder: 2 },
      { id: 'c3', text: 'Payment Method: Select UPI, credit card, or net banking and review final bill', correctOrder: 3 },
      { id: 'c4', text: 'Confirmation Screen: Display order ID, delivery tracker, and email receipt', correctOrder: 4 }
    ],
    hint: 'You review your cart before entering shipping, and enter shipping before paying.',
    explanation: 'Following established mental models prevents confusion and aligns with customer expectations.',
    skillsAssessed: ['User Journey Mapping', 'E-Commerce UX']
  },
  {
    id: 'ux-l1-q9',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 9,
    title: 'Workplace Decision: Redesigning a Cluttered Homepage',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'When every element screams for attention with flashing banners and popups, nothing gets noticed. White space gives designs room to breathe.',
      keyTerms: [
        { term: 'White Space (Negative Space)', definition: 'The empty area between and around design elements that creates visual balance and focus.' },
        { term: 'Cognitive Overload', definition: 'When too much information on screen overwhelms the user’s working memory.' }
      ],
      realWorldExample: 'Stakeholders ask to put 14 different animated popups, 8 blinking banners, and auto-playing music on the CareerPath homepage.',
      whatYouWillDo: 'Advocate for a clean, user-centered homepage design.',
      microExample: 'Focus on 1 strong hero banner + search bar + clean curated category tiles.'
    },
    instruction: 'Three department managers each demand their banner be placed at the very top of the homepage with blinking animations. How should the UX Designer respond?',
    options: [
      {
        id: 'opt-a',
        text: 'Advocate for customer focus: show data proving clutter causes cognitive overload. Propose a clean primary hero carousel or curated category tiles with generous white space.',
        isCorrect: true,
        explanation: 'Spot on! Designers must advocate for the end user using usability data to defend against clutter and cognitive overload.',
        skillPoints: { 'Stakeholder Management': 100, 'Design Advocacy': 95 }
      },
      {
        id: 'opt-b',
        text: 'Add all 14 banners at once and make them all flash neon red with auto-playing trumpet sounds',
        isCorrect: false,
        explanation: 'This creates an unusable, spammy experience that will drive shoppers away.',
        skillPoints: { 'Stakeholder Management': 10 }
      },
      {
        id: 'opt-c',
        text: 'Delete the entire website and tell stakeholders you are on vacation',
        isCorrect: false,
        explanation: 'Unprofessional behavior.',
        skillPoints: { 'Stakeholder Management': 5 }
      },
      {
        id: 'opt-d',
        text: 'Make the text so tiny that nobody can read any of the banners',
        isCorrect: false,
        explanation: 'Violates basic accessibility and usability standards.',
        skillPoints: { 'Stakeholder Management': 10 }
      }
    ],
    hint: 'Designers protect the user experience by using data to balance stakeholder requests with clean visual hierarchy.',
    explanation: 'Generous negative space and clear prioritization allow customers to find what they want quickly without feeling overwhelmed.',
    skillsAssessed: ['Stakeholder Management', 'Design Advocacy']
  },
  {
    id: 'ux-l1-q10',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 10,
    title: 'Numerical: Usability Task Completion Rate',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'In usability testing, researchers observe a sample group of real users attempting a task to measure the Task Completion Rate.',
      keyTerms: [
        { term: 'Task Completion Rate', definition: '(Successful Users ÷ Total Users Tested) × 100%' }
      ],
      realWorldExample: 'You invite 10 everyday shoppers to try finding and applying a promo code on the new CareerPath mobile checkout prototype.',
      whatYouWillDo: 'Calculate the task completion percentage given the test results.',
      microExample: '8 out of 10 succeeded = 80% completion rate.'
    },
    instruction: 'In a moderated usability test with 20 participants, 17 users successfully completed the checkout flow on mobile without needing assistance. What was the Task Completion Rate?',
    options: [
      {
        id: 'opt-a',
        text: '85% (17 successful users ÷ 20 total participants = 85%)',
        isCorrect: true,
        explanation: 'Correct! 17 / 20 = 0.85 or 85%. An 85% task completion rate is a strong benchmark, though analyzing why the remaining 3 failed will uncover friction points.',
        skillPoints: { 'Usability Testing': 100, 'UX Research': 95 }
      },
      {
        id: 'opt-b',
        text: '17%',
        isCorrect: false,
        explanation: '17 is the raw count of users, not the percentage.',
        skillPoints: { 'Usability Testing': 20 }
      },
      {
        id: 'opt-c',
        text: '50%',
        isCorrect: false,
        explanation: 'Math error. 17 out of 20 is significantly higher than half (50%).',
        skillPoints: { 'Usability Testing': 15 }
      },
      {
        id: 'opt-d',
        text: '100%',
        isCorrect: false,
        explanation: 'Not 100%, since 3 participants got stuck and could not complete the task.',
        skillPoints: { 'Usability Testing': 10 }
      }
    ],
    hint: 'Divide 17 by 20 and multiply by 100 to find the percentage.',
    explanation: 'Task completion rate is the foundational quantitative metric in usability benchmarking.',
    skillsAssessed: ['Usability Testing', 'UX Research']
  },

  // --------------------------------------------------------------------------
  // LEVEL 2: MEDIUM (INTERMEDIATE) - 10 QUESTIONS
  // Focus: Nielsen’s Heuristics, Information Architecture, Mobile Navigation, Accessibility WCAG AA
  // --------------------------------------------------------------------------
  {
    id: 'ux-l2-q1',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 1,
    title: 'Nielsen\'s Heuristic: Visibility of System Status',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Jakob Nielsen defined 10 general rules of thumb for interaction design. The first is "Visibility of System Status": the system should always keep users informed about what is going on through timely feedback.',
      keyTerms: [
        { term: 'System Status Visibility', definition: 'Providing immediate visual feedback (like spinners, progress bars, or toast alerts) when actions take time.' }
      ],
      realWorldExample: 'A customer clicks "Authorize Payment" and the screen freezes for 6 seconds without any spinner. The user thinks it crashed and clicks again.',
      whatYouWillDo: 'Identify how to satisfy this heuristic during payment authorization.',
      microExample: 'Show a loading indicator: "Processing payment securely with your bank..."'
    },
    instruction: 'How should CareerPath satisfy Nielsen’s "Visibility of System Status" heuristic when a customer authorizes a credit card payment?',
    options: [
      {
        id: 'opt-a',
        text: 'Display a clear loading state with a spinner and text: "Securing payment with your bank, please do not refresh..."',
        isCorrect: true,
        explanation: 'Correct! Keeping users informed reduces anxiety, prevents duplicate button clicks, and confirms the request is actively processing.',
        skillPoints: { 'Heuristic Evaluation': 100, 'Interaction Design': 95 }
      },
      {
        id: 'opt-b',
        text: 'Leave the screen completely frozen and silent for 10 seconds so the customer wonders if it crashed',
        isCorrect: false,
        explanation: 'Violates the heuristic; lack of feedback causes panic and duplicate clicks.',
        skillPoints: { 'Heuristic Evaluation': 10 }
      },
      {
        id: 'opt-c',
        text: 'Close the user\'s browser tab immediately',
        isCorrect: false,
        explanation: 'Abruptly terminating the window breaks the transaction.',
        skillPoints: { 'Heuristic Evaluation': 5 }
      },
      {
        id: 'opt-d',
        text: 'Play a loud alarm sound and turn the screen black',
        isCorrect: false,
        explanation: 'Alarmist UI causes alarm and confusion.',
        skillPoints: { 'Heuristic Evaluation': 5 }
      }
    ],
    hint: 'Think about keeping the user informed of the background progress.',
    explanation: 'Feedback loops give users confidence that the system is working on their request.',
    skillsAssessed: ['Heuristic Evaluation', 'Interaction Design']
  },
  {
    id: 'ux-l2-q2',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 2,
    title: 'Mobile Navigation: Bottom Bar vs Hamburger Menu',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'On mobile screens, core destinations should be within natural reach of the thumb at the bottom of the display.',
      keyTerms: [
        { term: 'Bottom Navigation Bar', definition: 'A persistent row of 3 to 5 icons at the base of the screen for top-level destinations.' },
        { term: 'Thumb Zone', definition: 'The comfortable arc at the lower half of a smartphone screen reachable without shifting hand grip.' }
      ],
      realWorldExample: 'CareerPath’s primary shopping tabs are: Home, Categories, Search, Cart, and Profile.',
      whatYouWillDo: 'Select the optimal mobile navigation pattern for top shopping actions.',
      microExample: 'Bottom tab bar with badges for cart count.'
    },
    instruction: 'For CareerPath\'s mobile app, what is the most ergonomic navigation pattern for top-level destinations (Home, Search, Cart, Account)?',
    options: [
      {
        id: 'opt-a',
        text: 'A persistent Bottom Navigation Bar located in the natural thumb zone with clear icons and labels',
        isCorrect: true,
        explanation: 'Spot on! Bottom bars allow 1-handed thumb navigation without reaching to the top corners of large modern smartphone screens.',
        skillPoints: { 'Mobile Ergonomics': 100, 'Information Architecture': 95 }
      },
      {
        id: 'opt-b',
        text: 'Hiding all links inside a tiny 10px menu icon placed in the top-left corner only',
        isCorrect: false,
        explanation: 'The top-left corner is the hardest reach for right-handed thumb navigation and hides key pages behind extra taps.',
        skillPoints: { 'Mobile Ergonomics': 20 }
      },
      {
        id: 'opt-c',
        text: 'Requiring users to shake their phone 3 times to open the cart',
        isCorrect: false,
        explanation: 'Gesture gimmicks are inaccessible and undiscoverable for everyday shoppers.',
        skillPoints: { 'Mobile Ergonomics': 5 }
      },
      {
        id: 'opt-d',
        text: 'Having no navigation at all and making users memorize URLs',
        isCorrect: false,
        explanation: 'Zero navigation makes an app unusable.',
        skillPoints: { 'Mobile Ergonomics': 5 }
      }
    ],
    hint: 'Which navigation pattern places core tabs at the bottom of the screen within easy reach of the thumb?',
    explanation: 'Bottom navigation bars provide persistent visibility and one-touch switching between core application sections.',
    skillsAssessed: ['Mobile Ergonomics', 'Information Architecture']
  },
  {
    id: 'ux-l2-q3',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 3,
    title: 'Match WCAG Accessibility Levels to Requirements',
    type: 'matching',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'The Web Content Accessibility Guidelines (WCAG) define three compliance tiers: Level A (minimum), Level AA (industry standard), and Level AAA (specialized).',
      keyTerms: [
        { term: 'WCAG 2.1 AA', definition: 'The standard legal compliance target for public e-commerce websites worldwide.' }
      ],
      realWorldExample: 'CareerPath ensures all buttons have aria-labels, high contrast, and keyboard focus outlines.',
      whatYouWillDo: 'Match each accessibility level to its real-world compliance requirement.',
      microExample: 'Level AA = 4.5:1 text contrast + full keyboard navigability.'
    },
    instruction: 'Match each WCAG accessibility level with its industry standard description:',
    matchingPairs: [
      { id: 'w1', left: 'Level A (Basic)', right: 'Essential baseline: all images have alt text and forms work without a mouse' },
      { id: 'w2', left: 'Level AA (Standard)', right: 'Global commercial benchmark: 4.5:1 color contrast and visible focus indicators' },
      { id: 'w3', left: 'Level AAA (Advanced)', right: 'Highest accessibility: 7:1 contrast ratio and sign language video interpretation' }
    ],
    hint: 'Level AA is the standard legal target for e-commerce stores.',
    explanation: 'Meeting WCAG AA compliance ensures the website is accessible to users with visual, motor, or auditory impairments while protecting against accessibility lawsuits.',
    skillsAssessed: ['Accessibility (A11y)', 'WCAG Compliance']
  },
  {
    id: 'ux-l2-q4',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 4,
    title: 'Form Usability: Floating Labels vs Static Labels',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Using placeholder text inside an input field as the only label causes problems: as soon as the user types, the placeholder disappears and they forget what was requested.',
      keyTerms: [
        { term: 'Disappearing Placeholder', definition: 'When hint text vanishes on input, causing users to lose track of what the field asks for.' },
        { term: 'Persistent Label', definition: 'A label positioned above or floating at the top edge of the input that stays visible at all times.' }
      ],
      realWorldExample: 'A customer enters their street name, then pauses: "Wait, was this field for Apartment Number or Street Address?"',
      whatYouWillDo: 'Select the most usable input label pattern for complex checkout forms.',
      microExample: 'Persistent top-aligned label that stays visible while typing.'
    },
    instruction: 'Why should CareerPath avoid using disappearing placeholder text as the only label for address fields on checkout?',
    options: [
      {
        id: 'opt-a',
        text: 'Because once the customer starts typing, the placeholder vanishes, making it easy to forget what field they are filling out and hard to verify errors',
        isCorrect: true,
        explanation: 'Spot on! Persistent labels remain visible while typing and during error review, reducing cognitive strain.',
        skillPoints: { 'Form Usability': 100, 'Cognitive Load': 95 }
      },
      {
        id: 'opt-b',
        text: 'Because placeholder text causes computer monitors to overheat',
        isCorrect: false,
        explanation: 'Placeholders have no impact on computer hardware temperatures.',
        skillPoints: { 'Form Usability': 10 }
      },
      {
        id: 'opt-c',
        text: 'Because placeholders are prohibited by the United Nations',
        isCorrect: false,
        explanation: 'Nonsense assertion.',
        skillPoints: { 'Form Usability': 5 }
      },
      {
        id: 'opt-d',
        text: 'Because web browsers only allow numbers inside placeholders',
        isCorrect: false,
        explanation: 'Placeholders support any text string.',
        skillPoints: { 'Form Usability': 10 }
      }
    ],
    hint: 'Think about what happens to placeholder text as soon as you type the first letter.',
    explanation: 'Top-aligned or floating labels keep field context visible before, during, and after data entry.',
    skillsAssessed: ['Form Usability', 'Cognitive Load']
  },
  {
    id: 'ux-l2-q5',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 5,
    title: 'Multiple Select: Eliminating Checkout Friction',
    type: 'multi-select',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Cart abandonment spikes when checkouts force unnecessary hurdles on shoppers. Smart UX removes friction at every step.',
      keyTerms: [
        { term: 'Guest Checkout', definition: 'Allowing customers to buy immediately with an email address without forcing account registration and password creation.' },
        { term: 'Autofill / Address Lookup', definition: 'Automatically populating City and State when a user enters their postal PIN code.' }
      ],
      realWorldExample: 'A shopper wants to buy a ₹299 charging cable in 30 seconds while on the train.',
      whatYouWillDo: 'Select TWO UX optimizations that dramatically speed up checkout and cut cart abandonment.',
      microExample: 'Guest checkout + PIN code auto-city fill.'
    },
    instruction: 'Which TWO UX design features directly reduce checkout abandonment on CareerPath? (Select 2)',
    options: [
      {
        id: 'opt-a',
        text: 'Offering a frictionless "Guest Checkout" option so users are not forced to create an account and password before buying',
        isCorrect: true,
        explanation: 'Correct! Forced account creation is one of the top 3 reasons customers abandon shopping carts.',
        skillPoints: { 'Checkout UX': 50, 'Conversion Optimization': 50 }
      },
      {
        id: 'opt-b',
        text: 'Auto-completing City and State as soon as the user enters their 6-digit postal PIN code',
        isCorrect: true,
        explanation: 'Correct! Auto-populating location data saves keystrokes and prevents delivery address typos.',
        skillPoints: { 'Checkout UX': 50, 'Form Ergonomics': 50 }
      },
      {
        id: 'opt-c',
        text: 'Requiring users to solve a 20-piece puzzle before unlocking the Pay button',
        isCorrect: false,
        explanation: 'Puzzles create extreme frustration and drive buyers away.',
        skillPoints: { 'Checkout UX': 0 }
      },
      {
        id: 'opt-d',
        text: 'Surprising customers with hidden ₹500 handling fees only on the very last payment screen',
        isCorrect: false,
        explanation: 'Hidden fees are a "dark pattern" that destroys trust and triggers immediate abandonment.',
        skillPoints: { 'Checkout UX': 0 }
      }
    ],
    hint: 'Look for guest checkout and postal code auto-completion.',
    explanation: 'Guest checkout and address auto-detection eliminate cognitive fatigue and respect the user’s time.',
    skillsAssessed: ['Checkout UX', 'Conversion Optimization']
  },
  {
    id: 'ux-l2-q6',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 6,
    title: 'Heuristic Evaluation: Error Prevention',
    type: 'single-choice',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Nielsen’s 5th Heuristic is "Error Prevention": Even better than good error messages is a careful design that prevents a problem from occurring in the first place.',
      keyTerms: [
        { term: 'Error Prevention', definition: 'Constraining choices or confirming critical actions before the user makes an irreversible mistake.' }
      ],
      realWorldExample: 'A customer accidentally clicks "Clear Cart" and loses 15 carefully curated items.',
      whatYouWillDo: 'Identify the design pattern that prevents accidental cart clearing.',
      microExample: 'Ask for confirmation: "Are you sure you want to empty your cart?" with an Undo option.'
    },
    instruction: 'How should CareerPath’s UI handle destructive actions like "Empty Shopping Cart" to satisfy the Error Prevention heuristic?',
    options: [
      {
        id: 'opt-a',
        text: 'Display a clear confirmation dialog ("Empty your cart?") and provide an immediate "Undo" notification banner',
        isCorrect: true,
        explanation: 'Correct! Confirming destructive actions and offering instant undo protects users from accidental slips and lost work.',
        skillPoints: { 'Error Prevention': 100, 'Heuristic Evaluation': 95 }
      },
      {
        id: 'opt-b',
        text: 'Instantly delete everything without asking and ban the customer’s IP address',
        isCorrect: false,
        explanation: 'Hostile and punitive UX.',
        skillPoints: { 'Error Prevention': 10 }
      },
      {
        id: 'opt-c',
        text: 'Place the "Empty Cart" button directly next to the "Checkout" button with the exact same color and shape',
        isCorrect: false,
        explanation: 'Placing destructive and primary buttons adjacent to each other with identical styling invites misclicks.',
        skillPoints: { 'Error Prevention': 10 }
      },
      {
        id: 'opt-d',
        text: 'Hide the cart contents permanently once added',
        isCorrect: false,
        explanation: 'Hiding items destroys transparency.',
        skillPoints: { 'Error Prevention': 5 }
      }
    ],
    hint: 'Think about confirming destructive actions and providing an undo safety net.',
    explanation: 'Preventing slips and mistakes through confirmation modals and undo snackbars creates a forgiving, stress-free user environment.',
    skillsAssessed: ['Error Prevention', 'Heuristic Evaluation']
  },
  {
    id: 'ux-l2-q7',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 7,
    title: 'Information Architecture: E-Commerce Category Hierarchy',
    type: 'ordering',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Information Architecture (IA) organizes products into logical parent and child categories so customers can find items in 3 clicks or less.',
      keyTerms: [
        { term: 'Taxonomy', definition: 'The classification structure of categories, subcategories, and product types.' },
        { term: 'Breadcrumb Navigation', definition: 'A trail of links showing where the current page sits in the site hierarchy (e.g., Home > Electronics > Audio > Headphones).' }
      ],
      realWorldExample: 'A shopper looking for Noise-Cancelling Over-Ear Headphones on CareerPath.',
      whatYouWillDo: 'Arrange the navigational hierarchy from broad parent category to specific product.',
      microExample: 'Electronics -> Audio -> Headphones -> Wireless Over-Ear.'
    },
    instruction: 'Arrange these four category taxonomy levels from broadest category down to the specific product SKU:',
    orderingItems: [
      { id: 't1', text: 'Top Department: Electronics & Tech', correctOrder: 1 },
      { id: 't2', text: 'Category: Audio & Sound', correctOrder: 2 },
      { id: 't3', text: 'Subcategory: Noise-Cancelling Headphones', correctOrder: 3 },
      { id: 't4', text: 'Product Detail: CareerPath SonicPro Wireless Headset (Black)', correctOrder: 4 }
    ],
    hint: 'Start with the highest-level department, narrow down to subcategory, and end on the specific product item.',
    explanation: 'Clean information architecture allows shoppers to drill down naturally and browse related alternatives.',
    skillsAssessed: ['Information Architecture', 'Taxonomy Design']
  },
  {
    id: 'ux-l2-q8',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 8,
    title: 'Workplace Decision: Ethical UX vs Dark Patterns',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'Dark Patterns are deceptive UI tricks designed to fool users into buying things they didn’t intend (e.g., pre-checking expensive insurance boxes).',
      keyTerms: [
        { term: 'Dark Pattern', definition: 'Manipulative design that tricks or coerces users against their best interests.' },
        { term: 'Ethical Design', definition: 'Transparent, honest UI that respects user autonomy and builds long-term loyalty.' }
      ],
      realWorldExample: 'A marketing manager asks the UX designer to sneak a pre-checked ₹499 monthly subscription into the checkout cart without making it obvious.',
      whatYouWillDo: 'Decide the ethical and professional response.',
      microExample: 'Refuse deceptive dark patterns; offer clear opt-in with transparent pricing.'
    },
    instruction: 'A business stakeholder asks you to make the "Subscribe to Paid Warranty" checkbox pre-checked and hide the monthly cost in tiny light grey text. What is the correct UX response?',
    options: [
      {
        id: 'opt-a',
        text: 'Refuse the dark pattern. Advocate for an explicit, transparent opt-in with clear benefits and pricing, explaining that deceptive tricks damage customer trust and trigger chargebacks.',
        isCorrect: true,
        explanation: 'Spot on! Professional designers adhere to ethical design principles. Sneaking charges destroys brand reputation and violates consumer protection laws.',
        skillPoints: { 'Design Ethics': 100, 'Customer Advocacy': 95 }
      },
      {
        id: 'opt-b',
        text: 'Make the text completely invisible and charge the user 10 times',
        isCorrect: false,
        explanation: 'Fraudulent and illegal.',
        skillPoints: { 'Design Ethics': 0 }
      },
      {
        id: 'opt-c',
        text: 'Agree immediately because tricks are fun',
        isCorrect: false,
        explanation: 'Violates design codes of conduct.',
        skillPoints: { 'Design Ethics': 5 }
      },
      {
        id: 'opt-d',
        text: 'Put a picture of a dancing cat over the price',
        isCorrect: false,
        explanation: 'Unprofessional.',
        skillPoints: { 'Design Ethics': 5 }
      }
    ],
    hint: 'Deceptive design destroys trust and leads to refunds; transparent design builds enduring customer loyalty.',
    explanation: 'Ethical design treats customers with honesty. Opt-in choices should always be intentional and clearly communicated.',
    skillsAssessed: ['Design Ethics', 'Customer Advocacy']
  },
  {
    id: 'ux-l2-q9',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 9,
    title: 'Fitts\'s Law: CTA Placement & Reachability',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Fitts\'s Law states that the time required to rapidly move to a target is a function of the target’s distance and size.',
      keyTerms: [
        { term: 'Fitts\'s Law', definition: 'Bigger and closer targets are faster and easier for users to click/tap.' },
        { term: 'Sticky Bottom Bar', definition: 'A checkout bar that stays pinned to the bottom of the mobile viewport as the user scrolls.' }
      ],
      realWorldExample: 'A customer scrolls down a 3-page product description. When they decide to buy, where is the "Add to Cart" button?',
      whatYouWillDo: 'Identify how Fitts’s Law informs mobile CTA button design.',
      microExample: 'Pin a large full-width "Add to Cart" button to the bottom of the mobile screen.'
    },
    instruction: 'How does applying Fitts\'s Law improve the mobile product detail page on CareerPath?',
    options: [
      {
        id: 'opt-a',
        text: 'By using a sticky, full-width "Add to Cart" button pinned to the bottom of the viewport so it is always large and immediately reachable by the thumb regardless of scroll position',
        isCorrect: true,
        explanation: 'Correct! By keeping the button close to the thumb (zero scrolling distance) and large (full width), Fitts\'s Law predicts maximum tapping speed and minimum effort.',
        skillPoints: { 'Interaction Physics': 100, 'Fitts\'s Law': 95 }
      },
      {
        id: 'opt-b',
        text: 'By hiding the button at the very top of the page so users must scroll up 5 times to find it',
        isCorrect: false,
        explanation: 'Increasing target distance and hiding it violates Fitts\'s Law and increases purchase friction.',
        skillPoints: { 'Interaction Physics': 15 }
      },
      {
        id: 'opt-c',
        text: 'By making the button shrink to 1 pixel when the user scrolls',
        isCorrect: false,
        explanation: 'Tiny targets are nearly impossible to acquire.',
        skillPoints: { 'Interaction Physics': 10 }
      },
      {
        id: 'opt-d',
        text: 'Fitts\'s Law is a law of gravity that makes phones fall to the floor',
        isCorrect: false,
        explanation: 'Fitts\'s Law is an established human-computer interaction (HCI) principle, not Newtonian gravity.',
        skillPoints: { 'Interaction Physics': 5 }
      }
    ],
    hint: 'Think about making the button large and placing it right where the user\'s thumb already rests.',
    explanation: 'Minimizing distance and maximizing target area makes primary purchase actions effortless.',
    skillsAssessed: ['Interaction Physics', 'Fitts\'s Law']
  },
  {
    id: 'ux-l2-q10',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 10,
    title: 'Numerical: Usability System Usability Scale (SUS) Score',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'The System Usability Scale (SUS) is an industry-standard 10-item questionnaire measuring usability on a 0 to 100 scale.',
      keyTerms: [
        { term: 'SUS Benchmark', definition: 'The industry average SUS score is 68. Scores above 80 are considered excellent (Grade A).' }
      ],
      realWorldExample: 'CareerPath tests its new 1-click checkout redesign with 50 customers. The calculated average score is 84.',
      whatYouWillDo: 'Interpret the SUS score against industry benchmark standards.',
      microExample: 'Score = 84 (> 80 benchmark) = Grade A Usability.'
    },
    instruction: 'CareerPath’s new mobile checkout achieves an average System Usability Scale (SUS) score of 84 out of 100. How does this compare to the industry average benchmark of 68?',
    options: [
      {
        id: 'opt-a',
        text: 'Exceptional: An 84 is well above the 68 industry average, indicating Grade A usability with low cognitive friction',
        isCorrect: true,
        explanation: 'Spot on! SUS scores above 80 rank in the top 10th percentile ("Grade A"), demonstrating superior ease of use.',
        skillPoints: { 'SUS Benchmarking': 100, 'Quantitative UX': 95 }
      },
      {
        id: 'opt-b',
        text: 'Failing: Any score under 100 means the checkout is completely broken and must be scrapped',
        isCorrect: false,
        explanation: 'SUS is not a percentage test; virtually no real-world software scores a 100 on SUS. 68 is average, 80+ is excellent.',
        skillPoints: { 'SUS Benchmarking': 20 }
      },
      {
        id: 'opt-c',
        text: 'Poor: 84 is below zero on the SUS scale',
        isCorrect: false,
        explanation: '84 is a positive number near the top of the 0–100 scale.',
        skillPoints: { 'SUS Benchmarking': 10 }
      },
      {
        id: 'opt-d',
        text: 'Inconclusive because SUS only applies to space shuttles',
        isCorrect: false,
        explanation: 'SUS is widely used across e-commerce, banking, consumer apps, and enterprise software.',
        skillPoints: { 'SUS Benchmarking': 10 }
      }
    ],
    hint: 'Compare 84 with the industry benchmark of 68. Is it significantly above or below average?',
    explanation: 'SUS provides a standardized quantitative pulse on user satisfaction and software usability.',
    skillsAssessed: ['SUS Benchmarking', 'Quantitative UX']
  },

  // --------------------------------------------------------------------------
  // LEVEL 3: HARD (ADVANCED) - 10 QUESTIONS
  // Focus: Design systems & tokens, micro-interactions, usability protocols, developer handoff
  // --------------------------------------------------------------------------
  {
    id: 'ux-l3-q1',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 1,
    title: 'Design System Tokens for Scalability',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Design tokens are named variables (like `color-primary`, `spacing-md`) that store visual attributes across Figma, web, and mobile apps in sync.',
      keyTerms: [
        { term: 'Design Tokens', definition: 'The single source of truth for visual design decisions (colors, spacing, shadows, radii) exported as JSON.' },
        { term: 'Design System', definition: 'A reusable collection of components and guidelines that speeds up development and maintains consistency.' }
      ],
      realWorldExample: 'CareerPath rebrands its primary accent color from blue to indigo. Using design tokens, changing one variable updates all 50 web pages and the mobile app automatically.',
      whatYouWillDo: 'Identify the primary advantage of semantic design tokens over hardcoded hex values.',
      microExample: 'color.brand.primary: "#6366f1" instead of hardcoding #6366f1 in 500 CSS files.'
    },
    instruction: 'What is the primary architectural advantage of using semantic Design Tokens (e.g. `color.surface.primary`) instead of hardcoding hex values throughout CareerPath?',
    options: [
      {
        id: 'opt-a',
        text: 'It establishes a single source of truth that synchronizes design decisions across Figma and code, making dark mode, theming, and rebrands instantaneous and consistent',
        isCorrect: true,
        explanation: 'Correct! Design tokens bridge design and engineering. Modifying one token automatically cascades the update across the entire multi-platform codebase.',
        skillPoints: { 'Design Systems': 100, 'Design Tokens': 95 }
      },
      {
        id: 'opt-b',
        text: 'It prevents developers from ever having to write any HTML or CSS ever again',
        isCorrect: false,
        explanation: 'Tokens define values for properties; developers still structure components and layout.',
        skillPoints: { 'Design Systems': 15 }
      },
      {
        id: 'opt-c',
        text: 'It speeds up website download speeds by 5,000,000 percent',
        isCorrect: false,
        explanation: 'Exaggerated claim; tokens organize variables, they are not a physics compressor.',
        skillPoints: { 'Design Systems': 10 }
      },
      {
        id: 'opt-d',
        text: 'Design tokens are only usable in Microsoft Word',
        isCorrect: false,
        explanation: 'Design tokens are standard in modern frontend toolchains (CSS Variables, Tailwind, Style Dictionary).',
        skillPoints: { 'Design Systems': 10 }
      }
    ],
    hint: 'Think about maintaining consistency across platforms and enabling easy theming (like Dark Mode).',
    explanation: 'Design systems powered by tokens eliminate design debt, prevent styling divergence, and dramatically accelerate feature velocity.',
    skillsAssessed: ['Design Systems', 'Design Tokens']
  },
  {
    id: 'ux-l3-q2',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 2,
    title: 'Micro-Interactions: Elevating the Cart Experience',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Micro-interactions are subtle animations that provide delightful, functional feedback when a user completes an action.',
      keyTerms: [
        { term: 'Micro-Interaction', definition: 'A brief, single-purpose visual animation confirming an action (e.g., a button expanding into a checkmark).' },
        { term: 'Perceived Performance', definition: 'How fast an interface feels to the user, often enhanced by smooth animations.' }
      ],
      realWorldExample: 'When a customer taps "Add to Cart", the button briefly pulses green with a checkmark and the top cart icon gently bounces.',
      whatYouWillDo: 'Identify the UX benefit of this micro-interaction.',
      microExample: 'Button click -> checkmark + badge pulse -> user knows item was added.'
    },
    instruction: 'Why does adding a smooth micro-interaction (like a subtle badge pulse and checkmark) upon adding an item to the cart improve CareerPath\'s UX?',
    options: [
      {
        id: 'opt-a',
        text: 'It provides immediate visual confirmation of task success without navigating away from the catalog, preventing repeated frantic clicks',
        isCorrect: true,
        explanation: 'Spot on! Micro-interactions reassure the user that their tap succeeded, keeping them immersed in browsing without intrusive popups.',
        skillPoints: { 'Micro-Interactions': 100, 'Animation UX': 95 }
      },
      {
        id: 'opt-b',
        text: 'It forces the user\'s screen to flash with 100 confetti explosions that lock the phone for 2 minutes',
        isCorrect: false,
        explanation: 'Disruptive animations irritate users and degrade usability.',
        skillPoints: { 'Micro-Interactions': 10 }
      },
      {
        id: 'opt-c',
        text: 'It increases product prices secretly during the animation',
        isCorrect: false,
        explanation: 'Unethical and deceptive.',
        skillPoints: { 'Micro-Interactions': 5 }
      },
      {
        id: 'opt-d',
        text: 'Animations reduce battery life to 0% in 1 second',
        isCorrect: false,
        explanation: 'Lightweight CSS micro-animations have negligible CPU and battery impact.',
        skillPoints: { 'Micro-Interactions': 10 }
      }
    ],
    hint: 'How does immediate visual feedback make users feel confident that their action worked?',
    explanation: 'Well-crafted micro-interactions provide clear state feedback, reward the user psychologically, and elevate product polish.',
    skillsAssessed: ['Micro-Interactions', 'Animation UX']
  },
  {
    id: 'ux-l3-q3',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 3,
    title: 'Developer Handoff: Preparing Figma Specs',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Handoff is the collaboration phase where designers pass visual designs to software developers to build in code.',
      keyTerms: [
        { term: 'Design Handoff', definition: 'Providing redlines, spacing specs, interactive states, responsive behaviors, and asset exports.' },
        { term: 'Component States', definition: 'Default, Hover, Active/Pressed, Focus, Disabled, and Loading variations of a button.' }
      ],
      realWorldExample: 'A developer implements a button from Figma, but doesn’t know what color it should turn when hovered or disabled.',
      whatYouWillDo: 'Identify the complete documentation set needed for a flawless engineering handoff.',
      microExample: 'Provide Default, Hover, Focus, Disabled, and Loading states in the Figma component variant set.'
    },
    instruction: 'When preparing the "1-Click Checkout" button for developer handoff in Figma, what must the UX Designer deliver to prevent implementation bugs?',
    options: [
      {
        id: 'opt-a',
        text: 'All interactive component states (Default, Hover, Pressed, Focus, Loading, Disabled), autolayout responsive specs, design token names, and accessibility labels',
        isCorrect: true,
        explanation: 'Correct! Comprehensive component state documentation ensures engineers implement accessible, robust components without guessing.',
        skillPoints: { 'Design Handoff': 100, 'Design Systems': 95 }
      },
      {
        id: 'opt-b',
        text: 'A low-resolution screenshot saved in Microsoft Paint with no notes',
        isCorrect: false,
        explanation: 'Screenshots lack layout parameters, color hexes, font weights, and interactive states.',
        skillPoints: { 'Design Handoff': 10 }
      },
      {
        id: 'opt-c',
        text: 'Tell the developers to imagine what the button looks like in their dreams',
        isCorrect: false,
        explanation: 'Unprofessional and leads to broken implementations.',
        skillPoints: { 'Design Handoff': 5 }
      },
      {
        id: 'opt-d',
        text: 'Only provide the hover state and refuse to design the default state',
        isCorrect: false,
        explanation: 'Incomplete handoffs block engineering teams.',
        skillPoints: { 'Design Handoff': 10 }
      }
    ],
    hint: 'Think about all the states a button can be in (loading, disabled, hover, focused) and responsive autolayout rules.',
    explanation: 'Documenting all states and tokens in Figma Dev Mode eliminates guesswork and creates seamless designer-developer partnerships.',
    skillsAssessed: ['Design Handoff', 'Design Systems']
  },
  {
    id: 'ux-l3-q4',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 4,
    title: 'Workplace Decision: Navigating Conflicting User Feedback',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'In user research, people often say one thing in interviews but do the exact opposite when actually shopping.',
      keyTerms: [
        { term: 'Attitudinal vs Behavioral Data', definition: 'Attitudinal = what users SAY they like. Behavioral = what users ACTUALLY DO on the live site.' }
      ],
      realWorldExample: 'In a focus group, users say they love giant high-res lifestyle pictures. On the live site, session recordings show people quickly scroll past them to read technical specs.',
      whatYouWillDo: 'Decide which data source to prioritize when designing the product layout.',
      microExample: 'Prioritize behavioral telemetry (clicks, heatmaps, purchases) over self-reported opinions.'
    },
    instruction: 'Survey respondents say they want a minimalist product page with almost no text, but analytics show that adding detailed technical specifications increased actual sales by 28%. How should the designer resolve this conflict?',
    options: [
      {
        id: 'opt-a',
        text: 'Prioritize observed behavioral data (actual conversion and sales) while synthesizing the attitudinal preference: use progressive disclosure (clean summary at the top, expandable detailed specs below).',
        isCorrect: true,
        explanation: 'Spot on! Behavioral telemetry reveals actual decision-making. Progressive disclosure harmonizes the desire for clean visual aesthetic with the necessity for detailed buying specs.',
        skillPoints: { 'UX Research Synthesis': 100, 'Progressive Disclosure': 95 }
      },
      {
        id: 'opt-b',
        text: 'Delete the entire technical specification section and ignore the 28% sales boost',
        isCorrect: false,
        explanation: 'Ignoring significant revenue gains damages business viability.',
        skillPoints: { 'UX Research Synthesis': 10 }
      },
      {
        id: 'opt-c',
        text: 'Show all 5,000 words of technical specs in unreadable 4px font on top of the product photo',
        isCorrect: false,
        explanation: 'Ruins the visual experience and makes the image unviewable.',
        skillPoints: { 'UX Research Synthesis': 10 }
      },
      {
        id: 'opt-d',
        text: 'Argue with customers on social media until they change their opinions',
        isCorrect: false,
        explanation: 'Hostile customer engagement destroys brand goodwill.',
        skillPoints: { 'UX Research Synthesis': 5 }
      }
    ],
    hint: 'How can progressive disclosure (expandable tabs/drawers) satisfy both clean aesthetics and detailed information needs?',
    explanation: 'Progressive disclosure presents essentials first and offers rich details on demand, balancing simplicity with depth.',
    skillsAssessed: ['UX Research Synthesis', 'Progressive Disclosure']
  },
  {
    id: 'ux-l3-q5',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 5,
    title: 'Screen Reader Accessibility: Semantic ARIA Attributes',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Blind and visually impaired users use screen readers (NVDA, VoiceOver) that speak webpage contents aloud using ARIA attributes.',
      keyTerms: [
        { term: 'ARIA (Accessible Rich Internet Applications)', definition: 'HTML attributes that convey roles, states, and properties to assistive technologies.' },
        { term: 'aria-live="polite"', definition: 'Tells the screen reader to announce dynamic content updates (like cart total changes) when the speaker finishes their current sentence.' }
      ],
      realWorldExample: 'A blind customer using VoiceOver taps "Add to Cart". The screen reader must announce: "Item added to cart, total 1 item."',
      whatYouWillDo: 'Identify the proper ARIA attribute for live status updates.',
      microExample: '<div aria-live="polite" role="status">Item added to cart</div>'
    },
    instruction: 'Which ARIA attribute ensures that when a shopper adds an item to their cart, screen readers politely announce the dynamic confirmation without abruptly interrupting current speech?',
    options: [
      {
        id: 'opt-a',
        text: 'aria-live="polite" with role="status"',
        isCorrect: true,
        explanation: 'Correct! aria-live="polite" queues the dynamic announcement to be spoken as soon as the screen reader is idle, providing non-disruptive accessibility.',
        skillPoints: { 'ARIA & Assistive Tech': 100, 'Web Accessibility': 95 }
      },
      {
        id: 'opt-b',
        text: 'aria-mute="forever"',
        isCorrect: false,
        explanation: '"aria-mute" does not exist in the W3C ARIA specification.',
        skillPoints: { 'ARIA & Assistive Tech': 10 }
      },
      {
        id: 'opt-c',
        text: 'aria-hidden="true"',
        isCorrect: false,
        explanation: 'aria-hidden="true" completely hides the element from screen readers, preventing blind users from knowing the item was added!',
        skillPoints: { 'ARIA & Assistive Tech': 15 }
      },
      {
        id: 'opt-d',
        text: 'aria-loud="scream"',
        isCorrect: false,
        explanation: 'Not a valid ARIA attribute.',
        skillPoints: { 'ARIA & Assistive Tech': 5 }
      }
    ],
    hint: 'Look for the standard live region attribute set to "polite".',
    explanation: 'Live regions (aria-live) are critical for dynamic single-page applications where content changes without full page reloads.',
    skillsAssessed: ['ARIA & Assistive Tech', 'Web Accessibility']
  },
  {
    id: 'ux-l3-q6',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 6,
    title: 'Multiple Select: Designing for Cognitive Accessibility',
    type: 'multi-select',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Accessibility extends beyond physical vision to cognitive accessibility: helping users with ADHD, dyslexia, or stress process information comfortably.',
      keyTerms: [
        { term: 'Cognitive Accessibility', definition: 'Designing layouts, typography, and flows that are simple, scannable, and free of artificial panic.' },
        { term: 'Urgency Deception', definition: 'Fake countdown timers ("Only 2 seconds left!") that induce artificial anxiety.' }
      ],
      realWorldExample: 'CareerPath wants to be accessible and calming for all shoppers, including neurodivergent customers.',
      whatYouWillDo: 'Select TWO design practices that enhance cognitive accessibility.',
      microExample: 'Clear step progress indicators + readable font sizing with generous line height.'
    },
    instruction: 'Which TWO design techniques support cognitive accessibility on CareerPath? (Select 2)',
    options: [
      {
        id: 'opt-a',
        text: 'Use generous line-height (1.5+), clear visual chunking of information, and predictable breadcrumb navigation',
        isCorrect: true,
        explanation: 'Correct! Proper line spacing and visual chunking significantly improve readability for users with dyslexia or attention difficulties.',
        skillPoints: { 'Cognitive Accessibility': 50, 'Inclusive Design': 50 }
      },
      {
        id: 'opt-b',
        text: 'Provide a clear multi-step progress bar (e.g., Step 2 of 4: Shipping) so users always know where they are and how much remains',
        isCorrect: true,
        explanation: 'Correct! Step indicators reduce anxiety and make multi-step checkout feel manageable and transparent.',
        skillPoints: { 'Cognitive Accessibility': 50, 'Wayfinding UX': 50 }
      },
      {
        id: 'opt-c',
        text: 'Add 6 fake flashing countdown clocks saying "HURRY BUY NOW BEFORE YOU DIE"',
        isCorrect: false,
        explanation: 'Hostile urgency triggers panic, cognitive overload, and distrust.',
        skillPoints: { 'Cognitive Accessibility': 0 }
      },
      {
        id: 'opt-d',
        text: 'Change button positions randomly on every click to test user reflexes',
        isCorrect: false,
        explanation: 'Random shifting breaks predictability and ruins usability.',
        skillPoints: { 'Cognitive Accessibility': 0 }
      }
    ],
    hint: 'Look for clear multi-step progress indicators and readable line height with visual chunking.',
    explanation: 'Predictability, chunked information, and spatial orientation support neurodiverse users and reduce checkout anxiety.',
    skillsAssessed: ['Cognitive Accessibility', 'Inclusive Design']
  },
  {
    id: 'ux-l3-q7',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 7,
    title: 'Arranging Steps: Conducting a Usability Testing Session',
    type: 'ordering',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Moderating a usability test requires neutral interviewing techniques so facilitators do not bias or lead the participant.',
      keyTerms: [
        { term: 'Think-Aloud Protocol', definition: 'Asking users to vocalize their thoughts, expectations, and confusion as they navigate.' },
        { term: 'Debrief Interview', definition: 'Asking follow-up questions after the participant finishes the scenario.' }
      ],
      realWorldExample: 'You are testing the new CareerPath checkout flow with an invited everyday shopper in the UX lab.',
      whatYouWillDo: 'Order the chronological steps of running a moderated usability session.',
      microExample: 'Welcome & Consent -> Scenario Prompt -> Observe Think-Aloud -> Debrief.'
    },
    instruction: 'Arrange these five steps of a moderated usability testing session in the proper chronological order:',
    orderingItems: [
      { id: 'u1', text: 'Welcome & Briefing: Put participant at ease, emphasize we are testing the software not them, and obtain recording consent', correctOrder: 1 },
      { id: 'u2', text: 'Present the Scenario: Give the task prompt (e.g. "Find a wireless charger under ₹1,000 and proceed to checkout")', correctOrder: 2 },
      { id: 'u3', text: 'Observe Think-Aloud: Watch user navigate, taking notes without helping, intervening, or defending the design', correctOrder: 3 },
      { id: 'u4', text: 'Debrief & Follow-up: Ask open-ended questions about moments of confusion and administer the SUS questionnaire', correctOrder: 4 },
      { id: 'u5', text: 'Synthesize & Report: Tag video clips, identify common friction patterns, and prioritize design revisions', correctOrder: 5 }
    ],
    hint: 'Always welcome the user and explain the test first, observe neutrally during the task, debrief at the end, and synthesize findings.',
    explanation: 'Rigorous moderation prevents leading questions and produces unvarnished insights into where users struggle.',
    skillsAssessed: ['Usability Moderation', 'Research Operations']
  },
  {
    id: 'ux-l3-q8',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 8,
    title: 'Matching: Interaction Design Patterns',
    type: 'matching',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Design patterns are standardized solutions to recurring interface problems that users already understand instinctively.',
      keyTerms: [
        { term: 'Accordion', definition: 'Vertically stacked expandable sections used to compress dense information.' },
        { term: 'Skeleton Screen', definition: 'Blank placeholder wireframe boxes that pulse while content loads.' },
        { term: 'Toast / Snackbar', definition: 'A small temporary floating notification confirming a background action.' }
      ],
      realWorldExample: 'CareerPath uses skeleton screens while fetching product reviews so the page doesn\'t jump around.',
      whatYouWillDo: 'Match each interaction pattern to its primary usability problem.',
      microExample: 'Accordion = FAQs; Skeleton = loading state; Toast = action confirmation.'
    },
    instruction: 'Match each interaction design pattern with its primary UX objective in CareerPath:',
    matchingPairs: [
      { id: 'p1', left: 'Skeleton Loading Screen', right: 'Reduces perceived wait time and prevents layout shifts (CLS) while content loads' },
      { id: 'p2', left: 'Accordion Component', right: 'Compresses lengthy FAQ and technical warranty specs into tidy expandable drawers' },
      { id: 'p3', left: 'Toast / Snackbar Alert', right: 'Provides transient confirmation ("Coupon applied") without blocking user action' }
    ],
    hint: 'Skeletons handle loading; Accordions compress dense text; Toasts provide transient feedback.',
    explanation: 'Employing established UI patterns reduces interaction cost and keeps the interface predictable and stable.',
    skillsAssessed: ['UI Patterns', 'Component Architecture']
  },
  {
    id: 'ux-l3-q9',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 9,
    title: 'Workplace Decision: Cumulative Layout Shift (CLS) & Core Web Vitals',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'Cumulative Layout Shift (CLS) happens when elements jump around on screen as images or ads load late, causing users to tap the wrong button.',
      keyTerms: [
        { term: 'CLS (Cumulative Layout Shift)', definition: 'A Core Web Vital measuring visual stability during page load. Target score is < 0.1.' },
        { term: 'Aspect Ratio Box', definition: 'Reserving physical width and height for images before they finish downloading.' }
      ],
      realWorldExample: 'A customer is about to tap "Add to Cart", but a late-loading promo banner pushes the button down, causing them to accidentally tap a paid warranty.',
      whatYouWillDo: 'Choose the design and frontend fix to eliminate layout shift.',
      microExample: 'Set explicit aspect-ratio or width/height placeholders on all product images.'
    },
    instruction: 'Shoppers complain that product images pop in late and violently push buttons down right as they try to click. What design/code specification solves this?',
    options: [
      {
        id: 'opt-a',
        text: 'Specify explicit aspect-ratio (or fixed width/height container reserves) on all image wrappers and banners so the browser reserves layout space before images finish downloading',
        isCorrect: true,
        explanation: 'Spot on! Pre-allocating layout dimensions eliminates visual jumping, directly fixing Cumulative Layout Shift (CLS) and preventing accidental misclicks.',
        skillPoints: { 'Core Web Vitals': 100, 'Visual Stability': 95 }
      },
      {
        id: 'opt-b',
        text: 'Delete all pictures of products and sell only blind mystery boxes',
        isCorrect: false,
        explanation: 'Customers need to see products before buying.',
        skillPoints: { 'Core Web Vitals': 10 }
      },
      {
        id: 'opt-c',
        text: 'Make the whole screen shake violently on purpose so users cannot notice the shift',
        isCorrect: false,
        explanation: 'Horrible accessibility that could trigger vestibular motion sickness.',
        skillPoints: { 'Core Web Vitals': 5 }
      },
      {
        id: 'opt-d',
        text: 'Tell customers their internet connection is illegal',
        isCorrect: false,
        explanation: 'Unprofessional deflection.',
        skillPoints: { 'Core Web Vitals': 5 }
      }
    ],
    hint: 'How do you reserve physical space for an image before its file finishes downloading?',
    explanation: 'Reserving aspect ratios for media assets preserves visual stability, passing Google Core Web Vitals and preventing accidental misclicks.',
    skillsAssessed: ['Core Web Vitals', 'Visual Stability']
  },
  {
    id: 'ux-l3-q10',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 10,
    title: 'Numerical: Design ROI on Checkout Redesign',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'UX design delivers tangible financial returns (ROI). A tiny increase in checkout conversion across millions in sales yields substantial extra revenue.',
      keyTerms: [
        { term: 'Conversion Lift', definition: 'The percentage increase in completed purchases following an experience redesign.' },
        { term: 'Design ROI', definition: 'The financial revenue gain generated per dollar invested in design research and prototyping.' }
      ],
      realWorldExample: 'CareerPath processes ₹10,00,00,000 (₹10 Crore) in annual checkout attempts. The UX redesign increases completed checkouts from 70% to 75%.',
      whatYouWillDo: 'Calculate the additional annual revenue generated by the 5% conversion increase.',
      microExample: '₹10 Cr × 5% lift = ₹50 Lakhs additional revenue.'
    },
    instruction: 'CareerPath has ₹10,00,00,000 (₹10 Crore) in cart attempts per year. A redesigned checkout flow lifts successful completion from 70% to 75% (+5% lift). How much additional annual revenue does this UX improvement unlock?',
    options: [
      {
        id: 'opt-a',
        text: '₹50,00,000 (₹50 Lakhs additional annual revenue)',
        isCorrect: true,
        explanation: 'Correct! 5% of ₹10,00,00,000 = ₹50,00,000. This demonstrates the massive financial return on investing in frictionless UX design.',
        skillPoints: { 'Design ROI': 100, 'Business Impact': 95 }
      },
      {
        id: 'opt-b',
        text: '₹5,000',
        isCorrect: false,
        explanation: 'Math error. 5% of 10 Crore is 50 Lakhs, not 5 Thousand.',
        skillPoints: { 'Design ROI': 15 }
      },
      {
        id: 'opt-c',
        text: '₹5,00,00,000 (5 Crore)',
        isCorrect: false,
        explanation: 'Off by a zero. 5% of 10 Crore is 50 Lakhs (0.5 Crore), not 5 Crore.',
        skillPoints: { 'Design ROI': 25 }
      },
      {
        id: 'opt-d',
        text: 'Zero, design has no impact on revenue',
        isCorrect: false,
        explanation: 'Friction reduction directly impacts e-commerce checkout completion and top-line revenue.',
        skillPoints: { 'Design ROI': 10 }
      }
    ],
    hint: 'Calculate 5% (0.05) of ₹10 Crore (10,00,00,000).',
    explanation: 'Demonstrating design ROI with concrete financial impact proves the business value of user-centered design to leadership.',
    skillsAssessed: ['Design ROI', 'Business Impact']
  }
];
