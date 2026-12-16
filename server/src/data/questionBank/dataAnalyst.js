// ============================================================================
// CAREERPATH QUESTION BANK: DATA ANALYST (30 Questions: 10 Easy, 10 Medium, 10 Hard)
// Fictional E-Commerce Company: CareerPath
// ============================================================================

export const dataAnalystQuestions = [
  // --------------------------------------------------------------------------
  // LEVEL 1: EASY (BEGINNER) - 10 QUESTIONS
  // Focus: Reading tables, basic metrics (mean/sum), spotting obvious trends, chart types
  // --------------------------------------------------------------------------
  {
    id: 'da-l1-q1',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 1,
    title: 'Reading the Regional Sales Table',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Data Analysts regularly inspect tables of sales numbers across different geographic territories to see where business is growing or declining.',
      keyTerms: [
        { term: 'Revenue', definition: 'The total money brought in from sales before deducting expenses.' },
        { term: 'Quarter (Q1, Q2, Q3, Q4)', definition: 'A 3-month business financial period (e.g., Q1 = Jan-Mar, Q3 = Jul-Sep).' }
      ],
      realWorldExample: 'CareerPath operates regional shipping hubs across North (Delhi), South (Bengaluru), West (Mumbai), and East (Kolkata).',
      whatYouWillDo: 'Review the sales table and identify the region that generated the highest total revenue in Q3.',
      microExample: 'Region A = ₹10L, Region B = ₹25L -> Region B is the highest performer.'
    },
    contextData: {
      table: [
        { region: 'North Zone (Delhi Hub)', q1: '₹1.35 Cr', q2: '₹1.45 Cr', q3: '₹0.92 Cr' },
        { region: 'South Zone (Bengaluru Hub)', q1: '₹1.80 Cr', q2: '₹1.95 Cr', q3: '₹2.10 Cr' },
        { region: 'West Zone (Mumbai Hub)', q1: '₹1.60 Cr', q2: '₹1.70 Cr', q3: '₹1.78 Cr' },
        { region: 'East Zone (Kolkata Hub)', q1: '₹0.95 Cr', q2: '₹1.02 Cr', q3: '₹1.08 Cr' }
      ]
    },
    instruction: 'Looking at the Q3 sales data above, which region recorded the highest revenue for CareerPath?',
    options: [
      {
        id: 'opt-a',
        text: 'South Zone (Bengaluru Hub) with ₹2.10 Crore',
        isCorrect: true,
        explanation: 'Correct! South Zone led all territories with ₹2.10 Cr in Q3, continuing its steady quarterly growth.',
        skillPoints: { 'Table Interpretation': 100, 'Data Literacy': 95 }
      },
      {
        id: 'opt-b',
        text: 'North Zone (Delhi Hub) with ₹0.92 Crore',
        isCorrect: false,
        explanation: 'Incorrect. North Zone actually recorded the lowest Q3 revenue among all major zones.',
        skillPoints: { 'Table Interpretation': 15 }
      },
      {
        id: 'opt-c',
        text: 'West Zone with ₹1.78 Crore',
        isCorrect: false,
        explanation: 'West Zone performed solidly with ₹1.78 Cr, but South Zone was higher at ₹2.10 Cr.',
        skillPoints: { 'Table Interpretation': 30 }
      },
      {
        id: 'opt-d',
        text: 'East Zone with ₹1.08 Crore',
        isCorrect: false,
        explanation: 'East Zone generated ₹1.08 Cr, which is lower than South and West.',
        skillPoints: { 'Table Interpretation': 20 }
      }
    ],
    hint: 'Compare the four numbers in the Q3 column: 0.92 Cr, 2.10 Cr, 1.78 Cr, 1.08 Cr. Which is the largest?',
    explanation: 'Basic table inspection is the first step in data analysis: comparing values in a specific column to answer business questions.',
    skillsAssessed: ['Table Interpretation', 'Data Literacy']
  },
  {
    id: 'da-l1-q2',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 2,
    title: 'Spotting the Alarming Trend',
    type: 'single-choice',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Finding anomalies—sudden drops or unexpected spikes in business numbers—alerts managers to fix urgent problems.',
      keyTerms: [
        { term: 'Trend', definition: 'The general direction in which numbers are moving over time (upward, flat, downward).' },
        { term: 'Drop / Deficit', definition: 'A decrease in performance compared to previous periods.' }
      ],
      realWorldExample: 'If a warehouse starts shipping broken boxes, customer returns will skyrocket and sales will plunge.',
      whatYouWillDo: 'Identify which zone experienced a steep negative collapse in sales from Q2 to Q3.',
      microExample: 'Q2: ₹1.45 Cr -> Q3: ₹0.92 Cr = -₹0.53 Cr drop.'
    },
    instruction: 'Between Q2 and Q3, which CareerPath zone experienced a severe, alarming drop in sales while all other zones grew?',
    options: [
      {
        id: 'opt-a',
        text: 'North Zone (plunged from ₹1.45 Cr down to ₹0.92 Cr)',
        isCorrect: true,
        explanation: 'Spot on! While South, West, and East all grew, North Zone dropped by over 36% (-₹53 Lakhs). This requires immediate investigation!',
        skillPoints: { 'Trend Analysis': 100, 'Anomaly Detection': 95 }
      },
      {
        id: 'opt-b',
        text: 'South Zone (grew from ₹1.95 Cr to ₹2.10 Cr)',
        isCorrect: false,
        explanation: 'South Zone grew by +₹15 Lakhs; this is a healthy upward trend, not a drop.',
        skillPoints: { 'Trend Analysis': 10 }
      },
      {
        id: 'opt-c',
        text: 'West Zone (grew from ₹1.70 Cr to ₹1.78 Cr)',
        isCorrect: false,
        explanation: 'West Zone expanded steadily by +₹8 Lakhs.',
        skillPoints: { 'Trend Analysis': 10 }
      },
      {
        id: 'opt-d',
        text: 'East Zone (grew from ₹1.02 Cr to ₹1.08 Cr)',
        isCorrect: false,
        explanation: 'East Zone grew by +₹6 Lakhs.',
        skillPoints: { 'Trend Analysis': 10 }
      }
    ],
    hint: 'Look for the only zone whose Q3 sales number is smaller than its Q2 sales number.',
    explanation: 'Identifying negative divergences is a vital data analyst responsibility. It uncovers operational issues like supply chain or logistics failures.',
    skillsAssessed: ['Trend Analysis', 'Anomaly Detection']
  },
  {
    id: 'da-l1-q3',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 3,
    title: 'Selecting the Best Chart Type',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Different chart types serve different purposes. Choosing the right visualization helps leaders understand data in seconds.',
      keyTerms: [
        { term: 'Line Chart', definition: 'Ideal for showing changes and trends over continuous time (days, months, quarters).' },
        { term: 'Bar Chart', definition: 'Best for comparing distinct categories side-by-side (e.g., product categories).' },
        { term: 'Pie Chart', definition: 'Shows percentage parts of a whole (best with 3 to 5 slices).' }
      ],
      realWorldExample: 'CareerPath management wants to see monthly website visitor growth from January to December.',
      whatYouWillDo: 'Choose the most effective chart type to display trends over continuous time.',
      microExample: 'Sales over 12 months -> Line Chart.'
    },
    instruction: 'Which chart type is best suited to display CareerPath’s website traffic trends month-by-month over the past year?',
    options: [
      {
        id: 'opt-a',
        text: 'Line Chart with months along the X-axis',
        isCorrect: true,
        explanation: 'Correct! Line charts are the gold standard for continuous time-series data because viewers can follow the line up and down.',
        skillPoints: { 'Data Visualization': 100, 'Chart Selection': 95 }
      },
      {
        id: 'opt-b',
        text: 'A 3D Pie Chart with 365 daily slices',
        isCorrect: false,
        explanation: 'A pie chart with hundreds of slices is completely unreadable and distorted.',
        skillPoints: { 'Data Visualization': 10 }
      },
      {
        id: 'opt-c',
        text: 'A Scatter Plot with no axis labels',
        isCorrect: false,
        explanation: 'Unlabeled scatter plots confuse stakeholders and do not connect continuous monthly time intervals.',
        skillPoints: { 'Data Visualization': 15 }
      },
      {
        id: 'opt-d',
        text: 'A blank Word document',
        isCorrect: false,
        explanation: 'A blank document provides zero visualization.',
        skillPoints: { 'Data Visualization': 5 }
      }
    ],
    hint: 'Think: What chart connects monthly data points with a line to show upward or downward movement?',
    explanation: 'Line charts clearly reveal acceleration, dips, and seasonality across continuous time periods.',
    skillsAssessed: ['Data Visualization', 'Chart Selection']
  },
  {
    id: 'da-l1-q4',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 4,
    title: 'Numerical: Calculating Average Order Value (AOV)',
    type: 'numerical',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Average Order Value (AOV) tells a business how much money each customer spends on average per checkout.',
      keyTerms: [
        { term: 'AOV Formula', definition: 'Total Revenue ÷ Total Number of Orders.' }
      ],
      realWorldExample: 'If CareerPath makes ₹10,000 from 10 orders, the AOV is ₹1,000 per order.',
      whatYouWillDo: 'Calculate the AOV for the smart accessories category given total sales and order count.',
      microExample: '₹50,000 revenue ÷ 100 orders = ₹500 per order.'
    },
    instruction: 'CareerPath generated ₹2,50,000 in revenue from 500 customer orders for wireless chargers. What was the Average Order Value (AOV)?',
    options: [
      {
        id: 'opt-a',
        text: '₹500 (₹2,50,000 ÷ 500 orders)',
        isCorrect: true,
        explanation: 'Spot on! ₹2,50,000 total revenue divided by 500 orders gives an Average Order Value of ₹500.',
        skillPoints: { 'Business Metrics': 100, 'Basic Math': 100 }
      },
      {
        id: 'opt-b',
        text: '₹2,500',
        isCorrect: false,
        explanation: 'Incorrect. ₹2,50,000 ÷ 500 = 500, not 2,500.',
        skillPoints: { 'Business Metrics': 20 }
      },
      {
        id: 'opt-c',
        text: '₹50',
        isCorrect: false,
        explanation: 'Off by a zero. Dividing 250,000 by 500 yields 500.',
        skillPoints: { 'Business Metrics': 20 }
      },
      {
        id: 'opt-d',
        text: '₹1,250',
        isCorrect: false,
        explanation: 'Incorrect calculation.',
        skillPoints: { 'Business Metrics': 10 }
      }
    ],
    hint: 'Divide the total revenue (250,000) by the number of orders (500).',
    explanation: 'AOV is one of the most vital e-commerce metrics; increasing AOV through bundles or cross-selling directly boosts profitability.',
    skillsAssessed: ['Business Metrics', 'Basic Math']
  },
  {
    id: 'da-l1-q5',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 5,
    title: 'Data Cleaning: Identifying Duplicate Records',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Real-world data is often messy. System glitches can record the same customer purchase twice, which artificially inflates revenue numbers.',
      keyTerms: [
        { term: 'Duplicate Record', definition: 'Multiple rows having the identical transaction ID, timestamp, customer ID, and amount.' },
        { term: 'Data Deduplication', definition: 'The process of identifying and removing redundant copies to keep data accurate.' }
      ],
      realWorldExample: 'A customer clicks "Submit" twice rapidly, creating two identical rows in the order table for Order #9812.',
      whatYouWillDo: 'Identify the duplicate transaction in a small sample order log.',
      microExample: 'Row 1: #101, ₹500. Row 2: #101, ₹500 -> Duplicate!'
    },
    contextData: {
      orders: [
        { id: 101, customer: 'Priya S.', product: 'Earbuds', amount: '₹1,499', time: '14:02:11' },
        { id: 102, customer: 'Aman K.', product: 'Power Bank', amount: '₹999', time: '14:03:45' },
        { id: 101, customer: 'Priya S.', product: 'Earbuds', amount: '₹1,499', time: '14:02:11' },
        { id: 103, customer: 'Neha R.', product: 'Laptop Stand', amount: '₹799', time: '14:05:12' }
      ]
    },
    instruction: 'In the order log above, which transaction appears as an accidental duplicate that must be cleaned?',
    options: [
      {
        id: 'opt-a',
        text: 'Order ID 101 (Priya S. - Earbuds for ₹1,499 at 14:02:11)',
        isCorrect: true,
        explanation: 'Correct! Order 101 appears twice with identical timestamp, customer name, and item. Keeping both would count ₹1,499 in fake revenue.',
        skillPoints: { 'Data Cleaning': 100, 'Data Quality': 95 }
      },
      {
        id: 'opt-b',
        text: 'Order ID 102 (Aman K.)',
        isCorrect: false,
        explanation: 'Order 102 appears only once with unique details.',
        skillPoints: { 'Data Cleaning': 15 }
      },
      {
        id: 'opt-c',
        text: 'Order ID 103 (Neha R.)',
        isCorrect: false,
        explanation: 'Order 103 appears only once.',
        skillPoints: { 'Data Cleaning': 15 }
      },
      {
        id: 'opt-d',
        text: 'There are no duplicates; every customer must buy twice',
        isCorrect: false,
        explanation: 'Order 101 clearly has two identical rows in the table.',
        skillPoints: { 'Data Cleaning': 10 }
      }
    ],
    hint: 'Look for two rows with the exact same Order ID, item, and timestamp.',
    explanation: 'Data cleaning is 60–80% of an analyst’s daily job. Deduplication ensures financial and inventory counts reflect reality.',
    skillsAssessed: ['Data Cleaning', 'Data Quality']
  },
  {
    id: 'da-l1-q6',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 6,
    title: 'Match E-Commerce Metrics to Definitions',
    type: 'matching',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'E-commerce analytics relies on standard Key Performance Indicators (KPIs) to measure store health.',
      keyTerms: [
        { term: 'KPI (Key Performance Indicator)', definition: 'A measurable value demonstrating how effectively a company is achieving objectives.' }
      ],
      realWorldExample: 'CareerPath executive leaders review conversion rate, bounce rate, and cart abandonment rate every Monday.',
      whatYouWillDo: 'Match each metric name to what it actually measures in the store.',
      microExample: 'Conversion Rate = % of visitors who buy.'
    },
    instruction: 'Match each e-commerce metric with its correct business definition:',
    matchingPairs: [
      { id: 'm1', left: 'Conversion Rate', right: 'Percentage of website visitors who complete a purchase' },
      { id: 'm2', left: 'Cart Abandonment Rate', right: 'Percentage of shoppers who add items to cart but leave without paying' },
      { id: 'm3', left: 'Return Rate', right: 'Percentage of shipped orders that customers send back for refunds' }
    ],
    hint: 'Think: buying vs leaving cart behind vs sending product back.',
    explanation: 'These three metrics form the foundation of e-commerce funnel analysis.',
    skillsAssessed: ['E-Commerce Metrics', 'KPI Mastery']
  },
  {
    id: 'da-l1-q7',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 7,
    title: 'True or False: Correlation vs Causation',
    type: 'true-false',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Just because two numbers go up at the same time does not mean one caused the other.',
      keyTerms: [
        { term: 'Correlation', definition: 'Two trends moving together in pattern.' },
        { term: 'Causation', definition: 'One event directly producing the other.' }
      ],
      realWorldExample: 'Ice cream sales and drowning accidents both peak in July, but ice cream does not cause drowning (hot weather causes both!).',
      whatYouWillDo: 'Evaluate whether correlation automatically proves causation.',
      microExample: 'Sales rose when it rained -> does not prove rain made people buy laptops.'
    },
    instruction: 'Statement: "If CareerPath notices that headphone sales and rainy days both increased in August, we can immediately conclude that rain caused people to buy headphones."',
    options: [
      {
        id: 'opt-true',
        text: 'True',
        isCorrect: false,
        explanation: 'Dangerous! Correlation does NOT imply causation. A back-to-school promotional discount or festive sale could be the real cause.',
        skillPoints: { 'Critical Thinking': 10 }
      },
      {
        id: 'opt-false',
        text: 'False',
        isCorrect: true,
        explanation: 'Spot on! Two variables moving together may be pure coincidence or driven by a third hidden factor. Analysts must look for proof before claiming cause.',
        skillPoints: { 'Critical Thinking': 100, 'Statistical Reasoning': 95 }
      }
    ],
    hint: 'Could another factor (like a marketing sale) have caused the headphone purchases?',
    explanation: 'Distinguishing correlation from causation protects businesses from wasting money on false assumptions.',
    skillsAssessed: ['Critical Thinking', 'Statistical Reasoning']
  },
  {
    id: 'da-l1-q8',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 8,
    title: 'Ordering: The Data Analysis Process',
    type: 'ordering',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Professional analysts follow a structured lifecycle to turn messy raw numbers into clear recommendations.',
      keyTerms: [
        { term: 'Data Pipeline', definition: 'The end-to-end journey from gathering data to presenting insights.' }
      ],
      realWorldExample: 'The Chief Executive Officer asks: "Why did laptop returns double in North India?"',
      whatYouWillDo: 'Arrange the analysis phases in the proper chronological order.',
      microExample: 'Question -> Collect -> Clean -> Analyze -> Present.'
    },
    instruction: 'Arrange these five steps of a data investigation in the proper chronological order:',
    orderingItems: [
      { id: 's1', text: 'Clarify the business question (e.g., Why are laptop returns high?)', correctOrder: 1 },
      { id: 's2', text: 'Collect and extract raw sales and logistics data from the database', correctOrder: 2 },
      { id: 's3', text: 'Clean data (remove duplicates, fix missing dates, handle errors)', correctOrder: 3 },
      { id: 's4', text: 'Analyze patterns and calculate summary statistics', correctOrder: 4 },
      { id: 's5', text: 'Present findings with clear charts and actionable recommendations to managers', correctOrder: 5 }
    ],
    hint: 'You must always understand the question before gathering data, and clean data before analyzing it.',
    explanation: 'Skipping data cleaning leads to false insights; jumping to presentation without analysis produces guesswork.',
    skillsAssessed: ['Data Methodology', 'Project Lifecycle']
  },
  {
    id: 'da-l1-q9',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 9,
    title: 'Workplace Decision: Explaining Numbers to Non-Tech Leaders',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'Data is useless if stakeholders cannot understand it. Analysts must communicate clearly without confusing jargon.',
      keyTerms: [
        { term: 'Data Storytelling', definition: 'Translating complex statistical findings into simple, relatable business actions.' }
      ],
      realWorldExample: 'You discovered that delivery delays in Delhi caused customer cancellations to jump 35%. You have a 10-minute slot with the VP of Operations.',
      whatYouWillDo: 'Select the best presentation approach for a busy business leader.',
      microExample: 'Show 1 clear chart + 3 bullet points with recommended action.'
    },
    instruction: 'How should you present your North Zone logistics findings to the Vice President of Operations?',
    options: [
      {
        id: 'opt-a',
        text: 'Lead with the headline: "Delhi logistics delays caused 36% of cancellations." Show a clean 1-page chart comparing delivery times and propose changing the courier partner.',
        isCorrect: true,
        explanation: 'Excellent! Executive communication should be concise, insight-driven, and focused on solutions rather than technical minutiae.',
        skillPoints: { 'Data Storytelling': 100, 'Business Communication': 95 }
      },
      {
        id: 'opt-b',
        text: 'Print out 4,000 pages of raw SQL code and drop it on their desk without saying anything',
        isCorrect: false,
        explanation: 'Executives need insights, not raw code dump printouts.',
        skillPoints: { 'Business Communication': 10 }
      },
      {
        id: 'opt-c',
        text: 'Hide the bad numbers so nobody gets upset',
        isCorrect: false,
        explanation: 'Hiding critical business problems leads to larger financial crises down the road.',
        skillPoints: { 'Business Communication': 5 }
      },
      {
        id: 'opt-d',
        text: 'Talk for 45 minutes about mathematical calculus formulas without mentioning sales',
        isCorrect: false,
        explanation: 'Over-complicating discussions without connecting to business outcomes wastes time.',
        skillPoints: { 'Business Communication': 10 }
      }
    ],
    hint: 'Executives value direct answers: What happened, why did it happen, and how do we fix it?',
    explanation: 'Data storytelling bridges technical data engineering with real-world business strategy.',
    skillsAssessed: ['Data Storytelling', 'Business Communication']
  },
  {
    id: 'da-l1-q10',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 10,
    title: 'Spreadsheet Formula: Summing Total Revenue',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Spreadsheets (Google Sheets / Excel) are a staple tool for analysts. Formulas automate math across thousands of cells.',
      keyTerms: [
        { term: '=SUM()', definition: 'The standard spreadsheet formula used to add all numbers in a range of cells.' },
        { term: 'Cell Range (e.g., B2:B10)', definition: 'A group of contiguous cells selected in a column or row.' }
      ],
      realWorldExample: 'Column B contains sales figures for 10 smartwatch models. You need the grand total.',
      whatYouWillDo: 'Identify the correct formula syntax to calculate the sum.',
      microExample: '=SUM(B2:B10)'
    },
    instruction: 'Which formula correctly adds all numbers from cell B2 down to cell B10 in Excel or Google Sheets?',
    options: [
      {
        id: 'opt-a',
        text: '=SUM(B2:B10)',
        isCorrect: true,
        explanation: 'Spot on! In spreadsheets, =SUM(B2:B10) calculates the total sum of all values in that cell range.',
        skillPoints: { 'Spreadsheets': 100, 'Formulas': 100 }
      },
      {
        id: 'opt-b',
        text: '=ADDALL(B2 TO B10)',
        isCorrect: false,
        explanation: '=ADDALL is not a recognized spreadsheet function.',
        skillPoints: { 'Spreadsheets': 15 }
      },
      {
        id: 'opt-c',
        text: 'B2 + B10 only',
        isCorrect: false,
        explanation: 'This only adds the two individual cells (B2 and B10), ignoring B3 through B9.',
        skillPoints: { 'Spreadsheets': 20 }
      },
      {
        id: 'opt-d',
        text: '=CALCULATE(everything)',
        isCorrect: false,
        explanation: 'Spreadsheets require exact function names and valid cell coordinates.',
        skillPoints: { 'Spreadsheets': 10 }
      }
    ],
    hint: 'Look for standard formula starting with =SUM and using a colon (:) between start and end cells.',
    explanation: 'Basic spreadsheet proficiency with =SUM, =AVERAGE, and =COUNT is essential for every aspiring data analyst.',
    skillsAssessed: ['Spreadsheets', 'Formulas']
  },

  // --------------------------------------------------------------------------
  // LEVEL 2: MEDIUM (INTERMEDIATE) - 10 QUESTIONS
  // Focus: SQL queries (SELECT, WHERE, GROUP BY), return rate root causes, cart abandonment
  // --------------------------------------------------------------------------
  {
    id: 'da-l2-q1',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 1,
    title: 'Writing Your First SQL Query',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'SQL (Structured Query Language) is the universal language used to pull records from relational databases.',
      keyTerms: [
        { term: 'SELECT', definition: 'Specifies which columns you want to view.' },
        { term: 'FROM', definition: 'Specifies the database table to pull from.' },
        { term: 'WHERE', definition: 'Filters rows to match specific conditions.' }
      ],
      realWorldExample: 'CareerPath has 50,000 products. You only want to see products where category is "smartphones".',
      whatYouWillDo: 'Identify the correct SQL query syntax to retrieve smartphone products.',
      microExample: 'SELECT * FROM products WHERE category = "smartphones";'
    },
    instruction: 'Which SQL statement correctly fetches all product records from the "products" table where the category is "smartphones"?',
    options: [
      {
        id: 'opt-a',
        text: 'SELECT * FROM products WHERE category = \'smartphones\';',
        isCorrect: true,
        explanation: 'Correct! "SELECT *" retrieves all columns, "FROM products" targets the table, and "WHERE category = \'smartphones\'" filters the records.',
        skillPoints: { 'SQL Querying': 100, 'Database Basics': 95 }
      },
      {
        id: 'opt-b',
        text: 'GET ALL WHERE category = smartphones IN products;',
        isCorrect: false,
        explanation: 'Incorrect syntax. SQL uses SELECT ... FROM ... WHERE.',
        skillPoints: { 'SQL Querying': 15 }
      },
      {
        id: 'opt-c',
        text: 'FILTER products FOR smartphones;',
        isCorrect: false,
        explanation: 'FILTER is not a valid top-level SQL query command.',
        skillPoints: { 'SQL Querying': 10 }
      },
      {
        id: 'opt-d',
        text: 'FIND products.smartphones;',
        isCorrect: false,
        explanation: 'This is not valid SQL syntax.',
        skillPoints: { 'SQL Querying': 10 }
      }
    ],
    hint: 'Remember the core SQL clause order: SELECT (what), FROM (table), WHERE (filter).',
    explanation: 'SQL SELECT queries form the backbone of business intelligence and data reporting in virtually every technology company.',
    skillsAssessed: ['SQL Querying', 'Database Basics']
  },
  {
    id: 'da-l2-q2',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 2,
    title: 'SQL: Aggregating Sales by Product Category',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'To see total sales for each category (Audio, Laptops, Phones), SQL uses the GROUP BY clause paired with aggregation functions like SUM().',
      keyTerms: [
        { term: 'GROUP BY', definition: 'Collapses rows that have the same value in a column into summary rows.' },
        { term: 'SUM()', definition: 'Adds numeric values in a group.' }
      ],
      realWorldExample: 'CareerPath leadership wants to know total revenue generated by each product department.',
      whatYouWillDo: 'Identify the SQL query that groups orders by category and sums total revenue.',
      microExample: 'SELECT category, SUM(amount) FROM orders GROUP BY category;'
    },
    instruction: 'Which SQL query calculates total revenue for each product category from the "orders" table?',
    options: [
      {
        id: 'opt-a',
        text: 'SELECT category, SUM(order_amount) AS total_revenue FROM orders GROUP BY category;',
        isCorrect: true,
        explanation: 'Spot on! GROUP BY category aggregates rows by each distinct department, and SUM(order_amount) totals their revenue.',
        skillPoints: { 'SQL Aggregation': 100, 'GROUP BY': 95 }
      },
      {
        id: 'opt-b',
        text: 'SELECT category, order_amount FROM orders SORT BY everything;',
        isCorrect: false,
        explanation: 'This does not calculate totals or group categories; it just lists raw unaggregated rows.',
        skillPoints: { 'SQL Aggregation': 20 }
      },
      {
        id: 'opt-c',
        text: 'SUM(orders) FOR EACH category;',
        isCorrect: false,
        explanation: 'Invalid SQL syntax.',
        skillPoints: { 'SQL Aggregation': 10 }
      },
      {
        id: 'opt-d',
        text: 'SELECT * FROM orders WHERE total = calculated;',
        isCorrect: false,
        explanation: 'Calculated totals must be generated using aggregate functions like SUM(), not raw WHERE comparisons.',
        skillPoints: { 'SQL Aggregation': 15 }
      }
    ],
    hint: 'Look for the query using both SUM() and GROUP BY category.',
    explanation: 'GROUP BY with SUM, COUNT, or AVG is the most frequently written query pattern in data analytics.',
    skillsAssessed: ['SQL Aggregation', 'GROUP BY']
  },
  {
    id: 'da-l2-q3',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 3,
    title: 'Calculating Cart Abandonment Rate',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Cart Abandonment Rate measures how many shoppers intended to buy by adding items to their cart, but gave up before completing payment.',
      keyTerms: [
        { term: 'Abandonment Rate Formula', definition: '((Carts Created - Completed Orders) ÷ Carts Created) × 100%' }
      ],
      realWorldExample: 'During the Festive Flash Sale, 10,000 carts were created, but only 3,000 resulted in paid orders.',
      whatYouWillDo: 'Calculate the cart abandonment percentage.',
      microExample: '(10,000 - 3,000) / 10,000 = 7,000 / 10,000 = 70%.'
    },
    instruction: 'CareerPath recorded 10,000 carts created on Saturday, of which 3,000 completed checkout. What was the Cart Abandonment Rate?',
    options: [
      {
        id: 'opt-a',
        text: '70% (7,000 abandoned carts ÷ 10,000 created carts)',
        isCorrect: true,
        explanation: 'Correct! 10,000 - 3,000 = 7,000 carts abandoned. 7,000 / 10,000 = 70%. High abandonment indicates friction in checkout.',
        skillPoints: { 'Funnel Analytics': 100, 'E-Commerce KPIs': 95 }
      },
      {
        id: 'opt-b',
        text: '30%',
        isCorrect: false,
        explanation: '30% is the Checkout Completion (Conversion) Rate, not the Abandonment Rate.',
        skillPoints: { 'Funnel Analytics': 30 }
      },
      {
        id: 'opt-c',
        text: '3.3%',
        isCorrect: false,
        explanation: 'Incorrect calculation.',
        skillPoints: { 'Funnel Analytics': 10 }
      },
      {
        id: 'opt-d',
        text: '100%',
        isCorrect: false,
        explanation: 'Not 100%, since 3,000 customers successfully completed checkout.',
        skillPoints: { 'Funnel Analytics': 10 }
      }
    ],
    hint: 'Subtract completed checkouts from total carts, then divide by total carts and multiply by 100.',
    explanation: 'Average e-commerce cart abandonment is 65-75%. Discovering why users abandon (shipping surprises, long forms) is a core analyst task.',
    skillsAssessed: ['Funnel Analytics', 'E-Commerce KPIs']
  },
  {
    id: 'da-l2-q4',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 4,
    title: 'Root Cause Investigation: North Zone Returns Spike',
    type: 'single-choice',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'When product return rates surge, analysts combine warehouse logs, shipping timestamps, and customer review tags to pinpoint the root cause.',
      keyTerms: [
        { term: 'Root Cause', definition: 'The core underlying reason why a defect or business failure occurred.' }
      ],
      realWorldExample: 'Delhi NCR returns hit 12.4% (vs 2.8% in Bengaluru). Warehouse logs show 480 crushed packages and an average 15.2-day shipping delay.',
      whatYouWillDo: 'Identify the most probable root cause behind the returns spike.',
      microExample: 'High damage + long delays -> Courier logistics failure.'
    },
    instruction: 'Warehouse telemetry shows the Delhi NCR hub had 480 damaged boxes and 15-day average delivery delays, while other hubs averaged 3 days. What is the root cause of the North Zone revenue drop?',
    options: [
      {
        id: 'opt-a',
        text: 'Severe warehouse logistics backlog and courier package damage in Delhi NCR causing frustrated customer cancellations and returns',
        isCorrect: true,
        explanation: 'Spot on! The data clearly connects the 15-day transit delay and 480 damaged parcels to the customer return spike.',
        skillPoints: { 'Root Cause Analysis': 100, 'Operations Analytics': 95 }
      },
      {
        id: 'opt-b',
        text: 'North India customers simply stopped using electronics in 2026',
        isCorrect: false,
        explanation: 'Customer demand did not vanish; operational delivery failure created the crisis.',
        skillPoints: { 'Root Cause Analysis': 10 }
      },
      {
        id: 'opt-c',
        text: 'The CareerPath website font was too small in Delhi only',
        isCorrect: false,
        explanation: 'Website code is identical nationwide; font size has nothing to do with warehouse transit delays.',
        skillPoints: { 'Root Cause Analysis': 10 }
      },
      {
        id: 'opt-d',
        text: 'Competitors hacked the Delhi warehouse lighting system',
        isCorrect: false,
        explanation: 'Unsubstantiated speculation unsupported by the warehouse telemetry data.',
        skillPoints: { 'Root Cause Analysis': 10 }
      }
    ],
    hint: 'Correlate the 15-day delay and damaged boxes with the spike in customer returns.',
    explanation: 'Cross-referencing logistics operational data with financial returns isolates the exact operational choke point.',
    skillsAssessed: ['Root Cause Analysis', 'Operations Analytics']
  },
  {
    id: 'da-l2-q5',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 5,
    title: 'Multiple Select: Data Cleaning Checklist',
    type: 'multi-select',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Before training models or calculating business metrics, analysts must clean raw datasets of common anomalies.',
      keyTerms: [
        { term: 'Outlier', definition: 'An extreme data point that is abnormally distant from other values (e.g., product price = -₹999).' },
        { term: 'Missing Values (NULL/NaN)', definition: 'Fields left blank in user submissions or system logs.' }
      ],
      realWorldExample: 'A customer enters their age as 999 or order quantity as -5.',
      whatYouWillDo: 'Select TWO essential data cleaning steps for an e-commerce order table.',
      microExample: 'Remove negative prices + impute or drop missing addresses.'
    },
    instruction: 'Which TWO actions are standard, essential data cleaning steps for the CareerPath customer orders dataset? (Select 2)',
    options: [
      {
        id: 'opt-a',
        text: 'Remove or correct negative order amounts and impossible quantity outliers (e.g. price = -₹500)',
        isCorrect: true,
        explanation: 'Correct! Negative prices corrupt revenue sums and indicate system glitches.',
        skillPoints: { 'Data Hygiene': 50, 'Outlier Detection': 50 }
      },
      {
        id: 'opt-b',
        text: 'Standardize date formats (e.g., converting mixed DD/MM/YYYY and YYYY-MM-DD into ISO 8601)',
        isCorrect: true,
        explanation: 'Correct! Uniform date formatting is required to accurately group orders by week, month, and quarter.',
        skillPoints: { 'Data Hygiene': 50, 'Data Normalization': 50 }
      },
      {
        id: 'opt-c',
        text: 'Multiply all revenues by 10 to make company shareholders happy',
        isCorrect: false,
        explanation: 'Falsifying financial data is fraudulent and illegal.',
        skillPoints: { 'Data Hygiene': 0 }
      },
      {
        id: 'opt-d',
        text: 'Delete all rows where customers left 1-star ratings so the store looks flawless',
        isCorrect: false,
        explanation: 'Deleting negative feedback blinds the company to actual product defects.',
        skillPoints: { 'Data Hygiene': 0 }
      }
    ],
    hint: 'Look for cleaning invalid negative values and standardizing mismatched date formats.',
    explanation: 'Data cleaning ensures integrity: handling outliers, nulls, and formatting inconsistencies makes reporting trustworthy.',
    skillsAssessed: ['Data Hygiene', 'Data Normalization']
  },
  {
    id: 'da-l2-q6',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 6,
    title: 'SQL: Finding Top 5 Most Returned Products',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'To rank items, SQL uses ORDER BY combined with LIMIT. Ordering descending (DESC) puts the largest numbers at the top.',
      keyTerms: [
        { term: 'ORDER BY ... DESC', definition: 'Sorts rows from highest to lowest.' },
        { term: 'LIMIT N', definition: 'Restricts the returned results to only the top N rows.' }
      ],
      realWorldExample: 'CareerPath wants to know the 5 products costing the company the most in return refunds.',
      whatYouWillDo: 'Identify the SQL query that orders by return count and limits to 5.',
      microExample: 'ORDER BY return_count DESC LIMIT 5;'
    },
    instruction: 'Which SQL clause combination retrieves the top 5 products with the highest return counts?',
    options: [
      {
        id: 'opt-a',
        text: 'ORDER BY return_count DESC LIMIT 5;',
        isCorrect: true,
        explanation: 'Spot on! ORDER BY return_count DESC sorts the highest returns first, and LIMIT 5 returns exactly the top five.',
        skillPoints: { 'SQL Ranking': 100, 'Query Optimization': 90 }
      },
      {
        id: 'opt-b',
        text: 'SORT HIGHEST 5 return_count;',
        isCorrect: false,
        explanation: 'Invalid SQL syntax.',
        skillPoints: { 'SQL Ranking': 15 }
      },
      {
        id: 'opt-c',
        text: 'ORDER BY return_count ASC LIMIT 5;',
        isCorrect: false,
        explanation: 'ASC sorts from lowest to highest, which would return the 5 least returned products.',
        skillPoints: { 'SQL Ranking': 35 }
      },
      {
        id: 'opt-d',
        text: 'LIMIT 5 WITHOUT ORDER;',
        isCorrect: false,
        explanation: 'Limiting without an ORDER BY clause returns 5 arbitrary, unranked rows.',
        skillPoints: { 'SQL Ranking': 10 }
      }
    ],
    hint: 'DESC means descending (highest first). ASC means ascending (lowest first).',
    explanation: 'ORDER BY field DESC LIMIT N is the standard SQL construct for top-N ranking queries.',
    skillsAssessed: ['SQL Ranking', 'Query Optimization']
  },
  {
    id: 'da-l2-q7',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 7,
    title: 'Matching: SQL Joins to Data Needs',
    type: 'matching',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Relational databases split data across multiple tables (e.g., customers in one table, orders in another). JOINS connect them together.',
      keyTerms: [
        { term: 'INNER JOIN', definition: 'Returns only rows that have matching records in both tables.' },
        { term: 'LEFT JOIN', definition: 'Returns all rows from the left table, plus matching rows from the right table (with NULLs if no match).' }
      ],
      realWorldExample: 'You want to find all customers, including those who have never placed an order yet.',
      whatYouWillDo: 'Match each JOIN type to its proper analytical use case.',
      microExample: 'Customers + Orders (even if 0 orders) -> LEFT JOIN.'
    },
    instruction: 'Match each SQL JOIN type with its corresponding use case in CareerPath:',
    matchingPairs: [
      { id: 'j1', left: 'INNER JOIN', right: 'Fetch only orders that have a verified matching customer account' },
      { id: 'j2', left: 'LEFT JOIN', right: 'List all registered customers, including those who have placed 0 orders' },
      { id: 'j3', left: 'FULL OUTER JOIN', right: 'List all products and all promotions, even when unmatched on either side' }
    ],
    hint: 'INNER keeps matches only; LEFT keeps everything from the primary table even without matches.',
    explanation: 'Understanding JOIN behavior prevents accidental data loss (e.g. dropping inactive users from churn analysis).',
    skillsAssessed: ['SQL Joins', 'Relational Modeling']
  },
  {
    id: 'da-l2-q8',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 8,
    title: 'Workplace Decision: Answering Inconsistent Metric Reports',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'Different teams often define terms differently. For example, Marketing might count gross sales, while Finance deducts returns and discounts.',
      keyTerms: [
        { term: 'Single Source of Truth', definition: 'A centralized, agreed-upon data definition dictionary across the company.' },
        { term: 'Gross vs Net Revenue', definition: 'Gross = total billed; Net = gross minus refunds, coupons, and returns.' }
      ],
      realWorldExample: 'Marketing claims Q3 revenue was ₹7 Crore, but Finance reports ₹5.8 Crore. The CEO asks you why the numbers don\'t match.',
      whatYouWillDo: 'Choose the professional way to resolve metric discrepancies.',
      microExample: 'Document definitions: Marketing used Gross; Finance used Net. Reconcile both in a unified data dictionary.'
    },
    instruction: 'Marketing reports ₹7 Cr revenue for Q3, but Finance reports ₹5.8 Cr. How do you professionally investigate and resolve this?',
    options: [
      {
        id: 'opt-a',
        text: 'Compare query definitions: check whether Marketing counted Gross Orders before cancellations while Finance deducted refunds and returns. Publish a unified data dictionary.',
        isCorrect: true,
        explanation: 'Spot on! Inconsistent metrics almost always stem from mismatched business definitions (Gross vs Net). Clarifying definitions establishes a single source of truth.',
        skillPoints: { 'Data Governance': 100, 'Cross-Team Collaboration': 95 }
      },
      {
        id: 'opt-b',
        text: 'Pick whichever number is larger so the company looks richer',
        isCorrect: false,
        explanation: 'Choosing numbers based on wishful thinking ruins accounting compliance and financial planning.',
        skillPoints: { 'Data Governance': 10 }
      },
      {
        id: 'opt-c',
        text: 'Accuse the marketing department of criminal fraud in a company-wide email',
        isCorrect: false,
        explanation: 'Unprofessional. Metric discrepancies are normal misunderstandings resolved through definition alignment.',
        skillPoints: { 'Data Governance': 5 }
      },
      {
        id: 'opt-d',
        text: 'Split the difference and report the average of the two numbers without checking',
        isCorrect: false,
        explanation: 'Averaging two conflicting definitions produces an arbitrary number that means nothing.',
        skillPoints: { 'Data Governance': 10 }
      }
    ],
    hint: 'Gross vs Net: Did one department include canceled orders and returns while the other deducted them?',
    explanation: 'Data governance and maintaining a clear metrics dictionary prevents costly executive misalignments.',
    skillsAssessed: ['Data Governance', 'Cross-Team Collaboration']
  },
  {
    id: 'da-l2-q9',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 9,
    title: 'Numerical: Customer Acquisition Cost (CAC) vs Lifetime Value (LTV)',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'A business is only healthy if the revenue an average customer generates over time (LTV) is significantly higher than what it costs to acquire them (CAC).',
      keyTerms: [
        { term: 'CAC (Customer Acquisition Cost)', definition: 'Total marketing spend divided by new customers acquired.' },
        { term: 'LTV : CAC Ratio', definition: 'The ratio comparing customer lifetime value to acquisition cost. Healthy e-commerce target is >= 3:1.' }
      ],
      realWorldExample: 'CareerPath spends ₹10,00,000 on Instagram ads and acquires 1,000 new customers. Each customer generates ₹3,000 in gross profit over their lifetime.',
      whatYouWillDo: 'Calculate the CAC and the LTV:CAC ratio.',
      microExample: 'CAC = ₹10L / 1,000 = ₹1,000. LTV = ₹3,000. Ratio = 3:1.'
    },
    instruction: 'CareerPath spent ₹10,00,000 on ads to acquire 1,000 new customers. If each customer has an average lifetime value (LTV) of ₹3,000, what is the CAC and the LTV:CAC ratio?',
    options: [
      {
        id: 'opt-a',
        text: 'CAC = ₹1,000 and LTV:CAC ratio = 3:1 (Healthy business)',
        isCorrect: true,
        explanation: 'Correct! ₹10,00,000 / 1,000 customers = ₹1,000 CAC. With LTV of ₹3,000, 3,000 / 1,000 = 3:1 ratio, which is the benchmark for healthy growth.',
        skillPoints: { 'Unit Economics': 100, 'Financial Modeling': 95 }
      },
      {
        id: 'opt-b',
        text: 'CAC = ₹10,000 and ratio = 1:3 (Losing money)',
        isCorrect: false,
        explanation: 'Dividing 10,00,000 by 1,000 gives 1,000, not 10,000.',
        skillPoints: { 'Unit Economics': 20 }
      },
      {
        id: 'opt-c',
        text: 'CAC = ₹100 and ratio = 30:1',
        isCorrect: false,
        explanation: 'Math error. 10 Lakhs divided by 1,000 equals 1,000.',
        skillPoints: { 'Unit Economics': 20 }
      },
      {
        id: 'opt-d',
        text: 'CAC is zero because ads are free on the internet',
        isCorrect: false,
        explanation: 'Paid advertising budgets are a real financial expenditure.',
        skillPoints: { 'Unit Economics': 10 }
      }
    ],
    hint: 'Divide total ad spend (10 Lakhs = 1,000,000) by customers (1,000) to find CAC, then compare with LTV of 3,000.',
    explanation: 'A 3:1 LTV to CAC ratio means for every ₹1 spent on acquisition, the company earns ₹3 in return.',
    skillsAssessed: ['Unit Economics', 'Financial Modeling']
  },
  {
    id: 'da-l2-q10',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 10,
    title: 'Interactive Data: Filter and Sort High-Value Customers',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Analysts frequently segment customer databases into tiers (VIP, Regular, Occasional) to enable targeted promotional campaigns.',
      keyTerms: [
        { term: 'Customer Segmentation', definition: 'Dividing customers into groups based on purchase frequency, total spend, or recency.' },
        { term: 'RFM Analysis', definition: 'Recency, Frequency, Monetary value segmentation.' }
      ],
      realWorldExample: 'CareerPath wants to invite customers who spent over ₹25,000 this year to an exclusive VIP Diwali pre-sale.',
      whatYouWillDo: 'Identify the SQL condition to filter for VIP tier spenders.',
      microExample: 'WHERE total_annual_spend >= 25000'
    },
    instruction: 'Which SQL filter correctly identifies customers for the VIP preview whose annual spend is at least ₹25,000 and who placed at least 3 orders?',
    options: [
      {
        id: 'opt-a',
        text: 'WHERE total_spend >= 25000 AND order_count >= 3;',
        isCorrect: true,
        explanation: 'Spot on! The AND operator requires both criteria to be satisfied: spend must be >= 25,000 and order count must be >= 3.',
        skillPoints: { 'Customer Segmentation': 100, 'SQL Filtering': 95 }
      },
      {
        id: 'opt-b',
        text: 'WHERE total_spend < 25000 OR order_count = 0;',
        isCorrect: false,
        explanation: 'This selects low-spending or inactive users, the exact opposite of VIPs.',
        skillPoints: { 'Customer Segmentation': 15 }
      },
      {
        id: 'opt-c',
        text: 'WHERE customer_tier = "anyone";',
        isCorrect: false,
        explanation: 'This does not filter based on the required spend and order count thresholds.',
        skillPoints: { 'Customer Segmentation': 10 }
      },
      {
        id: 'opt-d',
        text: 'FILTER BY money AND orders;',
        isCorrect: false,
        explanation: 'Invalid SQL query syntax.',
        skillPoints: { 'Customer Segmentation': 10 }
      }
    ],
    hint: 'Use the >= (greater than or equal to) operator with the AND conjunction.',
    explanation: 'Combining spend and frequency filters enables precise RFM segmentation for high-ROI marketing campaigns.',
    skillsAssessed: ['Customer Segmentation', 'SQL Filtering']
  },

  // --------------------------------------------------------------------------
  // LEVEL 3: HARD (ADVANCED) - 10 QUESTIONS
  // Focus: A/B testing statistical significance, cohort retention, revenue forecasting
  // --------------------------------------------------------------------------
  {
    id: 'da-l3-q1',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 1,
    title: 'A/B Test Statistical Significance (P-Value)',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'When testing a new checkout design (Variant B) against the current design (Variant A), analysts must verify whether differences are statistically real or just random luck.',
      keyTerms: [
        { term: 'P-Value', definition: 'The probability that the observed results occurred by random chance. Standard threshold is p < 0.05 (5%).' },
        { term: 'Statistically Significant', definition: 'High confidence (typically 95%+) that the difference between A and B is real.' }
      ],
      realWorldExample: 'CareerPath tests a green "1-Click Checkout" button. Variant B converted at 4.2% vs Variant A at 3.5%, with a p-value of 0.012.',
      whatYouWillDo: 'Interpret the p-value and recommend whether to ship the new design.',
      microExample: 'p = 0.012 (< 0.05) -> Significant -> Roll out Variant B!'
    },
    instruction: 'In an A/B test of the CareerPath checkout page, Variant B increased conversion by +0.7% with a p-value of 0.012 (alpha threshold = 0.05). What is the correct statistical conclusion?',
    options: [
      {
        id: 'opt-a',
        text: 'The result is statistically significant (p = 0.012 < 0.05); there is less than a 1.2% probability this gain happened by pure chance. Recommend rolling out Variant B.',
        isCorrect: true,
        explanation: 'Spot on! Because p < 0.05, we reject the null hypothesis and conclude Variant B genuinely improves conversion.',
        skillPoints: { 'A/B Testing': 100, 'Statistical Inference': 95 }
      },
      {
        id: 'opt-b',
        text: 'The result is inconclusive because p-values must always equal exactly 0.00000000',
        isCorrect: false,
        explanation: 'P-values rarely reach absolute zero in real-world human behavior tests; p < 0.05 is the universal standard for significance.',
        skillPoints: { 'A/B Testing': 20 }
      },
      {
        id: 'opt-c',
        text: 'Variant B failed and should be deleted immediately',
        isCorrect: false,
        explanation: 'Variant B won with statistically significant positive improvement.',
        skillPoints: { 'A/B Testing': 10 }
      },
      {
        id: 'opt-d',
        text: 'P-values only apply to medical biology, not e-commerce',
        isCorrect: false,
        explanation: 'A/B testing statistics are the cornerstone of decision-making at top tech companies like Amazon, Netflix, and Google.',
        skillPoints: { 'A/B Testing': 10 }
      }
    ],
    hint: 'Compare the calculated p-value (0.012) with the standard threshold (0.05). If p < 0.05, the result is statistically significant.',
    explanation: 'Rigorous A/B testing with hypothesis validation prevents businesses from mistakenly rolling out ineffective or damaging changes.',
    skillsAssessed: ['A/B Testing', 'Statistical Inference']
  },
  {
    id: 'da-l3-q2',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 2,
    title: 'Cohort Retention Analysis',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Cohort analysis groups users by the month they signed up, tracking what percentage continue buying in subsequent months.',
      keyTerms: [
        { term: 'Cohort', definition: 'A group of users who joined or purchased in the exact same timeframe (e.g., January 2026 cohort).' },
        { term: 'Retention Rate', definition: 'The percentage of users who return to make another purchase in Month 1, Month 2, Month 3.' }
      ],
      realWorldExample: 'CareerPath wants to know if customers acquired during the Diwali discount surge return in subsequent months.',
      whatYouWillDo: 'Identify how to interpret a 30-day cohort retention curve.',
      microExample: '1,000 users join in Jan -> 400 buy in Feb -> Month 1 retention = 40%.'
    },
    instruction: 'If the January cohort has 10,000 customers, and 3,500 of them make another purchase in February (Month 1), what is the Month-1 retention rate?',
    options: [
      {
        id: 'opt-a',
        text: '35% (3,500 returning customers ÷ 10,000 initial cohort size)',
        isCorrect: true,
        explanation: 'Correct! 3,500 / 10,000 = 35% Month-1 retention. Cohort analysis reveals whether customer lifetime value remains sticky.',
        skillPoints: { 'Cohort Analysis': 100, 'Retention Metrics': 95 }
      },
      {
        id: 'opt-b',
        text: '3.5%',
        isCorrect: false,
        explanation: 'Math error. 3,500 out of 10,000 is 35%.',
        skillPoints: { 'Cohort Analysis': 20 }
      },
      {
        id: 'opt-c',
        text: '65%',
        isCorrect: false,
        explanation: '65% is the churn rate (customers who did NOT return), not the retention rate.',
        skillPoints: { 'Cohort Analysis': 30 }
      },
      {
        id: 'opt-d',
        text: '100%',
        isCorrect: false,
        explanation: 'Only 3,500 customers returned, not all 10,000.',
        skillPoints: { 'Cohort Analysis': 10 }
      }
    ],
    hint: 'Divide the number of active returning customers in Month 1 by the total starting cohort size.',
    explanation: 'Retention is the ultimate indicator of product-market fit; high retention drives compounding e-commerce profitability.',
    skillsAssessed: ['Cohort Analysis', 'Retention Metrics']
  },
  {
    id: 'da-l3-q3',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 3,
    title: 'SQL Window Functions: 7-Day Moving Average',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Daily sales bounce around dramatically between weekdays and weekends. A 7-day moving average smooths out the noise to reveal true underlying trends.',
      keyTerms: [
        { term: 'Window Function (OVER)', definition: 'Calculates an aggregate across a sliding window of rows without collapsing them.' },
        { term: 'ROWS BETWEEN 6 PRECEDING AND CURRENT ROW', definition: 'Defines a 7-day rolling window of dates.' }
      ],
      realWorldExample: 'CareerPath tracks daily revenue to see if a recent marketing campaign created sustained growth.',
      whatYouWillDo: 'Identify the SQL window function clause that computes a 7-day moving average.',
      microExample: 'AVG(daily_sales) OVER (ORDER BY date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)'
    },
    instruction: 'Which SQL window expression correctly calculates a 7-day rolling average of daily revenue?',
    options: [
      {
        id: 'opt-a',
        text: 'AVG(daily_revenue) OVER (ORDER BY sale_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)',
        isCorrect: true,
        explanation: 'Spot on! The OVER clause with ROWS BETWEEN 6 PRECEDING AND CURRENT ROW spans exactly 7 days and computes the rolling average.',
        skillPoints: { 'SQL Window Functions': 100, 'Advanced SQL': 95 }
      },
      {
        id: 'opt-b',
        text: 'SUM(daily_revenue) / 7 WITHOUT OVER;',
        isCorrect: false,
        explanation: 'Without a window specification, this fails or calculates an un-partitioned single average.',
        skillPoints: { 'SQL Window Functions': 20 }
      },
      {
        id: 'opt-c',
        text: 'ROLLING_AVERAGE(7, days);',
        isCorrect: false,
        explanation: 'ROLLING_AVERAGE is not a standard SQL function.',
        skillPoints: { 'SQL Window Functions': 15 }
      },
      {
        id: 'opt-d',
        text: 'SELECT daily_revenue FROM calendar LIMIT 7;',
        isCorrect: false,
        explanation: 'This merely outputs 7 raw rows without calculating any rolling math.',
        skillPoints: { 'SQL Window Functions': 10 }
      }
    ],
    hint: 'Look for the window function AVG(...) OVER (ORDER BY ... ROWS BETWEEN 6 PRECEDING AND CURRENT ROW).',
    explanation: 'Window functions are an advanced SQL superpower that allow analysts to compute cumulative sums, moving averages, and ranks with high performance.',
    skillsAssessed: ['SQL Window Functions', 'Advanced SQL']
  },
  {
    id: 'da-l3-q4',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 4,
    title: 'Predictive Forecasting: Seasonality & Trend',
    type: 'single-choice',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Time-series forecasting models break historical sales down into baseline trend, cyclical seasonality, and random noise.',
      keyTerms: [
        { term: 'Seasonality', definition: 'Predictable, repeating patterns that occur at the same time each year (e.g., Q4 holiday surge).' },
        { term: 'Baseline Growth', definition: 'The long-term year-over-year organic expansion rate.' }
      ],
      realWorldExample: 'CareerPath needs to order inventory from electronics manufacturers 3 months in advance for the October Diwali surge.',
      whatYouWillDo: 'Identify which factor explains why electronics sales double every October/November.',
      microExample: 'Diwali gifting festival = recurring seasonal spike.'
    },
    instruction: 'CareerPath records show that electronics sales surge by +110% every October for the past 4 years. What time-series component does this represent?',
    options: [
      {
        id: 'opt-a',
        text: 'Annual Seasonality (repeating festive demand cycle)',
        isCorrect: true,
        explanation: 'Correct! Predictable spikes that recur at the exact same calendar period every year represent seasonality. Inventory planning must account for this.',
        skillPoints: { 'Time Series Forecasting': 100, 'Demand Planning': 95 }
      },
      {
        id: 'opt-b',
        text: 'Random unexplainable noise that will never happen again',
        isCorrect: false,
        explanation: 'A pattern repeating consistently for 4 consecutive years is definitively not random noise.',
        skillPoints: { 'Time Series Forecasting': 15 }
      },
      {
        id: 'opt-c',
        text: 'A permanent 110% growth rate that will continue every month indefinitely',
        isCorrect: false,
        explanation: 'Festive surges subside once holidays conclude; treating it as permanent monthly compounding will result in catastrophic over-ordering.',
        skillPoints: { 'Time Series Forecasting': 20 }
      },
      {
        id: 'opt-d',
        text: 'Data corruption in the database calendar table',
        isCorrect: false,
        explanation: 'Festive shopping surges reflect genuine customer purchasing behavior.',
        skillPoints: { 'Time Series Forecasting': 10 }
      }
    ],
    hint: 'What term describes recurring cyclical demand that happens at the same time every year?',
    explanation: 'Decomposing time series into trend, seasonal, and residual components allows analysts to forecast warehouse stock needs accurately.',
    skillsAssessed: ['Time Series Forecasting', 'Demand Planning']
  },
  {
    id: 'da-l3-q5',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 5,
    title: 'Workplace Decision: Presenting Data to the Board of Directors',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'Board meetings are high-stakes. Directors care about strategic macro trends, capital allocation, profit margins, and risk mitigation.',
      keyTerms: [
        { term: 'Executive Dashboard', definition: 'A concise visual report focusing on high-level KPIs like GMV, Net Margin, CAC, and Churn.' }
      ],
      realWorldExample: 'You are presenting Q3 results to the CareerPath Board of Directors. You have 15 minutes.',
      whatYouWillDo: 'Choose the best visual structure for the board presentation.',
      microExample: 'High-level KPI scorecard + regional growth breakdown + strategic recommendations.'
    },
    instruction: 'How should you structure your 15-minute presentation to the CareerPath Board of Directors regarding Q3 performance?',
    options: [
      {
        id: 'opt-a',
        text: 'Open with the top-line KPI scorecard (Revenue, Net Profit, AOV, LTV:CAC), highlight the North Zone logistics bottleneck, present the resolved action plan, and forecast Q4.',
        isCorrect: true,
        explanation: 'Spot on! Board members require executive synthesis: performance vs goals, major strategic risks, corrective actions taken, and future guidance.',
        skillPoints: { 'Executive Presence': 100, 'Strategic Communication': 95 }
      },
      {
        id: 'opt-b',
        text: 'Spend 14 minutes explaining the Python pandas syntax you used to clean null values',
        isCorrect: false,
        explanation: 'Directors care about business results and capital return, not Python library implementation details.',
        skillPoints: { 'Executive Presence': 10 }
      },
      {
        id: 'opt-c',
        text: 'Say nothing and ask the board members to guess the numbers',
        isCorrect: false,
        explanation: 'Completely unprofessional and unacceptable in an executive setting.',
        skillPoints: { 'Executive Presence': 0 }
      },
      {
        id: 'opt-d',
        text: 'Display a spreadsheet with 50,000 unformatted rows on the projector',
        isCorrect: false,
        explanation: 'Unreadable data dumps overwhelm audiences and provide zero strategic insight.',
        skillPoints: { 'Executive Presence': 10 }
      }
    ],
    hint: 'Directors need high-level KPIs, clear problem diagnosis, and strategic future outlook.',
    explanation: 'Executive data presentation focuses on business impact, risk mitigation, and actionable strategic takeaways.',
    skillsAssessed: ['Executive Presence', 'Strategic Communication']
  },
  {
    id: 'da-l3-q6',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 6,
    title: 'Multiple Select: Defending Against Data Bias',
    type: 'multi-select',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Data can mislead if the sample is biased or incomplete. Analysts must recognize and correct for sampling distortions.',
      keyTerms: [
        { term: 'Survivorship Bias', definition: 'Focusing only on customers who stayed while ignoring those who dropped out.' },
        { term: 'Selection Bias', definition: 'Analyzing a group that is not representative of the broader customer base.' }
      ],
      realWorldExample: 'CareerPath surveys app users about their experience. Only super-happy fans complete the optional 20-minute survey.',
      whatYouWillDo: 'Identify TWO cognitive/statistical biases that can distort business decisions.',
      microExample: 'Survivorship bias + voluntary response bias.'
    },
    instruction: 'Which TWO biases can lead to dangerously inaccurate conclusions when analyzing customer feedback on CareerPath? (Select 2)',
    options: [
      {
        id: 'opt-a',
        text: 'Voluntary Response Bias: only extremely satisfied or furious users bother filling out optional surveys, omitting the moderate majority',
        isCorrect: true,
        explanation: 'Correct! Voluntary surveys over-represent extreme polarizing viewpoints, skewing satisfaction metrics.',
        skillPoints: { 'Statistical Literacy': 50, 'Bias Elimination': 50 }
      },
      {
        id: 'opt-b',
        text: 'Survivorship Bias: analyzing only current active users to measure satisfaction while ignoring the churned customers who left',
        isCorrect: true,
        explanation: 'Correct! Looking only at surviving users gives a falsely optimistic picture because all the unhappy people already canceled.',
        skillPoints: { 'Statistical Literacy': 50, 'Bias Elimination': 50 }
      },
      {
        id: 'opt-c',
        text: 'Gravity Bias: the physical downward pull of the Earth changing database numbers',
        isCorrect: false,
        explanation: 'Gravity has no effect on digital data bits in servers.',
        skillPoints: { 'Statistical Literacy': 0 }
      },
      {
        id: 'opt-d',
        text: 'Font Bias: the idea that Times New Roman increases product weight',
        isCorrect: false,
        explanation: 'Typography does not alter physical hardware dimensions.',
        skillPoints: { 'Statistical Literacy': 0 }
      }
    ],
    hint: 'Look for voluntary response skew and survivorship blind spots.',
    explanation: 'Awareness of sampling and survivorship biases ensures analysts test representative data cohorts.',
    skillsAssessed: ['Statistical Literacy', 'Bias Elimination']
  },
  {
    id: 'da-l3-q7',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 7,
    title: 'Arranging Steps: Building an Automated ETL Pipeline',
    type: 'ordering',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'ETL stands for Extract, Transform, Load. It is the automated engineering pipeline that pulls raw logs into an analytics warehouse.',
      keyTerms: [
        { term: 'Extract', definition: 'Pulling raw transaction logs from production databases.' },
        { term: 'Transform', definition: 'Cleaning, normalizing, and calculating derived business metrics.' },
        { term: 'Load', definition: 'Saving clean structured data into an analytical warehouse (e.g., Snowflake or BigQuery).' }
      ],
      realWorldExample: 'Every night at 2:00 AM, CareerPath’s automated pipeline refreshes the executive dashboards.',
      whatYouWillDo: 'Order the chronological steps of an automated ETL data pipeline.',
      microExample: 'Extract -> Transform -> Load -> Refresh Dashboards.'
    },
    instruction: 'Arrange the sequence of events in CareerPath’s daily automated ETL data warehouse pipeline:',
    orderingItems: [
      { id: 'e1', text: 'Extract raw transactional orders and clickstream logs from production databases', correctOrder: 1 },
      { id: 'e2', text: 'Transform data: deduplicate, normalize currencies, and calculate AOV/margins', correctOrder: 2 },
      { id: 'e3', text: 'Load clean aggregated dimensional tables into the cloud data warehouse', correctOrder: 3 },
      { id: 'e4', text: 'Trigger automated PowerBI / Tableau dashboard refreshes for morning executive review', correctOrder: 4 }
    ],
    hint: 'Extract comes first, followed by Transform, then Load, and finally Dashboard Refresh.',
    explanation: 'Automated ETL pipelines ensure decision-makers always have reliable, up-to-date business intelligence every morning.',
    skillsAssessed: ['ETL Architecture', 'Data Warehousing']
  },
  {
    id: 'da-l3-q8',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 8,
    title: 'Numerical: Gross Margin & Contribution Profitability',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'High revenue is meaningless if costs consume all money. Gross Margin measures the percentage of revenue remaining after Cost of Goods Sold (COGS).',
      keyTerms: [
        { term: 'Gross Margin %', definition: '((Revenue - COGS) ÷ Revenue) × 100%' }
      ],
      realWorldExample: 'CareerPath sells a high-end noise-cancelling headphone for ₹10,000. It costs CareerPath ₹6,000 to purchase from the manufacturer.',
      whatYouWillDo: 'Calculate the Gross Profit and Gross Margin percentage.',
      microExample: 'Revenue = ₹10,000. COGS = ₹6,000. Profit = ₹4,000. Margin = 40%.'
    },
    instruction: 'A premium soundbar retails on CareerPath for ₹20,000. The manufacturer cost (COGS) is ₹14,000. What is the Gross Margin percentage?',
    options: [
      {
        id: 'opt-a',
        text: '30% ((₹20,000 - ₹14,000) ÷ ₹20,000 = 6,000 / 20,000 = 30%)',
        isCorrect: true,
        explanation: 'Spot on! ₹20,000 - ₹14,000 = ₹6,000 gross profit. ₹6,000 / ₹20,000 = 0.30 or 30% Gross Margin.',
        skillPoints: { 'Financial Analytics': 100, 'Margin Analysis': 95 }
      },
      {
        id: 'opt-b',
        text: '70%',
        isCorrect: false,
        explanation: '70% is the Cost of Goods Sold ratio (14,000 / 20,000), not the profit margin.',
        skillPoints: { 'Financial Analytics': 30 }
      },
      {
        id: 'opt-c',
        text: '6%',
        isCorrect: false,
        explanation: 'Off by a factor of 5; 6,000 divided by 20,000 is 30%.',
        skillPoints: { 'Financial Analytics': 15 }
      },
      {
        id: 'opt-d',
        text: '0%',
        isCorrect: false,
        explanation: 'CareerPath makes ₹6,000 per unit, so margin is well above 0%.',
        skillPoints: { 'Financial Analytics': 10 }
      }
    ],
    hint: 'Subtract COGS (14,000) from retail price (20,000) to get profit (6,000), then divide by retail price (20,000).',
    explanation: 'Tracking gross margins by product SKU prevents companies from accidentally promoting unprofitable low-margin items.',
    skillsAssessed: ['Financial Analytics', 'Margin Analysis']
  },
  {
    id: 'da-l3-q9',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 9,
    title: 'Workplace Decision: Identifying Inventory Stockout Risk',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'Running out of stock (stockout) on hot products causes lost sales and frustrates shoppers who leave for competing websites.',
      keyTerms: [
        { term: 'Runway / Days of Inventory (DOI)', definition: 'Current Stock ÷ Daily Sales Velocity.' },
        { term: 'Reorder Point', definition: 'The stock level that automatically triggers a new supplier order.' }
      ],
      realWorldExample: 'CareerPath has 600 units of the bestselling smartphone in stock. Sales velocity is 100 units/day. The manufacturer takes 10 days to deliver new stock.',
      whatYouWillDo: 'Identify whether the store is at immediate risk of running out of stock.',
      microExample: 'Current stock = 6 days of sales. Delivery takes 10 days. Imminent 4-day stockout!'
    },
    instruction: 'CareerPath has 600 units of a flagship smartphone in stock. Customers are buying 100 units per day. The supplier requires 10 days to manufacture and deliver new stock. What action should the analyst recommend?',
    options: [
      {
        id: 'opt-a',
        text: 'Urgent Alert: Current stock only lasts 6 days (600 / 100), but reorder takes 10 days. Trigger immediate emergency supplier order and throttle ad spend to avoid 4 days of lost sales.',
        isCorrect: true,
        explanation: 'Spot on! 600 units / 100 per day = 6 days of inventory. A 10-day lead time means the store will be empty for 4 days unless emergency expedited stock is secured.',
        skillPoints: { 'Supply Chain Analytics': 100, 'Inventory Optimization': 95 }
      },
      {
        id: 'opt-b',
        text: 'Do nothing because 600 is a very big number',
        isCorrect: false,
        explanation: 'At 100 units/day, 600 units will be completely gone in less than a week.',
        skillPoints: { 'Supply Chain Analytics': 10 }
      },
      {
        id: 'opt-c',
        text: 'Offer a 90% discount to sell all 600 units in one hour',
        isCorrect: false,
        explanation: 'Accelerating sales when inventory is already dangerously low will guarantee immediate stockouts and massive revenue loss.',
        skillPoints: { 'Supply Chain Analytics': 10 }
      },
      {
        id: 'opt-d',
        text: 'Delete the product page so nobody can see it was ever for sale',
        isCorrect: false,
        explanation: 'Hiding bestselling products hurts store reputation and revenue.',
        skillPoints: { 'Supply Chain Analytics': 10 }
      }
    ],
    hint: 'Calculate days of stock remaining: 600 / 100 = 6 days. Compare with supplier lead time of 10 days.',
    explanation: 'Inventory runway calculations prevent expensive stockout gaps and keep revenue pipelines running smoothly.',
    skillsAssessed: ['Supply Chain Analytics', 'Inventory Optimization']
  },
  {
    id: 'da-l3-q10',
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 10,
    title: 'Matching: Machine Learning Models for Analytics',
    type: 'matching',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Modern analysts leverage predictive machine learning algorithms for clustering, regression, and recommendations.',
      keyTerms: [
        { term: 'Regression', definition: 'Predicting continuous numbers (e.g., next month’s total revenue).' },
        { term: 'Clustering (K-Means)', definition: 'Grouping similar customers based on purchasing behavior.' },
        { term: 'Collaborative Filtering', definition: 'Recommending products based on what similar users bought.' }
      ],
      realWorldExample: 'CareerPath builds a "Customers who bought this also bought..." recommendation widget.',
      whatYouWillDo: 'Match each machine learning model to its practical e-commerce application.',
      microExample: 'Revenue forecast = Linear Regression; Recommendations = Collaborative Filtering.'
    },
    instruction: 'Match each analytics/ML technique with its primary use case in CareerPath:',
    matchingPairs: [
      { id: 'ml1', left: 'Linear / Ridge Regression', right: 'Predicting future quarterly revenue based on marketing ad spend' },
      { id: 'ml2', left: 'K-Means Clustering', right: 'Segmenting customer accounts into distinct behavioral purchasing tiers' },
      { id: 'ml3', left: 'Collaborative Filtering', right: 'Generating personalized "You May Also Like" product recommendations' }
    ],
    hint: 'Regression predicts numbers; Clustering groups similar users; Collaborative filtering suggests products.',
    explanation: 'Applying the right analytical model unlocks automated personalization and high-accuracy revenue projections.',
    skillsAssessed: ['Predictive Analytics', 'Machine Learning Basics']
  }
];
