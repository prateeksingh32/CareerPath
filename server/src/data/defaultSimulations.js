export const defaultSimulations = [
  {
    id: 'sim-data-analyst',
    title: 'The Festive Season Sales Mystery (Apex India)',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    industry: 'E-Commerce & Retail (India)',
    difficulty: 'Beginner Friendly',
    estimatedMinutes: 15,
    scenario: 'You are working as an Associate Data Analyst at Apex India, a top online electronics retailer based in Bengaluru. During the peak festive season (Diwali Quarter Q3), company leaders noticed an alarming drop in total revenue. Your mission: check the regional sales data across North, South, West, and East zones, identify where revenue crashed, find the root cause, and give senior management a solid action plan.',
    skillsAssessed: ['Spotting Trends in Numbers', 'Database Search (SQL)', 'Root Cause Investigation', 'Business Presentation'],
    contextData: {
      regionsData: [
        { region: 'North Zone (Delhi NCR Hub)', q1Sales: '₹1.35 Cr', q2Sales: '₹1.45 Cr', q3Sales: '₹92 Lakhs (-36.5% Drop)', returnRate: '12.4% (Very High)' },
        { region: 'South Zone (Bengaluru Hub)', q1Sales: '₹1.80 Cr', q2Sales: '₹1.95 Cr', q3Sales: '₹2.10 Cr (+7.7% Growth)', returnRate: '2.8%' },
        { region: 'West Zone (Mumbai Hub)', q1Sales: '₹1.60 Cr', q2Sales: '₹1.70 Cr', q3Sales: '₹1.78 Cr (+4.7% Growth)', returnRate: '3.2%' },
        { region: 'East Zone (Kolkata Hub)', q1Sales: '₹95 Lakhs', q2Sales: '₹1.02 Cr', q3Sales: '₹1.08 Cr (+5.8% Growth)', returnRate: '3.9%' }
      ],
      northCategories: [
        { category: 'Laptops & MacBooks', sales: '₹32 Lakhs', change: '-44% Steep Drop', avgDelayDays: '15.2 days', returns: '16.5%' },
        { category: 'Smartphones & Tablets', sales: '₹28 Lakhs', change: '-38% Steep Drop', avgDelayDays: '13.5 days', returns: '14.1%' },
        { category: 'Headphones & Audio', sales: '₹18 Lakhs', change: '-10% Minor Dip', avgDelayDays: '4.2 days', returns: '3.8%' },
        { category: 'Smartwatches & Accessories', sales: '₹14 Lakhs', change: '-6% Normal Dip', avgDelayDays: '3.1 days', returns: '3.2%' }
      ],
      warehouseMetrics: [
        { warehouse: 'Delhi NCR Logistics Hub', onTimeDelivery: '59% (Severe Delays)', damagedBoxes: 480, backlogOrders: '1,420 orders' },
        { warehouse: 'Bengaluru Central Hub', onTimeDelivery: '95%', damagedBoxes: 24, backlogOrders: '45 orders' },
        { warehouse: 'Mumbai Bhiwandi Hub', onTimeDelivery: '93%', damagedBoxes: 31, backlogOrders: '60 orders' }
      ]
    },
    tasks: [
      {
        id: 'da-task-1',
        step: 1,
        title: 'Spot Which Zone Had the Revenue Collapse',
        instruction: 'Review the quarterly sales table above. Compare Q2 and Q3 performance across all 4 zones. Which zone suffered a massive decline accompanied by high product returns?',
        hint: 'Look at the North Zone row: sales crashed from ₹1.45 Crore down to ₹92 Lakhs (a massive -₹53 Lakh drop), and returns hit 12.4% compared to ~3% in Bengaluru and Mumbai.',
        jargon: { 'Q1 / Q2 / Q3': 'Quarter 1, 2, 3 (3-month business time blocks)', 'Cr / Lakhs': '1 Crore = 100 Lakhs = 10 Million INR' },
        type: 'single-choice',
        options: [
          {
            id: 'opt-1a',
            text: 'South Zone (Bengaluru) — Because its sales are the highest in total volume',
            explanation: 'Incorrect. South Zone is actually the top performer and grew from ₹1.95 Cr to ₹2.10 Cr (+7.7% growth).',
            isCorrect: false,
            skillPoints: { 'Spotting Trends in Numbers': 15 }
          },
          {
            id: 'opt-1b',
            text: 'North Zone (Delhi NCR) — Plunged by -36.5% (down from ₹1.45 Cr to ₹92 Lakhs) with returns spiking to 12.4%',
            explanation: 'Spot on! The North Zone suffered a ₹53 Lakh deficit in one quarter, and returns reached 12.4%—nearly 4x higher than any other zone.',
            isCorrect: true,
            skillPoints: { 'Spotting Trends in Numbers': 100, 'Root Cause Investigation': 90 }
          },
          {
            id: 'opt-1c',
            text: 'West Zone (Mumbai) — Because growth slowed slightly',
            explanation: 'Incorrect. West grew steadily from ₹1.70 Cr to ₹1.78 Cr (+4.7%).',
            isCorrect: false,
            skillPoints: { 'Spotting Trends in Numbers': 20 }
          },
          {
            id: 'opt-1d',
            text: 'East Zone (Kolkata) — Because total revenue is under ₹1.5 Crore',
            explanation: 'Incorrect. East Zone actually had consistent positive growth (+5.8%).',
            isCorrect: false,
            skillPoints: { 'Spotting Trends in Numbers': 10 }
          }
        ]
      },
      {
        id: 'da-task-2',
        step: 2,
        title: 'Query the Database with SQL',
        instruction: 'You need to ask the database to extract average delivery delays and return rates for all product categories in the North Zone during Q3. Which SQL query is correct?',
        hint: 'You must group by category, calculate AVG(return_rate) and AVG(delivery_delay_days), and filter WHERE zone = "North" AND quarter = "Q3".',
        jargon: { 'SQL': 'Structured Query Language — used to query relational databases', 'GROUP BY': 'Combines rows with the same category together to calculate totals or averages' },
        type: 'single-choice',
        options: [
          {
            id: 'opt-2a',
            text: 'SELECT category, AVG(return_rate) AS avg_returns, AVG(delivery_delay_days) AS avg_delay FROM orders WHERE zone = "North" AND quarter = "Q3" GROUP BY category ORDER BY avg_delay DESC;',
            explanation: 'Excellent SQL design! Accurately filters for North Zone Q3 orders, groups by category, calculates averages, and sorts by highest delay.',
            isCorrect: true,
            skillPoints: { 'Database Search (SQL)': 100, 'Spotting Trends in Numbers': 90 }
          },
          {
            id: 'opt-2b',
            text: 'SELECT * FROM orders WHERE returns = 1;',
            explanation: 'Too rudimentary. Returns unaggregated raw rows without category breakdown or delay calculations.',
            isCorrect: false,
            skillPoints: { 'Database Search (SQL)': 25 }
          },
          {
            id: 'opt-2c',
            text: 'SELECT category, return_rate FROM orders GROUP BY zone;',
            explanation: 'Syntax error: Selecting unaggregated columns without proper GROUP BY inclusion fails in standard SQL databases.',
            isCorrect: false,
            skillPoints: { 'Database Search (SQL)': 15 }
          },
          {
            id: 'opt-2d',
            text: 'DROP TABLE orders;',
            explanation: 'Danger! This destroys the entire orders database table instead of analyzing it.',
            isCorrect: false,
            skillPoints: { 'Database Search (SQL)': 0 }
          }
        ]
      },
      {
        id: 'da-task-3',
        step: 3,
        title: 'Isolate the Operational Root Cause',
        instruction: 'Review the category drops and Delhi NCR Hub metrics. High-ticket items (Laptops -44%, Smartphones -38%) had delivery delays averaging 13-15 days, 480 damaged boxes, and 1,420 backlog orders. What truly caused the revenue collapse?',
        hint: 'Look at the delivery timeline: customers who bought ₹80,000 laptops waited over 2 weeks or received crushed boxes, leading to cancellations and refunds.',
        jargon: { 'Root Cause': 'The fundamental core reason an issue occurred', 'Backlog': 'Unfinished orders piling up in the warehouse' },
        type: 'single-choice',
        options: [
          {
            id: 'opt-3a',
            text: 'Logistics Breakdown: Delhi NCR warehouse suffered severe delivery bottlenecks (averaging 15 days delay) and 480 damaged packages, causing unhappy customers to cancel high-ticket laptop & phone orders.',
            explanation: 'Accurate deduction! Delivery bottlenecks and package damage during the festive rush crippled high-ticket electronics, sparking cancellations and refunds.',
            isCorrect: true,
            skillPoints: { 'Root Cause Investigation': 100, 'Spotting Trends in Numbers': 95 }
          },
          {
            id: 'opt-3b',
            text: 'Customers in Delhi stopped buying electronics because of winter weather.',
            explanation: 'Unsupported hypothesis. Other tech retailers in Delhi experienced record festive demand during the same period.',
            isCorrect: false,
            skillPoints: { 'Root Cause Investigation': 20 }
          },
          {
            id: 'opt-3c',
            text: 'The marketing team failed to post festival greeting reels on Instagram.',
            explanation: 'Incorrect. The marketing campaigns drove massive traffic, but fulfillment failed to deliver orders on time.',
            isCorrect: false,
            skillPoints: { 'Root Cause Investigation': 15 }
          },
          {
            id: 'opt-3d',
            text: 'Laptops are no longer popular in India.',
            explanation: 'Completely false. Bengaluru and Mumbai saw laptop sales rise +12% in the exact same quarter.',
            isCorrect: false,
            skillPoints: { 'Root Cause Investigation': 10 }
          }
        ]
      },
      {
        id: 'da-task-4',
        step: 4,
        title: 'Present Strategic Recommendations to the Leadership Team',
        instruction: 'You have a presentation with the Chief Operating Officer (COO). What actionable strategy should you recommend to recover sales and restore trust?',
        hint: 'A complete plan addresses the immediate shipping bottleneck (re-routing packages), replaces underperforming delivery contractors, and restores customer goodwill with vouchers.',
        jargon: { 'Actionable Plan': 'Clear practical steps the operations team can start executing tomorrow' },
        type: 'single-choice',
        options: [
          {
            id: 'opt-4a',
            text: 'Execute a 3-point recovery: (1) Re-route North high-value orders through backup hubs; (2) Penalty review on 3PL delivery partners with damaged goods; (3) Send ₹500 apology discount vouchers to affected buyers.',
            explanation: 'Outstanding presentation! This fixes warehouse congestion, enforces courier accountability, and re-engages frustrated customers.',
            isCorrect: true,
            skillPoints: { 'Business Presentation': 100, 'Root Cause Investigation': 100 }
          },
          {
            id: 'opt-4b',
            text: 'Slash product prices by 60% across Delhi and hope things improve.',
            explanation: 'Counterproductive. Heavy discounts while delivery is broken will only cause more backlog orders and angry customers.',
            isCorrect: false,
            skillPoints: { 'Root Cause Investigation': 20 }
          },
          {
            id: 'opt-4c',
            text: 'Permanently exit the North India market and stop taking orders there.',
            explanation: 'Extreme and financially damaging. North India is a ₹10+ Crore market; fixing fulfillment logistics is far more profitable.',
            isCorrect: false,
            skillPoints: { 'Business Presentation': 10 }
          },
          {
            id: 'opt-4d',
            text: 'Blame the customers for ordering too many items during Diwali.',
            explanation: 'Poor business judgment. Companies exist to serve customer demand.',
            isCorrect: false,
            skillPoints: { 'Business Presentation': 0 }
          }
        ]
      }
    ]
  },
  {
    id: 'sim-ui-ux-designer',
    title: 'Mobile Checkout & UPI Redesign (FlowKart India)',
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    industry: 'Mobile E-Commerce (India)',
    difficulty: 'Beginner Friendly',
    estimatedMinutes: 15,
    scenario: 'You are the UX Designer for FlowKart, an Indian mobile shopping app with over 2 million downloads. Data shows that 84% of shoppers add items to their cart, but 74% abandon the app during checkout! User surveys show people hate forced password creation, struggle with 6-digit Indian PIN code validation, and get confused when UPI apps don’t open smoothly.',
    skillsAssessed: ['User Empathy & Research', 'UX Heuristics & Simplicity', 'Visual Design & Layout', 'Mobile Accessibility'],
    contextData: {
      funnelData: [
        { stage: 'Browse Products', rate: '100%' },
        { stage: 'Add to Cart', rate: '84%' },
        { stage: 'Proceed to Checkout', rate: '51%' },
        { stage: 'Completed Payment', rate: '26% (74% Abandonment!)' }
      ],
      userSurveyQuotes: [
        '“The app forced me to create a 12-character password before I could even check delivery to my PIN code in Pune!”',
        '“I typed my 6-digit PIN code (560038) and the top of the screen just showed a red box saying ‘Invalid Input’ with zero explanation.”',
        '“There was no direct Google Pay / PhonePe UPI 1-tap option; it asked me for a 16-digit card number on my phone.”'
      ],
      currentAppIssues: [
        'Forced registration modal blocking guest / mobile OTP checkout',
        'One giant scroll of 16 input fields on mobile screens',
        'Vague error message at page top instead of inline PIN code validation',
        'Hidden delivery fees until the final confirmation tap'
      ]
    },
    tasks: [
      {
        id: 'ux-task-1',
        step: 1,
        title: 'Diagnose the PIN Code Validation Usability Failure',
        instruction: 'A customer enters their 6-digit Indian PIN code (e.g. 560038). A red banner at the top of the screen says "Invalid Input", but doesn\'t highlight the box or explain what was wrong. Which core design principle does this violate?',
        hint: 'Good interfaces help users recognize, diagnose, and recover from mistakes by showing a clear note directly beneath the exact input box (e.g. "PIN code must be exactly 6 digits").',
        jargon: { 'PIN Code': 'Postal Index Number (6 digits used by India Post and delivery couriers)', 'Inline Validation': 'Friendly green or red feedback right beneath the box you just typed in' },
        type: 'single-choice',
        options: [
          {
            id: 'ux-opt-1a',
            text: 'Error Recovery & System Visibility: Generic banner fails to indicate which field had the error or how to correct it.',
            explanation: 'Spot on! According to Nielsen’s usability heuristics, error messages must be plain-language, point directly to the field, and suggest the fix.',
            isCorrect: true,
            skillPoints: { 'UX Heuristics & Simplicity': 100, 'User Empathy & Research': 95 }
          },
          {
            id: 'ux-opt-1b',
            text: 'The background color of the app should be bright orange.',
            explanation: 'Color aesthetics do not fix the fundamental confusion of a user not knowing which box caused the error.',
            isCorrect: false,
            skillPoints: { 'UX Heuristics & Simplicity': 10 }
          },
          {
            id: 'ux-opt-1c',
            text: 'PIN codes should never be used in online shopping in India.',
            explanation: 'PIN codes are mandatory across India for accurate courier delivery and logistics routing.',
            isCorrect: false,
            skillPoints: { 'UX Heuristics & Simplicity': 10 }
          },
          {
            id: 'ux-opt-1d',
            text: 'The font size should be reduced to 6px so errors don’t take up room.',
            explanation: 'Severe accessibility violation! 6px font is unreadable on mobile screens.',
            isCorrect: false,
            skillPoints: { 'Mobile Accessibility': 0 }
          }
        ]
      },
      {
        id: 'ux-task-2',
        step: 2,
        title: 'Remove the Forced Password Sign-Up Barrier',
        instruction: 'Shoppers complained: "I had to create a 12-character password before I could even check delivery costs." What is the best user-friendly redesign for the Indian market?',
        hint: 'In India, quick Mobile Number + 4-digit auto-read SMS OTP or Guest Checkout allows users to complete their purchase in seconds without passwords.',
        jargon: { 'Mobile OTP': 'One-Time Password sent via SMS to verify phone numbers in India without passwords', 'Guest Checkout': 'Buying without creating a permanent account' },
        type: 'single-choice',
        options: [
          {
            id: 'ux-opt-2a',
            text: 'Introduce 1-tap Mobile Number + Instant WhatsApp/SMS OTP or Guest Checkout, with an optional "Save details for next time" toggle on the Order Confirmation screen.',
            explanation: 'Textbook Indian UX! Phone number + OTP is the golden standard in India. Removing the registration wall dramatically cuts cart abandonment.',
            isCorrect: true,
            skillPoints: { 'User Empathy & Research': 100, 'UX Heuristics & Simplicity': 95 }
          },
          {
            id: 'ux-opt-2b',
            text: 'Keep passwords mandatory, but lower the character requirement from 12 to 8.',
            explanation: 'Still creates high friction. Forcing password creation before viewing total costs is the #1 reason mobile shoppers leave.',
            isCorrect: false,
            skillPoints: { 'User Empathy & Research': 25 }
          },
          {
            id: 'ux-opt-2c',
            text: 'Add a 60-second countdown timer threatening that items will be removed from cart if they don’t register.',
            explanation: 'Harmful dark pattern. Inducing artificial panic causes users to mistrust and delete the app.',
            isCorrect: false,
            skillPoints: { 'User Empathy & Research': 0 }
          },
          {
            id: 'ux-opt-2d',
            text: 'Ask users for their Aadhaar card number before entering checkout.',
            explanation: 'Completely unnecessary and a massive privacy violation for a basic retail purchase.',
            isCorrect: false,
            skillPoints: { 'User Empathy & Research': 0 }
          }
        ]
      },
      {
        id: 'ux-task-3',
        step: 3,
        title: 'Redesign Mobile Information Architecture with UPI Integration',
        instruction: 'The mobile screen currently has a 16-field long scroll and asks for 16-digit debit cards. How should you restructure the flow for modern Indian smartphone users?',
        hint: 'Break into 3 clear steps: (1) Delivery Address with PIN code auto-fill, (2) Delivery speed, (3) Payment with instant 1-tap UPI (PhonePe, Google Pay, Paytm) & Cash on Delivery (COD).',
        jargon: { 'UPI': 'Unified Payments Interface — the dominant instant mobile payment method in India', 'Chunking': 'Dividing an intimidating task into smaller digestible steps' },
        type: 'single-choice',
        options: [
          {
            id: 'ux-opt-3a',
            text: 'Divide into a 3-step breadcrumb: (1) Address (PIN code auto-fills City/State), (2) Delivery method, (3) Payment featuring 1-tap UPI (GPay, PhonePe, Paytm, BHIM) and COD, with a sticky bottom "Place Order" button.',
            explanation: 'Masterful mobile design! PIN code auto-fill saves 4 input boxes, and UPI bypasses typing card numbers, boosting conversion by over 40%.',
            isCorrect: true,
            skillPoints: { 'Visual Design & Layout': 100, 'UX Heuristics & Simplicity': 95 }
          },
          {
            id: 'ux-opt-3b',
            text: 'Keep all 16 fields on one screen, but make the submit button flash in neon colors.',
            explanation: 'Visual clutter! Flashing buttons do not solve the cognitive exhaustion of typing 16 inputs on a small mobile device.',
            isCorrect: false,
            skillPoints: { 'Visual Design & Layout': 20 }
          },
          {
            id: 'ux-opt-3c',
            text: 'Remove UPI entirely and only accept international wire transfers.',
            explanation: 'Would destroy conversion. Over 80% of digital retail transactions in India happen through UPI.',
            isCorrect: false,
            skillPoints: { 'UX Heuristics & Simplicity': 0 }
          },
          {
            id: 'ux-opt-3d',
            text: 'Hide the price total until the customer receives the package at their doorstep.',
            explanation: 'Extremely deceptive. Hidden pricing breeds immediate customer cancellations and returns.',
            isCorrect: false,
            skillPoints: { 'User Empathy & Research': 0 }
          }
        ]
      },
      {
        id: 'ux-task-4',
        step: 4,
        title: 'Accessible Form Feedback for Indian PIN Codes',
        instruction: 'When designing input validation for 6-digit Indian PIN codes and 10-digit mobile numbers, which implementation satisfies accessibility and usability standards?',
        hint: 'Provide inline validation when leaving the box (onBlur) with an icon and clear guidance (e.g. "PIN code must be 6 digits, e.g. 560001"), ensuring color isn\'t the only cue.',
        jargon: { 'Accessibility (WCAG AA)': 'International standard ensuring people with colorblindness or low vision can use screens easily' },
        type: 'single-choice',
        options: [
          {
            id: 'ux-opt-4a',
            text: 'Provide real-time inline validation with a clear red border, an alert icon, and helpful text (e.g. "Please enter a valid 6-digit PIN code"), so colorblind and rushed users are never confused.',
            explanation: 'Exemplary accessible design! Does not rely on color alone, provides assistive text, and confirms when input is valid.',
            isCorrect: true,
            skillPoints: { 'Mobile Accessibility': 100, 'Visual Design & Layout': 95 }
          },
          {
            id: 'ux-opt-4b',
            text: 'Only change the text box border to a light pink line with zero text or icons.',
            explanation: 'Fails accessibility guidelines. Colorblind users will not notice the faint pink hue, and it doesn\'t explain what went wrong.',
            isCorrect: false,
            skillPoints: { 'Mobile Accessibility': 20 }
          },
          {
            id: 'ux-opt-4c',
            text: 'Lock the user’s screen with a modal popup every time they type a wrong digit.',
            explanation: 'Interrupting keystrokes with modal popups is infuriating on mobile and drives users to abandon the app.',
            isCorrect: false,
            skillPoints: { 'UX Heuristics & Simplicity': 10 }
          },
          {
            id: 'ux-opt-4d',
            text: 'Don’t validate the PIN code at all and let couriers guess the address.',
            explanation: 'Causes high package delivery failures (RTO) and customer dissatisfaction.',
            isCorrect: false,
            skillPoints: { 'Mobile Accessibility': 0 }
          }
        ]
      }
    ]
  },
  {
    id: 'sim-software-developer',
    title: 'Diwali Dhamaka Cart Discount Bugfix',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    industry: 'E-Commerce Software (India)',
    difficulty: 'Intermediate',
    estimatedMinutes: 15,
    scenario: 'You are a Software Engineer at CloudBazaar India. During the "Diwali Mega Dhamaka Sale", customers reported an urgent issue: applying the festival coupon "DIWALI500" (flat ₹500 discount) on a ₹350 cart produced a negative total of -₹150.00! Because of the negative value, the payment gateway crashed and orders failed. You must inspect the code, identify the logic flaw, and implement a robust fix with 18% GST calculation.',
    skillsAssessed: ['Reading Code', 'Bug Hunting & Edge Cases', 'Writing Clean Logic', 'Automated Testing'],
    contextData: {
      bugTicket: {
        ticketId: 'CB-2048',
        severity: 'Critical / P0',
        summary: 'Applying flat ₹500 discount on carts under ₹500 calculates negative totals (-₹150), crashing UPI/Razorpay payment gateways.',
        reproduction: 'Add ₹350 item, apply coupon "DIWALI500", total shows -₹150.00 and payment gateway returns error 500.'
      },
      faultyCode: `// Faulty Cart Calculation in src/services/cartService.js
function calculateCartTotal(cartItems, couponDiscount) {
  let subtotal = 0;
  
  // Bug 1: Off-by-one array boundary error (<= instead of <)
  for (let i = 0; i <= cartItems.length; i++) {
    subtotal += cartItems[i].price * cartItems[i].quantity;
  }
  
  // Bug 2: Underflow! If coupon is ₹500 and subtotal is ₹350:
  // total becomes -₹150, which is illegal in retail!
  let total = subtotal - couponDiscount;
  
  // 18% GST calculation
  let gst = total * 0.18;
  
  return {
    subtotal: subtotal,
    discount: couponDiscount,
    gst: gst,
    finalTotal: total + gst
  };
}`
    },
    tasks: [
      {
        id: 'dev-task-1',
        step: 1,
        title: 'Spot the Array Boundary Regression',
        instruction: 'Review the `for` loop in the code snippet: `for (let i = 0; i <= cartItems.length; i++)`. What critical runtime bug occurs here?',
        hint: 'JavaScript arrays are indexed from 0 to length - 1. When `i === cartItems.length`, `cartItems[i]` evaluates to `undefined`, crashing with a TypeError.',
        jargon: { 'Off-by-One Error': 'A classic coding bug where an iteration goes one step too far past the boundary of an array' },
        type: 'single-choice',
        options: [
          {
            id: 'dev-opt-1a',
            text: 'Off-by-one error (<= instead of <). On the last loop, `cartItems[cartItems.length]` is undefined, causing `TypeError: Cannot read properties of undefined (reading "price")`.',
            explanation: 'Spot on! In JavaScript, arrays are 0-indexed. Using `<=` tries to access an element past the end of the array, crashing the server request.',
            isCorrect: true,
            skillPoints: { 'Bug Hunting & Edge Cases': 100, 'Reading Code': 95 }
          },
          {
            id: 'dev-opt-1b',
            text: 'The variable name `subtotal` is an illegal keyword in JavaScript.',
            explanation: 'Incorrect. `subtotal` is a completely legal, standard variable identifier.',
            isCorrect: false,
            skillPoints: { 'Reading Code': 20 }
          },
          {
            id: 'dev-opt-1c',
            text: 'JavaScript loops can only count backwards, not forwards.',
            explanation: 'Incorrect. Standard loops count forwards and backwards effortlessly.',
            isCorrect: false,
            skillPoints: { 'Reading Code': 10 }
          },
          {
            id: 'dev-opt-1d',
            text: 'Multiplication (*) is not supported inside for loops.',
            explanation: 'Incorrect. Arithmetic operations are fully supported in all loop scopes.',
            isCorrect: false,
            skillPoints: { 'Reading Code': 10 }
          }
        ]
      },
      {
        id: 'dev-task-2',
        step: 2,
        title: 'Detect Mathematical Underflow in Indian Rupee Discounts',
        instruction: 'Analyze the discount math: `let total = subtotal - couponDiscount;`. If a student with a ₹350 cart applies a flat ₹500 coupon, what happens, and what should be the financial boundary?',
        hint: 'Subtracting ₹500 from ₹350 gives -₹150. A discount should never exceed the subtotal—it must be clamped so the lowest price is ₹0.00 (free).',
        jargon: { 'Underflow / Clamping': 'Ensuring a number does not drop below an allowed minimum limit (e.g. ₹0 floor)' },
        type: 'single-choice',
        options: [
          {
            id: 'dev-opt-2a',
            text: 'Underflow gives -₹150. A discount must be bounded using `Math.max(0, subtotal - couponDiscount)` so that the discount never exceeds the subtotal, flooring at ₹0.00.',
            explanation: 'Precise financial software logic! In retail, a discount can at most make the items free (₹0). It must never turn into negative currency.',
            isCorrect: true,
            skillPoints: { 'Writing Clean Logic': 100, 'Bug Hunting & Edge Cases': 95 }
          },
          {
            id: 'dev-opt-2b',
            text: 'The payment gateway will automatically pay the customer ₹150 in cash.',
            explanation: 'Absurd. Payment gateways do not dispense money to customers during a checkout transaction.',
            isCorrect: false,
            skillPoints: { 'Bug Hunting & Edge Cases': 15 }
          },
          {
            id: 'dev-opt-2c',
            text: 'The 18% GST calculation will magically turn the total back to positive.',
            explanation: 'Incorrect. Calculating 18% GST on -₹150 results in -₹27 GST, making the total even more negative (-₹177)!',
            isCorrect: false,
            skillPoints: { 'Bug Hunting & Edge Cases': 20 }
          },
          {
            id: 'dev-opt-2d',
            text: 'Coupons should be banned completely from Indian shopping sites.',
            explanation: 'Impractical. Festival coupons drive billions in festive sales across India.',
            isCorrect: false,
            skillPoints: { 'Writing Clean Logic': 10 }
          }
        ]
      },
      {
        id: 'dev-task-3',
        step: 3,
        title: 'Select the Robust, Defensive Production Refactor',
        instruction: 'Which refactored implementation handles empty carts, array boundaries, null coupons, discount clamping, and 18% GST rounding in Indian Rupees (₹) correctly?',
        hint: 'Use `cartItems.reduce()` to safely sum prices without index bounds issues, clamp the discount with `Math.min(couponDiscount, subtotal)`, and round currency to 2 decimals.',
        type: 'single-choice',
        options: [
          {
            id: 'dev-opt-3a',
            text: `function calculateCartTotal(cartItems = [], couponDiscount = 0) {
  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    return { subtotal: 0, discount: 0, gst: 0, finalTotal: 0 };
  }
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const effectiveDiscount = Math.min(couponDiscount, subtotal);
  const discountedSubtotal = Math.max(0, subtotal - effectiveDiscount);
  const gst = Number((discountedSubtotal * 0.18).toFixed(2));
  const finalTotal = Number((discountedSubtotal + gst).toFixed(2));
  return { subtotal, discount: effectiveDiscount, gst, finalTotal };
}`,
            explanation: 'Exemplary software engineering! Uses safe `.reduce()` aggregation, array guards, clamped discount boundaries, 18% GST calculation, and `.toFixed(2)` currency rounding.',
            isCorrect: true,
            skillPoints: { 'Writing Clean Logic': 100, 'Reading Code': 100 }
          },
          {
            id: 'dev-opt-3b',
            text: `function calculateCartTotal(cartItems, couponDiscount) {
  return cartItems[0].price - couponDiscount;
}`,
            explanation: 'Extremely fragile. Ignores multi-item carts, quantities, GST, empty arrays, and negative boundaries.',
            isCorrect: false,
            skillPoints: { 'Writing Clean Logic': 10 }
          },
          {
            id: 'dev-opt-3c',
            text: `function calculateCartTotal(cartItems) {
  return 0; // Make everything free
}`,
            explanation: 'Making all products ₹0.00 would bankrupt the store immediately!',
            isCorrect: false,
            skillPoints: { 'Writing Clean Logic': 0 }
          },
          {
            id: 'dev-opt-3d',
            text: `function calculateCartTotal(cartItems, coupon) {
  var s = 0;
  for (var i = 0; i < cartItems.length; i++) s += cartItems[i].price;
  return s - coupon;
}`,
            explanation: 'Incomplete. Misses item quantities, negative discount clamping, 18% GST, and empty cart guards.',
            isCorrect: false,
            skillPoints: { 'Writing Clean Logic': 30 }
          }
        ]
      },
      {
        id: 'dev-task-4',
        step: 4,
        title: 'Design Automated Regression Test Suite',
        instruction: 'To guarantee this regression never happens again in production deployment pipelines, which test assertion suite comprehensively covers the edge cases?',
        hint: 'A good test suite checks: (1) Normal cart with discount, (2) Discount larger than subtotal asserts ₹0 floor, (3) Empty cart returns ₹0 without crashing, (4) GST calculations.',
        type: 'single-choice',
        options: [
          {
            id: 'dev-opt-4a',
            text: 'Test suite with 4 cases: (1) Normal cart: ₹1,000 subtotal with ₹200 coupon asserts ₹800 + 18% GST; (2) Boundary underflow: ₹350 cart with ₹500 coupon asserts ₹0 final; (3) Empty cart array asserts 0 totals without crashing; (4) Zero coupon asserts exact 18% GST.',
            explanation: 'Comprehensive test engineering! Covers happy paths, boundary edge cases, empty states, and GST tax precision.',
            isCorrect: true,
            skillPoints: { 'Automated Testing': 100, 'Bug Hunting & Edge Cases': 95 }
          },
          {
            id: 'dev-opt-4b',
            text: 'A single test asserting that 500 - 350 equals 150.',
            explanation: 'Inadequate. Trivial arithmetic does not verify real cart objects, boundary clamping, GST, or empty array safety.',
            isCorrect: false,
            skillPoints: { 'Automated Testing': 20 }
          },
          {
            id: 'dev-opt-4c',
            text: 'No testing needed; if code compiles, it always works perfectly.',
            explanation: 'Major fallacy. Code compilation does not prevent logic regressions or runtime edge cases.',
            isCorrect: false,
            skillPoints: { 'Automated Testing': 0 }
          },
          {
            id: 'dev-opt-4d',
            text: 'Only test with ₹1,00,000 orders and ignore smaller orders.',
            explanation: 'Fails to test the exact edge case where a coupon is larger than a small cart.',
            isCorrect: false,
            skillPoints: { 'Automated Testing': 15 }
          }
        ]
      }
    ]
  },
  {
    id: 'sim-cybersecurity-analyst',
    title: 'Stopping an OTP Phishing & Bank Scam Attack',
    careerId: 'cybersecurity-analyst',
    careerTitle: 'Cybersecurity Defender',
    industry: 'Cyber Defense & Banking (India)',
    difficulty: 'Beginner Friendly',
    estimatedMinutes: 15,
    scenario: 'You are working as an Incident Response Analyst at SecurePay India. On a Monday morning, customer support alerts you that over 40 users received fake SMS messages claiming: "Your KYC verification has expired. Click link immediately to prevent bank account freeze." Victims who clicked were sent to a convincing fake phishing portal attempting to harvest netbanking passwords and bank OTPs. You must investigate the attack, block the malicious domain, and protect users.',
    skillsAssessed: ['Threat Triage & Investigation', 'Domain & Network Blocking', 'Account Security & 2FA', 'User Security Education'],
    contextData: {
      alertTelemetry: {
        attackType: 'SMS Phishing (Smishing) & Credential Harvesting',
        phishingDomain: 'http://secure-kyc-update-india.xyz',
        sourceIp: '185.220.101.5 (Anonymous Bulletproof Proxy)',
        interceptedVictims: '42 customers clicked link, 14 entered phone numbers & OTPs'
      },
      fakeSmsText: 'ALERT: Dear Customer, Your KYC verification is pending. Your account will be suspended today. Update now at http://secure-kyc-update-india.xyz to receive ₹2,000 festive bonus.'
    },
    tasks: [
      {
        id: 'sec-task-1',
        step: 1,
        title: 'Triage the Suspicious Link and Spot Phishing Red Flags',
        instruction: 'Review the SMS alert: "Update now at http://secure-kyc-update-india.xyz". What are the glaring indicators that this is a cyber scam?',
        hint: 'Legitimate Indian banks and payment companies use official `.com` or `.co.in` domains with HTTPS encryption, and NEVER ask for passwords/OTPs via random `.xyz` SMS links or promise instant cash bonuses for KYC.',
        jargon: { 'Phishing': 'Fake websites or messages created by scammers to trick you into entering your private passwords or OTPs', 'KYC': 'Know Your Customer (identity verification required by RBI)' },
        type: 'single-choice',
        options: [
          {
            id: 'sec-opt-1a',
            text: 'Obvious scam: Uses an insecure HTTP `.xyz` domain, creates false urgency ("account suspended today"), offers an unrealistic cash bonus, and legitimate banks never ask for passwords over SMS.',
            explanation: 'Spot on! Banks and payment apps never use `.xyz` domains, never ask for passwords/OTPs via SMS, and never threaten instant account freezes over text.',
            isCorrect: true,
            skillPoints: { 'Threat Triage & Investigation': 100, 'Account Security & 2FA': 90 }
          },
          {
            id: 'sec-opt-1b',
            text: 'It is a legitimate message because it mentions the word "KYC".',
            explanation: 'Dangerous mistake! Scammers frequently use official words like "KYC", "RBI", or "Income Tax" to sound authoritative.',
            isCorrect: false,
            skillPoints: { 'Threat Triage & Investigation': 0 }
          },
          {
            id: 'sec-opt-1c',
            text: 'It is real because everyone likes getting a ₹2,000 bonus.',
            explanation: 'False urgency paired with free money is the classic social engineering bait used by cyber fraudsters.',
            isCorrect: false,
            skillPoints: { 'Threat Triage & Investigation': 10 }
          },
          {
            id: 'sec-opt-1d',
            text: 'Nothing is suspicious about `.xyz` domains.',
            explanation: 'Throwaway top-level domains like `.xyz` bought anonymously for a few rupees are heavily favored by phishing gangs.',
            isCorrect: false,
            skillPoints: { 'Threat Triage & Investigation': 15 }
          }
        ]
      },
      {
        id: 'sec-task-2',
        step: 2,
        title: 'Immediate Containment: Block the Malicious Infrastructure',
        instruction: '14 customers have already clicked the link. What is your immediate first technical defense step to stop any more users from falling into the trap?',
        hint: 'Block the phishing domain at the firewall / DNS resolver level and submit an emergency takedown request to CERT-In / domain registrar.',
        jargon: { 'DNS Sinkhole': 'Redirecting traffic intended for a scam website to a safe warning screen', 'CERT-In': 'Indian Computer Emergency Response Team (national agency for cyber security incidents)' },
        type: 'single-choice',
        options: [
          {
            id: 'sec-opt-2a',
            text: 'Immediately add the domain `secure-kyc-update-india.xyz` and IP `185.220.101.5` to network DNS sinkholes/firewall blocklists, and file an emergency takedown notice with the domain registrar and CERT-In.',
            explanation: 'Textbook incident response! Rapid DNS sinkholing prevents any more employees or customers from accessing the malicious portal.',
            isCorrect: true,
            skillPoints: { 'Domain & Network Blocking': 100, 'Threat Triage & Investigation': 95 }
          },
          {
            id: 'sec-opt-2b',
            text: 'Send a reply text to the scammer asking them politely to stop.',
            explanation: 'Pointless. Cyber crime syndicates ignore polite requests and you just verify your phone number is active.',
            isCorrect: false,
            skillPoints: { 'Domain & Network Blocking': 0 }
          },
          {
            id: 'sec-opt-2c',
            text: 'Wait until next week to see if more people get scammed.',
            explanation: 'In cyber security, every minute of delay allows fraudsters to drain more bank accounts.',
            isCorrect: false,
            skillPoints: { 'Domain & Network Blocking': 10 }
          },
          {
            id: 'sec-opt-2d',
            text: 'Turn off the entire company electricity grid.',
            explanation: 'Excessive and disruptive. Targeted network blocking is the appropriate response.',
            isCorrect: false,
            skillPoints: { 'Domain & Network Blocking': 5 }
          }
        ]
      },
      {
        id: 'sec-task-3',
        step: 3,
        title: 'Remediate Compromised Customer Accounts',
        instruction: '14 customers submitted their phone numbers and OTPs on the fake portal. What security measures should you immediately take on their accounts?',
        hint: 'Immediately revoke active sessions, force a password reset, temporarily freeze outgoing transactions until verified, and contact the affected users.',
        type: 'single-choice',
        options: [
          {
            id: 'sec-opt-3a',
            text: 'Immediately invalidate all active session tokens for the 14 accounts, place a temporary 24-hour security hold on outgoing fund transfers, force an authentic password reset, and call the victims directly.',
            explanation: 'Outstanding incident containment! Invalidating tokens kicks out the attacker, and the temporary hold prevents fraudulent money transfers.',
            isCorrect: true,
            skillPoints: { 'Account Security & 2FA': 100, 'Threat Triage & Investigation': 95 }
          },
          {
            id: 'sec-opt-3b',
            text: 'Delete the 14 customer accounts permanently so you don\'t have to deal with them.',
            explanation: 'Terrible customer care! Victims need protection, not account deletion.',
            isCorrect: false,
            skillPoints: { 'Account Security & 2FA': 10 }
          },
          {
            id: 'sec-opt-3c',
            text: 'Post their passwords publicly on social media to warn them.',
            explanation: 'Catastrophic privacy violation that exposes them to even more hackers.',
            isCorrect: false,
            skillPoints: { 'Account Security & 2FA': 0 }
          },
          {
            id: 'sec-opt-3d',
            text: 'Do nothing because users are responsible for their own passwords.',
            explanation: 'Banks and payment companies have a regulatory and ethical duty to detect and prevent unauthorized fraud.',
            isCorrect: false,
            skillPoints: { 'Account Security & 2FA': 15 }
          }
        ]
      },
      {
        id: 'sec-task-4',
        step: 4,
        title: 'Prevent Future Scams: Cyber Hygiene Advisory',
        instruction: 'What in-app warning banner and notification should you publish across the app to empower Indian users against future KYC smishing attacks?',
        hint: 'A clear, prominent advisory: "Bank representatives will NEVER ask for OTPs or passwords over SMS or phone calls. Never click unverified SMS links."',
        type: 'single-choice',
        options: [
          {
            id: 'sec-opt-4a',
            text: 'Publish an in-app security alert and SMS advisory: "Security Notice: SecurePay will NEVER ask for your OTP, PIN, or password over SMS or WhatsApp. Never click third-party links promising cash for KYC."',
            explanation: 'Perfect preventative education! Proactive customer awareness cuts phishing victim rates by over 75%.',
            isCorrect: true,
            skillPoints: { 'User Security Education': 100, 'Account Security & 2FA': 95 }
          },
          {
            id: 'sec-opt-4b',
            text: 'Send an email written in dense legal terminology that nobody can understand.',
            explanation: 'Users will ignore long legal text. Clear, punchy warnings save people from scams.',
            isCorrect: false,
            skillPoints: { 'User Security Education': 20 }
          },
          {
            id: 'sec-opt-4c',
            text: 'Stop sending SMS notifications for all banking services.',
            explanation: 'SMS transaction alerts are an essential security safeguard mandated by the Reserve Bank of India.',
            isCorrect: false,
            skillPoints: { 'User Security Education': 10 }
          },
          {
            id: 'sec-opt-4d',
            text: 'Ban all users aged under 25 from using the app.',
            explanation: 'Discriminatory and senseless.',
            isCorrect: false,
            skillPoints: { 'User Security Education': 0 }
          }
        ]
      }
    ]
  },
  {
    id: 'sim-digital-marketer',
    title: 'Diwali Festive Student Campaign Launch',
    careerId: 'digital-marketer',
    careerTitle: 'Digital Marketer',
    industry: 'Marketing & Social Media (India)',
    difficulty: 'Beginner Friendly',
    estimatedMinutes: 15,
    scenario: 'You are a Growth Marketing Intern at EduTech India. The company is launching a Diwali festival laptop & coding course bundle with a total marketing budget of ₹50,000. Your goal: pick the best student keyword targets, design high-converting Instagram & YouTube ad creative, and optimize marketing spend to maximize return on ad spend (ROAS).',
    skillsAssessed: ['Keyword & Audience Targeting', 'Creative Ad Copywriting', 'Conversion Rate Optimization', 'Budget & ROAS Management'],
    contextData: {
      campaignOverview: {
        budget: '₹50,000 total ad spend',
        targetAudience: 'College students (18-24) studying Engineering, Science, Arts, and Commerce across Delhi, Bengaluru, Mumbai, Pune, and Hyderabad',
        productOffer: '₹3,499 Festive Student Coding & Laptop Setup Kit (Special Diwali 50% discount)'
      },
      channelPerformanceTest: [
        { channel: 'Instagram Reels & Stories', spend: '₹15,000', clicks: '3,200', studentSignups: '164', roas: '3.8x (Highest)' },
        { channel: 'Google Search Ads', spend: '₹20,000', clicks: '1,400', studentSignups: '98', roas: '1.7x' },
        { channel: 'College Campus Banners', spend: '₹15,000', clicks: '450 (QR scan)', studentSignups: '18', roas: '0.4x (Losing money)' }
      ]
    },
    tasks: [
      {
        id: 'mkt-task-1',
        step: 1,
        title: 'Select High-Intent Search Keywords for Indian Students',
        instruction: 'You have ₹10,000 for Google Search Ads. Which set of keywords captures students actively searching for career skills during festival break?',
        hint: 'Look for phrases that show clear intent to learn coding or prepare for placements (e.g. "best coding courses for college students", "placement prep online India").',
        jargon: { 'Search Intent': 'What a person is actually trying to find or achieve when they type a query into Google' },
        type: 'single-choice',
        options: [
          {
            id: 'mkt-opt-1a',
            text: 'High-Intent Keywords: "best coding courses for college students", "learn full stack web development India", "placement interview preparation course", "laptop discount for engineering students"',
            explanation: 'Spot on! These keywords capture active high-intent students who are already looking to learn and buy skills for college placements.',
            isCorrect: true,
            skillPoints: { 'Keyword & Audience Targeting': 100, 'Conversion Rate Optimization': 90 }
          },
          {
            id: 'mkt-opt-1b',
            text: 'Generic Words: "computer", "internet", "diwali festival", "study"',
            explanation: 'Too generic! You will waste your ₹10,000 budget on random clicks from people looking for Diwali holiday dates or computer wallpapers.',
            isCorrect: false,
            skillPoints: { 'Keyword & Audience Targeting': 20 }
          },
          {
            id: 'mkt-opt-1c',
            text: 'Irrelevant keywords: "buy gaming chair online free shipping"',
            explanation: 'Off-target. People searching for furniture are not looking for coding courses or placement prep.',
            isCorrect: false,
            skillPoints: { 'Keyword & Audience Targeting': 10 }
          },
          {
            id: 'mkt-opt-1d',
            text: 'Only bid on your own company name: "EduTech India"',
            explanation: 'Bidding only on your own brand reaches people who already know you, failing to acquire new college students.',
            isCorrect: false,
            skillPoints: { 'Keyword & Audience Targeting': 25 }
          }
        ]
      },
      {
        id: 'mkt-task-2',
        step: 2,
        title: 'Choose the Highest-Converting Ad Copy for Instagram Reels',
        instruction: 'Which Instagram Reel caption and hook will resonate most with Indian college students feeling anxious about upcoming campus placements?',
        hint: 'Address the real student pain point: placements anxiety and lack of project experience, with an affordable festive discount.',
        jargon: { 'Ad Hook': 'The first 3 seconds of a video or headline that stops the user from scrolling past' },
        type: 'single-choice',
        options: [
          {
            id: 'mkt-opt-2a',
            text: 'Hook: "Scared of upcoming campus placement coding rounds? Stop memorizing theory. Build 3 real portfolio apps this Diwali break for just ₹3,499. Over 5,000 college students already enrolled. Tap to start!"',
            explanation: 'Exceptional copywriting! Hits the core emotional desire (clearing placements), offers a concrete practical solution (3 portfolio apps), and provides social proof.',
            isCorrect: true,
            skillPoints: { 'Creative Ad Copywriting': 100, 'Keyword & Audience Targeting': 95 }
          },
          {
            id: 'mkt-opt-2b',
            text: '"We sell educational software. Please consider purchasing our modules today."',
            explanation: 'Extremely boring and passive. Students will scroll right past without feeling any motivation.',
            isCorrect: false,
            skillPoints: { 'Creative Ad Copywriting': 15 }
          },
          {
            id: 'mkt-opt-2c',
            text: '"Become a billionaire CEO in 24 hours without learning anything!"',
            explanation: 'Unrealistic clickbait that destroys brand trust and violates advertising guidelines.',
            isCorrect: false,
            skillPoints: { 'Creative Ad Copywriting': 0 }
          },
          {
            id: 'mkt-opt-2d',
            text: 'Post a blank video with no sound or text.',
            explanation: 'Waste of ad budget.',
            isCorrect: false,
            skillPoints: { 'Creative Ad Copywriting': 0 }
          }
        ]
      },
      {
        id: 'mkt-task-3',
        step: 3,
        title: 'A/B Test the Landing Page Checkout Experience',
        instruction: 'Students who click your Instagram ad land on the website. Which change will increase sign-up conversions most effectively?',
        hint: 'Add student social proof (testimonials from seniors placed at TCS/Infosys/Google), 1-tap UPI payment, and an instant syllabus download.',
        jargon: { 'A/B Testing': 'Showing version A to half the visitors and version B to the other half to see which generates more sales' },
        type: 'single-choice',
        options: [
          {
            id: 'mkt-opt-3a',
            text: 'Version B: Add video reviews from real college seniors placed at top tech companies, display a 1-tap UPI payment button, and offer a free preview lesson before asking for payment.',
            explanation: 'Masterful conversion optimization! Social proof builds trust, free preview lessons remove hesitation, and 1-tap UPI eliminates checkout friction.',
            isCorrect: true,
            skillPoints: { 'Conversion Rate Optimization': 100, 'Creative Ad Copywriting': 95 }
          },
          {
            id: 'mkt-opt-3b',
            text: 'Version B: Require students to upload their 10th grade marksheet and passport before viewing the price.',
            explanation: 'Friction overload! Demanding unnecessary documents destroys sign-up rates.',
            isCorrect: false,
            skillPoints: { 'Conversion Rate Optimization': 0 }
          },
          {
            id: 'mkt-opt-3c',
            text: 'Version B: Increase the price from ₹3,499 to ₹85,000.',
            explanation: 'Out of reach for average college students, resulting in near-zero purchases.',
            isCorrect: false,
            skillPoints: { 'Conversion Rate Optimization': 10 }
          },
          {
            id: 'mkt-opt-3d',
            text: 'Version B: Remove the "Enroll Now" button so users have to search for it.',
            explanation: 'Removing call-to-action buttons makes it impossible for customers to buy.',
            isCorrect: false,
            skillPoints: { 'Conversion Rate Optimization': 0 }
          }
        ]
      },
      {
        id: 'mkt-task-4',
        step: 4,
        title: 'Reallocate Ad Budget Based on Performance Data (ROAS)',
        instruction: 'Review the channel test data: Instagram generated a 3.8x ROAS (₹15,000 spend -> ₹57,000 sales), Google Ads had 1.7x ROAS, while physical campus posters only got a 0.4x ROAS (losing money). What should you do with the remaining ₹25,000 marketing budget?',
        hint: 'Double down on your winner! Cut the failing physical posters and shift 80% of budget into Instagram Reels/Stories and retargeting ads.',
        jargon: { 'ROAS': 'Return on Ad Spend — revenue generated for every ₹1 spent on ads (3.8x means ₹3.80 earned for every ₹1 spent!)' },
        type: 'single-choice',
        options: [
          {
            id: 'mkt-opt-4a',
            text: 'Double down on high performance: Stop spending on physical campus posters (0.4x ROAS), allocate 75% of remaining funds to Instagram Reels & Stories (3.8x ROAS), and use 25% for high-intent Google Search retargeting.',
            explanation: 'Smart data-driven marketing management! Reallocating budget to the highest ROAS channel maximizes profit and student enrollment.',
            isCorrect: true,
            skillPoints: { 'Budget & ROAS Management': 100, 'Conversion Rate Optimization': 95 }
          },
          {
            id: 'mkt-opt-4b',
            text: 'Spend all ₹25,000 on physical posters because printing paper feels nice.',
            explanation: 'Ignoring performance data and investing in losing channels (0.4x ROAS) burns company capital.',
            isCorrect: false,
            skillPoints: { 'Budget & ROAS Management': 10 }
          },
          {
            id: 'mkt-opt-4c',
            text: 'Give all the money to an influencer with 1 million fake followers who don’t live in India.',
            explanation: 'Vanity metrics. Influencers with fake followers do not generate real student conversions.',
            isCorrect: false,
            skillPoints: { 'Budget & ROAS Management': 0 }
          },
          {
            id: 'mkt-opt-4d',
            text: 'Hide the remaining budget under your mattress.',
            explanation: 'A growth marketer’s job is to efficiently deploy capital for measurable audience growth.',
            isCorrect: false,
            skillPoints: { 'Budget & ROAS Management': 0 }
          }
        ]
      }
    ]
  }
];
