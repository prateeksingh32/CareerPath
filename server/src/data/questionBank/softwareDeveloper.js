// ============================================================================
// CAREERPATH QUESTION BANK: SOFTWARE DEVELOPER (30 Questions: 10 Easy, 10 Medium, 10 Hard)
// Fictional E-Commerce Company: CareerPath
// ============================================================================

export const softwareDeveloperQuestions = [
  // --------------------------------------------------------------------------
  // LEVEL 1: EASY (BEGINNER) - 10 QUESTIONS
  // Focus: Web basics, HTML/CSS, basic JavaScript, shopping cart fundamentals
  // --------------------------------------------------------------------------
  {
    id: 'sd-l1-q1',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 1,
    title: 'Where Does Cart Data Live?',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'E-commerce websites need a temporary holding area to remember which products a customer wants to buy while they browse.',
      keyTerms: [
        { term: 'State / Cart', definition: 'The place where your application stores information that can change, like items added to a basket.' },
        { term: 'Persistent Storage', definition: 'Saving data so it is not lost when you close or refresh the page.' }
      ],
      realWorldExample: 'When you are shopping on CareerPath and add Noise-Cancelling Headphones, that item must stay in your cart as you click into the Smartwatches section.',
      whatYouWillDo: 'Identify the proper architectural component responsible for holding selected product data.',
      microExample: 'A customer adds 1 laptop -> Cart count increments from 0 to 1.'
    },
    instruction: 'A customer adds a gaming laptop to their CareerPath basket. Which website component is designed to hold and maintain this selected product list?',
    options: [
      {
        id: 'opt-a',
        text: 'Shopping Cart state',
        isCorrect: true,
        explanation: 'Correct! The Shopping Cart component stores and manages the user’s selected items and quantities until checkout.',
        skillPoints: { 'Web Architecture': 100, 'State Management': 90 }
      },
      {
        id: 'opt-b',
        text: 'Website Logo image header',
        isCorrect: false,
        explanation: 'Not quite. The logo is a static image used for branding, not for storing customer data.',
        skillPoints: { 'Web Architecture': 10 }
      },
      {
        id: 'opt-c',
        text: 'Footer Copyright notice',
        isCorrect: false,
        explanation: 'The footer contains legal and navigational links, not dynamic purchase state.',
        skillPoints: { 'Web Architecture': 10 }
      },
      {
        id: 'opt-d',
        text: 'Login Page Background wallpaper',
        isCorrect: false,
        explanation: 'CSS styling and background graphics do not manage transaction data.',
        skillPoints: { 'Web Architecture': 10 }
      }
    ],
    hint: 'Think about where items go when you click "Add to Basket" on any real shopping website.',
    explanation: 'In e-commerce frontend architecture, the Cart State is a data container that keeps track of item IDs, quantities, and prices as the customer navigates.',
    skillsAssessed: ['Web Architecture', 'State Management']
  },
  {
    id: 'sd-l1-q2',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 2,
    title: 'HTML Structure for the Buy Button',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'HTML (HyperText Markup Language) is the skeleton of every webpage. Buttons must be interactive and accessible.',
      keyTerms: [
        { term: '<button>', definition: 'The standard HTML element used for clickable actions.' },
        { term: 'Semantic HTML', definition: 'Using the right HTML tag for its intended job so browsers and screen readers understand it.' }
      ],
      realWorldExample: 'On the CareerPath product page, customers must be able to click "Buy Now" using a mouse, keyboard, or tap on mobile.',
      whatYouWillDo: 'Select the proper HTML markup for a standard clickable button.',
      microExample: '<button type="button">Click Me</button>'
    },
    instruction: 'Which HTML snippet is the correct and accessible way to render an "Add to Cart" button on the CareerPath product card?',
    options: [
      {
        id: 'opt-a',
        text: '<button class="btn-primary" type="button">Add to Cart</button>',
        isCorrect: true,
        explanation: 'Excellent! The <button> tag is the standard HTML element with built-in keyboard accessibility and click event support.',
        skillPoints: { 'HTML Basics': 100, 'Accessibility': 90 }
      },
      {
        id: 'opt-b',
        text: '<div onclick="buy()">Add to Cart</div> without any role or button styling',
        isCorrect: false,
        explanation: 'Using a <div> as a button is bad practice because keyboard users and screen readers cannot interact with it properly.',
        skillPoints: { 'HTML Basics': 20 }
      },
      {
        id: 'opt-c',
        text: '<img src="add.png" alt="add"> without any interactive link or button container',
        isCorrect: false,
        explanation: 'An <img> tag only displays a picture; it does not trigger standard button events.',
        skillPoints: { 'HTML Basics': 15 }
      },
      {
        id: 'opt-d',
        text: '<paragraph>Add to Cart</paragraph>',
        isCorrect: false,
        explanation: '<paragraph> is not even a valid HTML tag (the valid tag is <p>), and paragraphs are for reading text, not clicking.',
        skillPoints: { 'HTML Basics': 10 }
      }
    ],
    hint: 'Look for the standard HTML tag specifically designed for actions and clicks.',
    explanation: 'Native <button> elements provide automatic focus, keyboard navigation (Space/Enter), and screen reader support for free.',
    skillsAssessed: ['HTML Basics', 'Accessibility']
  },
  {
    id: 'sd-l1-q3',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 3,
    title: 'CSS Styling: Highlight Discount Badges',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'CSS (Cascading Style Sheets) controls how HTML elements look—their colors, spacing, borders, and fonts.',
      keyTerms: [
        { term: 'background-color', definition: 'Sets the color behind an element.' },
        { term: 'color', definition: 'Sets the color of text inside an element.' }
      ],
      realWorldExample: 'CareerPath puts an attention-grabbing red pill badge saying "25% OFF" over the wireless earbuds.',
      whatYouWillDo: 'Choose the correct CSS declaration to give the discount badge a bright red background with white text.',
      microExample: '.badge { background-color: red; color: white; }'
    },
    instruction: 'You need to style the CareerPath ".discount-badge" class with a red background and white text. Which CSS rule achieves this?',
    options: [
      {
        id: 'opt-a',
        text: '.discount-badge { background-color: #e11d48; color: #ffffff; }',
        isCorrect: true,
        explanation: 'Correct! "background-color" fills the badge background red, and "color" turns the text letters white.',
        skillPoints: { 'CSS Styling': 100 }
      },
      {
        id: 'opt-b',
        text: '.discount-badge { font-background: red; text: white; }',
        isCorrect: false,
        explanation: 'Incorrect. "font-background" and "text" are invalid CSS property names.',
        skillPoints: { 'CSS Styling': 15 }
      },
      {
        id: 'opt-c',
        text: '.discount-badge { paint: red; ink: white; }',
        isCorrect: false,
        explanation: 'Incorrect. "paint" and "ink" are not CSS properties for styling HTML elements.',
        skillPoints: { 'CSS Styling': 10 }
      },
      {
        id: 'opt-d',
        text: '.discount-badge { border-color: red; }',
        isCorrect: false,
        explanation: 'This only colors the outer border line, not the interior background or the text font.',
        skillPoints: { 'CSS Styling': 25 }
      }
    ],
    hint: 'In CSS, "color" controls the text font color, while "background-color" paints the box underneath.',
    explanation: 'CSS property names are standardized: "color" sets text foreground, while "background-color" sets fill.',
    skillsAssessed: ['CSS Styling', 'Frontend Design']
  },
  {
    id: 'sd-l1-q4',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 4,
    title: 'JavaScript: Calculating Item Total',
    type: 'interactive-code',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'JavaScript is the programming language that adds interactivity and logic to websites.',
      keyTerms: [
        { term: 'Variable', definition: 'A labeled box that holds a value (like a number or word).' },
        { term: 'Multiplication (*)', definition: 'The operator used to multiply values in code.' }
      ],
      realWorldExample: 'A customer buys 3 smartphone charging cables at ₹499 each. JavaScript computes the subtotal.',
      whatYouWillDo: 'Identify the JavaScript expression that calculates the total cost for multiple items.',
      microExample: 'let total = price * quantity;'
    },
    instruction: 'Complete the calculation in JavaScript: Given "const price = 499;" and "const quantity = 3;", what line correctly calculates the total cost?',
    options: [
      {
        id: 'opt-a',
        text: 'const total = price * quantity;',
        isCorrect: true,
        explanation: 'Spot on! The asterisk (*) is JavaScript’s arithmetic operator for multiplication.',
        skillPoints: { 'JavaScript Basics': 100, 'Arithmetic Logic': 100 }
      },
      {
        id: 'opt-b',
        text: 'const total = price x quantity;',
        isCorrect: false,
        explanation: 'In programming, "x" is treated as an identifier or variable name, not the multiplication operator.',
        skillPoints: { 'JavaScript Basics': 25 }
      },
      {
        id: 'opt-c',
        text: 'const total = price + quantity;',
        isCorrect: false,
        explanation: 'The plus (+) operator adds numbers (499 + 3 = 502), which does not calculate the total price of 3 items.',
        skillPoints: { 'JavaScript Basics': 30 }
      },
      {
        id: 'opt-d',
        text: 'const total = "price * quantity";',
        isCorrect: false,
        explanation: 'Enclosing the code in quotes turns it into a raw string of text instead of executing the math calculation.',
        skillPoints: { 'JavaScript Basics': 20 }
      }
    ],
    hint: 'Which symbol is used for multiplication in virtually all programming languages?',
    explanation: 'JavaScript uses the asterisk (*) operator for multiplication. Strings in quotes will not evaluate mathematical expressions.',
    skillsAssessed: ['JavaScript Basics', 'Arithmetic Logic']
  },
  {
    id: 'sd-l1-q5',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 5,
    title: 'Match Web Technologies to Their Roles',
    type: 'matching',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Modern websites are built by combining three core frontend technologies working together in harmony.',
      keyTerms: [
        { term: 'Frontend Stack', definition: 'The set of technologies that run inside the user’s browser.' }
      ],
      realWorldExample: 'Think of a car: HTML is the steel frame, CSS is the glossy paint and leather seats, and JavaScript is the engine and steering wheel.',
      whatYouWillDo: 'Pair each frontend technology with its primary responsibility in the CareerPath store.',
      microExample: 'HTML = structure, CSS = look/feel, JS = behavior.'
    },
    instruction: 'Match each web technology with its correct responsibility in the CareerPath web app:',
    matchingPairs: [
      { id: 'pair-1', left: 'HTML', right: 'Structures product titles, images, and buttons on the page' },
      { id: 'pair-2', left: 'CSS', right: 'Applies colors, margins, fonts, and responsive grid layouts' },
      { id: 'pair-3', left: 'JavaScript', right: 'Handles button clicks, computes totals, and updates cart count' }
    ],
    hint: 'Think: Structure, Style, Behavior.',
    explanation: 'HTML defines the document tree, CSS styles visual presentation, and JavaScript controls user interactions and dynamic behavior.',
    skillsAssessed: ['Web Fundamentals', 'Technology Roles']
  },
  {
    id: 'sd-l1-q6',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 6,
    title: 'True or False: Client-side vs Server-side',
    type: 'true-false',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Some code runs on the user’s computer (client-side), while other code runs on distant computers in a data center (server-side).',
      keyTerms: [
        { term: 'Client-side', definition: 'Code running in the customer’s web browser (like rendering buttons and animations).' },
        { term: 'Server-side', definition: 'Code running on cloud servers (like processing payments and updating inventory databases).' }
      ],
      realWorldExample: 'Checking whether a password field is empty can be done in the browser (client), but verifying credit card funds must be done securely on the server.',
      whatYouWillDo: 'Determine whether sensitive price and payment checks can be safely trusted entirely to the client browser.',
      microExample: 'Never trust user input completely without server-side validation.'
    },
    instruction: 'Statement: "It is safe to let the user\'s web browser calculate the final product price and charge the credit card without any server-side validation."',
    options: [
      {
        id: 'opt-true',
        text: 'True',
        isCorrect: false,
        explanation: 'Dangerous! Anyone with basic browser tools (DevTools) can change client-side numbers, meaning a user could edit a ₹50,000 laptop price to ₹1.',
        skillPoints: { 'Web Security': 10 }
      },
      {
        id: 'opt-false',
        text: 'False',
        isCorrect: true,
        explanation: 'Correct! The server must ALWAYS verify product prices against the database to prevent tampering and fraud.',
        skillPoints: { 'Web Security': 100, 'Architecture': 90 }
      }
    ],
    hint: 'Could a tech-savvy user tamper with numbers in their own web browser before sending the order?',
    explanation: 'Client-side code is completely public and modifiable by users. Sensitive business logic, pricing, and payments must be validated on the backend server.',
    skillsAssessed: ['Web Security', 'Client-Server Architecture']
  },
  {
    id: 'sd-l1-q7',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 7,
    title: 'Debugging: The Broken Add-to-Cart Button',
    type: 'single-choice',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Debugging is the detective work of finding typos or logic flaws in code that prevent features from working.',
      keyTerms: [
        { term: 'addEventListener', definition: 'The JavaScript method used to wait for a user action like a click or keypress.' },
        { term: 'Syntax Error', definition: 'A mistake in programming grammar, such as a missing parenthesis or spelling error.' }
      ],
      realWorldExample: 'CareerPath customers complain that clicking "Add to Cart" on the iPhone 15 page does absolutely nothing.',
      whatYouWillDo: 'Inspect four code snippets and identify the one with the correct event listener syntax.',
      microExample: 'button.addEventListener("click", handleAddToCart);'
    },
    instruction: 'Which line of code correctly registers a click handler function "addToCart" to the element "cartButton"?',
    options: [
      {
        id: 'opt-a',
        text: 'cartButton.addEventListener("click", addToCart);',
        isCorrect: true,
        explanation: 'Correct! "addEventListener" takes the event name as the first argument ("click") and the callback function as the second.',
        skillPoints: { 'JavaScript Debugging': 100, 'Event Handling': 90 }
      },
      {
        id: 'opt-b',
        text: 'cartButton.listenEvent("mouse-push", addToCart());',
        isCorrect: false,
        explanation: '"listenEvent" is not a standard DOM method, "mouse-push" is not an event, and calling addToCart() immediately executes it instead of passing a handler.',
        skillPoints: { 'JavaScript Debugging': 20 }
      },
      {
        id: 'opt-c',
        text: 'cartButton.onClick = "run addToCart now"',
        isCorrect: false,
        explanation: 'Event properties like onclick require a function reference, not an English sentence string.',
        skillPoints: { 'JavaScript Debugging': 15 }
      },
      {
        id: 'opt-d',
        text: 'cartButton.attachToMouse(addToCart);',
        isCorrect: false,
        explanation: 'There is no such method as "attachToMouse" in JavaScript.',
        skillPoints: { 'JavaScript Debugging': 10 }
      }
    ],
    hint: 'Look for standard DOM method "addEventListener" with the string "click".',
    explanation: 'In JavaScript DOM programming, element.addEventListener("click", callback) is the standard, reliable method for handling user clicks.',
    skillsAssessed: ['JavaScript Debugging', 'Event Handling']
  },
  {
    id: 'sd-l1-q8',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 8,
    title: 'Ordering: The Git Feature Workflow',
    type: 'ordering',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Git is version control software. It lets developers safely write code, save progress snapshots, and share work with their team.',
      keyTerms: [
        { term: 'Branch', definition: 'An isolated copy of code where you can test changes without breaking the live website.' },
        { term: 'Commit', definition: 'A recorded checkpoint or save point in your project history.' },
        { term: 'Pull Request (PR)', definition: 'A request for teammates to review your code before merging it into main.' }
      ],
      realWorldExample: 'You are tasked with adding a "Gift Wrap" checkbox to CareerPath’s checkout screen.',
      whatYouWillDo: 'Arrange the standard Git steps in the correct order from start to finish.',
      microExample: 'Branch -> Code -> Commit -> Push -> Pull Request.'
    },
    instruction: 'Arrange these four developer workflow steps in the correct order when adding a new feature to CareerPath:',
    orderingItems: [
      { id: 'step-1', text: 'Create a new feature branch (e.g., git checkout -b feature/gift-wrap)', correctOrder: 1 },
      { id: 'step-2', text: 'Write the code and test it locally on your computer', correctOrder: 2 },
      { id: 'step-3', text: 'Commit your changes with a descriptive message (e.g., git commit -m "Add gift wrap checkbox")', correctOrder: 3 },
      { id: 'step-4', text: 'Push your branch to GitHub and open a Pull Request for team review', correctOrder: 4 }
    ],
    hint: 'You start by isolating your work on a branch, then write code, commit it, and finally share it with teammates.',
    explanation: 'Working in branches protects the production branch ("main") from broken or untested changes.',
    skillsAssessed: ['Version Control', 'Git Workflow']
  },
  {
    id: 'sd-l1-q9',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 9,
    title: 'Workplace Decision: Responsive Mobile Testing',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'More than 70% of CareerPath customers shop on smartphones. Websites must look great on screens of all sizes.',
      keyTerms: [
        { term: 'Responsive Design', definition: 'Building web layouts that automatically adapt to mobile, tablet, and desktop screens.' },
        { term: 'Viewport', definition: 'The visible area of a webpage on the user’s display device.' }
      ],
      realWorldExample: 'A new developer builds a gorgeous 4-column product grid that looks perfect on a 27-inch desktop monitor, but squashes everything into unreadable slivers on an iPhone.',
      whatYouWillDo: 'Select the best workplace decision to ensure high quality across all devices.',
      microExample: 'Use CSS Flexbox/Grid media queries and test in browser mobile view.'
    },
    instruction: 'You finished building the new CareerPath homepage on your high-res desktop monitor. What is the most professional next step before asking for a code review?',
    options: [
      {
        id: 'opt-a',
        text: 'Test the layout across mobile, tablet, and desktop viewports using browser DevTools and fix any overlapping elements',
        isCorrect: true,
        explanation: 'Spot on! Thorough cross-device testing before review demonstrates high engineering craftsmanship and prevents mobile user drop-off.',
        skillPoints: { 'Professional Practice': 100, 'Responsive Design': 95 }
      },
      {
        id: 'opt-b',
        text: 'Deploy it directly to live production because desktops represent the most important screen size',
        isCorrect: false,
        explanation: 'Over 70% of e-commerce traffic is mobile. Ignoring mobile will break the store for the majority of shoppers.',
        skillPoints: { 'Professional Practice': 10 }
      },
      {
        id: 'opt-c',
        text: 'Add a popup telling mobile phone users to only open CareerPath on a laptop',
        isCorrect: false,
        explanation: 'Telling customers to change their device drives them straight to competitors.',
        skillPoints: { 'Professional Practice': 10 }
      },
      {
        id: 'opt-d',
        text: 'Remove all images from the mobile site so no CSS is needed',
        isCorrect: false,
        explanation: 'Removing product images ruins the shopping experience; customers must see what they are buying.',
        skillPoints: { 'Professional Practice': 15 }
      }
    ],
    hint: 'Professional developers always verify responsiveness across screen sizes before shipping code.',
    explanation: 'Mobile-first or responsive testing in Chrome/Firefox DevTools device emulator ensures accessibility and sales conversions on all devices.',
    skillsAssessed: ['Professional Practice', 'Responsive Design']
  },
  {
    id: 'sd-l1-q10',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 10,
    title: 'Numerical Calculation: Shipping Free Threshold',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'E-commerce sites often write conditional logic: "If cart subtotal is >= ₹999, shipping is FREE; otherwise add ₹99 shipping fee."',
      keyTerms: [
        { term: 'Conditional Statement', definition: 'Code that makes decisions: if (condition) { do A } else { do B }.' }
      ],
      realWorldExample: 'CareerPath offers free delivery when a customer spends ₹999 or more.',
      whatYouWillDo: 'Calculate the final total bill given an order of ₹750 and a ₹99 shipping rule.',
      microExample: 'Cart = ₹750 (< ₹999 threshold) -> Add ₹99 shipping -> Total = ₹849.'
    },
    instruction: 'CareerPath policy: Orders below ₹999 pay ₹99 delivery fee. Orders ₹999 or above receive FREE shipping. If a customer has items totaling ₹750 in their cart, what is the final amount charged?',
    options: [
      {
        id: 'opt-a',
        text: '₹849 (₹750 items + ₹99 delivery)',
        isCorrect: true,
        explanation: 'Correct! Because ₹750 is strictly below the ₹999 threshold, the ₹99 delivery fee is added, resulting in ₹849.',
        skillPoints: { 'Conditional Logic': 100, 'Business Logic': 100 }
      },
      {
        id: 'opt-b',
        text: '₹750 (Free shipping automatically applied)',
        isCorrect: false,
        explanation: 'Incorrect. ₹750 does not meet the ₹999 minimum order threshold for free delivery.',
        skillPoints: { 'Conditional Logic': 20 }
      },
      {
        id: 'opt-c',
        text: '₹999 (The cart is rounded up)',
        isCorrect: false,
        explanation: 'Carts are never artificially rounded up to the threshold without adding more products.',
        skillPoints: { 'Conditional Logic': 10 }
      },
      {
        id: 'opt-d',
        text: '₹651 (The shipping fee is subtracted as a discount)',
        isCorrect: false,
        explanation: 'Shipping is an added expense, not a negative deduction.',
        skillPoints: { 'Conditional Logic': 10 }
      }
    ],
    hint: 'Compare ₹750 with the threshold ₹999. Does it qualify for free shipping, or must ₹99 be added?',
    explanation: 'Basic conditional logic: if (subtotal >= 999) shipping = 0; else shipping = 99; finalTotal = subtotal + shipping.',
    skillsAssessed: ['Conditional Logic', 'Business Logic']
  },

  // --------------------------------------------------------------------------
  // LEVEL 2: MEDIUM (INTERMEDIATE) - 10 QUESTIONS
  // Focus: REST APIs, JSON parsing, asynchronous code, form validation, error handling
  // --------------------------------------------------------------------------
  {
    id: 'sd-l2-q1',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 1,
    title: 'Connecting Frontend to Backend via REST API',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'A REST API allows the React frontend to communicate with the Node.js backend server over HTTP.',
      keyTerms: [
        { term: 'GET Request', definition: 'An HTTP method used to fetch data from the server without modifying it.' },
        { term: 'POST Request', definition: 'An HTTP method used to send new data to the server (e.g., placing an order).' },
        { term: 'Endpoint', definition: 'The URL address where an API service is reachable (e.g., /api/products).' }
      ],
      realWorldExample: 'When the CareerPath product catalog loads, the frontend calls the backend to get the latest inventory.',
      whatYouWillDo: 'Identify the proper HTTP method and endpoint combination to retrieve the catalog.',
      microExample: 'fetch("/api/products", { method: "GET" })'
    },
    instruction: 'Which HTTP method should the CareerPath web app use to retrieve the list of all available wireless headphones from the server?',
    options: [
      {
        id: 'opt-a',
        text: 'GET /api/products?category=headphones',
        isCorrect: true,
        explanation: 'Correct! HTTP GET is specifically designed for safe, idempotent data retrieval.',
        skillPoints: { 'REST APIs': 100, 'HTTP Protocol': 90 }
      },
      {
        id: 'opt-b',
        text: 'DELETE /api/products/headphones',
        isCorrect: false,
        explanation: 'DELETE removes items from the database! That would erase all headphones from the catalog.',
        skillPoints: { 'REST APIs': 10 }
      },
      {
        id: 'opt-c',
        text: 'POST /api/wipe-catalog',
        isCorrect: false,
        explanation: 'POST is for sending data, and wiping the catalog would destroy store data.',
        skillPoints: { 'REST APIs': 10 }
      },
      {
        id: 'opt-d',
        text: 'PUT /api/headphones/upload-new',
        isCorrect: false,
        explanation: 'PUT is for updating or replacing an existing resource, not querying a read-only list.',
        skillPoints: { 'REST APIs': 25 }
      }
    ],
    hint: 'Think about which standard HTTP verb is used to "get" or read data.',
    explanation: 'GET requests fetch information without modifying server state, making them cacheable and safe for read queries.',
    skillsAssessed: ['REST APIs', 'HTTP Protocol']
  },
  {
    id: 'sd-l2-q2',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 2,
    title: 'Async/Await: Handling Network Fetching',
    type: 'interactive-code',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Network requests take time to travel to the server and back. JavaScript uses Promises and async/await to handle this without freezing the UI.',
      keyTerms: [
        { term: 'async / await', definition: 'Keywords that let you write asynchronous code that reads like synchronous code.' },
        { term: 'response.json()', definition: 'Converts raw HTTP response stream into a usable JavaScript object.' }
      ],
      realWorldExample: 'CareerPath fetches live product reviews from the backend. The UI shows a subtle spinner while waiting.',
      whatYouWillDo: 'Identify the correct async function structure to fetch and parse JSON data.',
      microExample: 'const res = await fetch(url); const data = await res.json();'
    },
    instruction: 'Complete the missing syntax to safely fetch and parse product details in JavaScript:',
    options: [
      {
        id: 'opt-a',
        text: 'const res = await fetch("/api/products/101"); const product = await res.json();',
        isCorrect: true,
        explanation: 'Spot on! Both the initial network call (fetch) and the body stream parsing (.json()) return Promises and require "await".',
        skillPoints: { 'Async JavaScript': 100, 'Data Fetching': 95 }
      },
      {
        id: 'opt-b',
        text: 'const res = fetchSync("/api/products/101"); const product = res.readTextNow();',
        isCorrect: false,
        explanation: 'Modern browser JavaScript does not have a "fetchSync" or "readTextNow" function; blocking the main browser thread is prohibited.',
        skillPoints: { 'Async JavaScript': 15 }
      },
      {
        id: 'opt-c',
        text: 'const res = fetch("/api/products/101"); const product = res.data;',
        isCorrect: false,
        explanation: 'Without "await", res is an unresolved Promise, so res.data will be undefined and fail.',
        skillPoints: { 'Async JavaScript': 30 }
      },
      {
        id: 'opt-d',
        text: 'const product = instantDownload("/api/products/101");',
        isCorrect: false,
        explanation: 'There is no built-in instantDownload function in standard web development.',
        skillPoints: { 'Async JavaScript': 10 }
      }
    ],
    hint: 'Remember that reading the JSON body with res.json() is also asynchronous and must be awaited.',
    explanation: 'Fetch returns a Response object once headers arrive. Reading and parsing the body via res.json() is a second asynchronous step.',
    skillsAssessed: ['Async JavaScript', 'Data Fetching']
  },
  {
    id: 'sd-l2-q3',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 3,
    title: 'Match HTTP Status Codes to Meanings',
    type: 'matching',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'HTTP status codes are standardized 3-digit numbers returned by web servers to tell the browser what happened to a request.',
      keyTerms: [
        { term: '2xx', definition: 'Success codes (everything went smoothly).' },
        { term: '4xx', definition: 'Client errors (something wrong with the request).' },
        { term: '5xx', definition: 'Server errors (the backend crashed or failed).' }
      ],
      realWorldExample: 'When you try to buy a product that was deleted, the server replies with 404 Not Found.',
      whatYouWillDo: 'Match each common HTTP status code with its real-world meaning.',
      microExample: '200 = OK, 404 = Not Found, 500 = Server Error.'
    },
    instruction: 'Match each HTTP response code with its correct CareerPath scenario:',
    matchingPairs: [
      { id: 'p1', left: '200 OK', right: 'Product details successfully found and returned' },
      { id: 'p2', left: '400 Bad Request', right: 'Customer submitted an invalid credit card number format' },
      { id: 'p3', left: '404 Not Found', right: 'The requested product ID does not exist in the database' },
      { id: 'p4', left: '500 Internal Error', right: 'The backend database crashed while processing an order' }
    ],
    hint: '200 is success, 400 is bad client data, 404 is missing resource, 500 is server fault.',
    explanation: 'Knowing HTTP status codes is essential for diagnosing bugs across frontend and backend systems.',
    skillsAssessed: ['HTTP Protocol', 'API Diagnostics']
  },
  {
    id: 'sd-l2-q4',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 4,
    title: 'Input Validation: Coupon Code Form',
    type: 'single-choice',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Users can type anything into input fields. Developers must sanitize and validate text to prevent bugs, crashes, and security vulnerabilities.',
      keyTerms: [
        { term: 'Sanitization', definition: 'Trimming whitespace and cleaning user input before processing.' },
        { term: 'toLowerCase() / toUpperCase()', definition: 'Normalizing strings so comparison is case-insensitive.' }
      ],
      realWorldExample: 'A customer enters " DIWALI20 " with accidental spaces and lowercase letters. A smart app still honors the coupon.',
      whatYouWillDo: 'Select the best JavaScript snippet to normalize the user’s input before checking the promo code.',
      microExample: 'const cleanCode = userInput.trim().toUpperCase();'
    },
    instruction: 'How should you process the raw text from the coupon input box before sending it to the verification API?',
    options: [
      {
        id: 'opt-a',
        text: 'const cleanCode = rawInput.trim().toUpperCase();',
        isCorrect: true,
        explanation: 'Perfect! .trim() removes accidental leading/trailing spaces, and .toUpperCase() ensures consistent case matching.',
        skillPoints: { 'Data Validation': 100, 'String Manipulation': 90 }
      },
      {
        id: 'opt-b',
        text: 'const cleanCode = rawInput + " " + rawInput;',
        isCorrect: false,
        explanation: 'Duplicating the string with spaces will corrupt valid promo codes.',
        skillPoints: { 'Data Validation': 10 }
      },
      {
        id: 'opt-c',
        text: 'const cleanCode = parseInt(rawInput);',
        isCorrect: false,
        explanation: 'parseInt converts strings to integers; promo codes like "SAVE20" will turn into NaN (Not a Number).',
        skillPoints: { 'Data Validation': 20 }
      },
      {
        id: 'opt-d',
        text: 'Send the raw input directly without any trimming or validation',
        isCorrect: false,
        explanation: 'Accidental spaces copied from coupon websites would cause valid discounts to be falsely rejected.',
        skillPoints: { 'Data Validation': 15 }
      }
    ],
    hint: 'Look for the combination that strips spaces and standardizes capitalization.',
    explanation: 'String normalization (.trim().toUpperCase()) eliminates the most common customer input frustrations on checkout forms.',
    skillsAssessed: ['Data Validation', 'String Manipulation']
  },
  {
    id: 'sd-l2-q5',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 5,
    title: 'Multiple Select: Defending Against Cart Race Conditions',
    type: 'multi-select',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'When an impatient customer clicks a "Place Order" button 5 times rapidly, the app might accidentally charge their card 5 times if not protected.',
      keyTerms: [
        { term: 'Debounce / Disable', definition: 'Disabling a button immediately after click while the request is in flight.' },
        { term: 'Idempotency Key', definition: 'A unique transaction token sent with the request so the server knows it is the same order.' }
      ],
      realWorldExample: 'CareerPath prevents double billing on slow cellular connections during big sales events.',
      whatYouWillDo: 'Select ALL developer techniques used to prevent multiple duplicate charges.',
      microExample: 'Disable button during isSubmitting state + send unique order idempotency UUID.'
    },
    instruction: 'Which TWO techniques should the developer implement to prevent double-charging when a customer clicks "Place Order" rapidly? (Select 2)',
    options: [
      {
        id: 'opt-a',
        text: 'Disable the "Place Order" button and show a spinner while the payment request is pending',
        isCorrect: true,
        explanation: 'Correct! Disabling the button prevents additional click events while the network request is executing.',
        skillPoints: { 'Concurrency Defense': 50, 'UX Safety': 50 }
      },
      {
        id: 'opt-b',
        text: 'Generate a unique client-side idempotency UUID for the checkout attempt and send it in headers',
        isCorrect: true,
        explanation: 'Correct! An idempotency key lets the server recognize and deduplicate retry attempts without reprocessing payment.',
        skillPoints: { 'Concurrency Defense': 50, 'Backend Safety': 50 }
      },
      {
        id: 'opt-c',
        text: 'Crash the customer’s browser window immediately when clicked',
        isCorrect: false,
        explanation: 'Crashing the browser ruins the user experience and leaves transactions in an unknown state.',
        skillPoints: { 'Concurrency Defense': 0 }
      },
      {
        id: 'opt-d',
        text: 'Increase product prices by 50% on every second click',
        isCorrect: false,
        explanation: 'Price gouging clicks is deceptive and does not prevent race conditions.',
        skillPoints: { 'Concurrency Defense': 0 }
      }
    ],
    hint: 'Think about what you can do on the button UI, and what unique identifier you can send to the backend.',
    explanation: 'Disabling the button is the frontend defense; idempotency keys are the backend guarantee against duplicate transactions.',
    skillsAssessed: ['Concurrency Defense', 'Payment Architecture']
  },
  {
    id: 'sd-l2-q6',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 6,
    title: 'Arranging Steps: The Full Checkout API Flow',
    type: 'ordering',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'An e-commerce checkout involves coordinated steps across the client, database, payment gateway, and email service.',
      keyTerms: [
        { term: 'Payment Gateway', definition: 'Third-party secure service (like Stripe or Razorpay) that processes cards and UPI.' },
        { term: 'Inventory Hold', definition: 'Temporarily reserving stock while payment completes so two people do not buy the last item.' }
      ],
      realWorldExample: 'A customer buys the last gaming monitor on CareerPath during Black Friday.',
      whatYouWillDo: 'Order the chronological steps of an order transaction from button click to confirmation.',
      microExample: 'Validate Cart -> Reserve Stock -> Process Payment -> Confirm & Email.'
    },
    instruction: 'Arrange the sequence of events during a successful CareerPath checkout transaction:',
    orderingItems: [
      { id: 's1', text: 'Client validates form data and sends cart payload to POST /api/orders', correctOrder: 1 },
      { id: 's2', text: 'Server locks inventory to ensure the item is not sold to someone else', correctOrder: 2 },
      { id: 's3', text: 'Server calls payment gateway to authorize and capture funds', correctOrder: 3 },
      { id: 's4', text: 'Server creates order in database and returns confirmation to client', correctOrder: 4 }
    ],
    hint: 'You must validate data before locking stock, and lock stock before charging the card.',
    explanation: 'Following this order prevents race conditions (charging cards for items that just went out of stock).',
    skillsAssessed: ['E-Commerce Architecture', 'Transaction Flows']
  },
  {
    id: 'sd-l2-q7',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 7,
    title: 'Debugging: State Mutation in React Cart',
    type: 'single-choice',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'In React, state must never be modified directly (mutated). You must always provide a new object or array copy.',
      keyTerms: [
        { term: 'Immutability', definition: 'Treating data as unchangeable once created, creating fresh copies when updates occur.' },
        { term: 'Spread Operator (...)', definition: 'Syntax used to copy properties from existing objects/arrays into new ones.' }
      ],
      realWorldExample: 'A developer writes `cartItems.push(newItem)` and wonders why the cart counter on the screen refuses to update.',
      whatYouWillDo: 'Identify the bug and choose the correct immutable React state update pattern.',
      microExample: 'setCartItems([...cartItems, newItem]);'
    },
    instruction: 'A developer reports that the cart badge does not re-render when adding an item. Here is their code:\n`cartItems.push(newItem);\nsetCartItems(cartItems);`\nWhy did this fail?',
    options: [
      {
        id: 'opt-a',
        text: 'Mutating the array directly keeps the same memory reference, so React thinks state didn’t change',
        isCorrect: true,
        explanation: 'Exactly! React compares old and new state references using Object.is(). Because it is the same array reference, React skips re-rendering.',
        skillPoints: { 'React Fundamentals': 100, 'State Immutability': 95 }
      },
      {
        id: 'opt-b',
        text: 'The variable name "cartItems" is illegal in JavaScript',
        isCorrect: false,
        explanation: '"cartItems" is a perfectly valid camelCase identifier.',
        skillPoints: { 'React Fundamentals': 10 }
      },
      {
        id: 'opt-c',
        text: 'React requires using jQuery for all array operations',
        isCorrect: false,
        explanation: 'React does not require or recommend jQuery.',
        skillPoints: { 'React Fundamentals': 10 }
      },
      {
        id: 'opt-d',
        text: 'The push method was deleted in modern JavaScript',
        isCorrect: false,
        explanation: 'Array.prototype.push is still very much part of standard JavaScript.',
        skillPoints: { 'React Fundamentals': 10 }
      }
    ],
    hint: 'React only detects changes when state receives a brand new reference (e.g., using the spread operator [...cartItems, newItem]).',
    explanation: 'Always treat React state as read-only. Use [...prev, newItem] or map/filter to produce fresh references that trigger UI re-renders.',
    skillsAssessed: ['React Fundamentals', 'State Immutability']
  },
  {
    id: 'sd-l2-q8',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 8,
    title: 'Workplace Decision: Third-Party Package Security',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'Modern projects use open-source npm libraries. However, libraries can contain security vulnerabilities or malicious code.',
      keyTerms: [
        { term: 'npm audit', definition: 'A built-in command that checks installed packages against known security vulnerability databases.' },
        { term: 'Supply Chain Attack', definition: 'When hackers compromise a trusted package to infect applications using it.' }
      ],
      realWorldExample: 'A CareerPath developer wants to install a random package from GitHub to format dates, but npm audit flags a high vulnerability.',
      whatYouWillDo: 'Decide the professional engineering action to take.',
      microExample: 'Review vulnerability report, update package or use a secure alternative like native Intl.DateTimeFormat.'
    },
    instruction: 'During a build, npm reports 1 High Severity vulnerability in a newly installed carousel package. What is the correct engineering response?',
    options: [
      {
        id: 'opt-a',
        text: 'Investigate the vulnerability report, check if a patched version exists, or replace it with a lightweight, secure alternative',
        isCorrect: true,
        explanation: 'Spot on! Responsible developers never ignore high severity security alerts that could compromise customer credit cards or tokens.',
        skillPoints: { 'Application Security': 100, 'Dependency Management': 90 }
      },
      {
        id: 'opt-b',
        text: 'Run npm audit --force or turn off warnings so the build passes without fixing anything',
        isCorrect: false,
        explanation: 'Silencing security alerts leaves the production store vulnerable to exploits.',
        skillPoints: { 'Application Security': 10 }
      },
      {
        id: 'opt-c',
        text: 'Delete the entire project and start over in another language',
        isCorrect: false,
        explanation: 'Deleting the codebase over an npm warning is an extreme overreaction.',
        skillPoints: { 'Application Security': 10 }
      },
      {
        id: 'opt-d',
        text: 'Wait 6 months to see if any customers get hacked first',
        isCorrect: false,
        explanation: 'Waiting for an active breach violates basic data protection laws and professional ethics.',
        skillPoints: { 'Application Security': 10 }
      }
    ],
    hint: 'Security issues should be inspected and resolved promptly, never silenced or ignored.',
    explanation: 'Auditing dependencies and staying on maintained, patched package versions protects e-commerce systems against data breaches.',
    skillsAssessed: ['Application Security', 'Dependency Management']
  },
  {
    id: 'sd-l2-q9',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 9,
    title: 'Database Query: Inventory Stock Check',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Databases store thousands of products. Developers write queries to filter products that are currently in stock.',
      keyTerms: [
        { term: 'MongoDB / Mongoose', definition: 'A popular document-oriented database often used with Node.js.' },
        { term: '$gt operator', definition: 'Comparison operator meaning "greater than".' }
      ],
      realWorldExample: 'CareerPath only displays products with available stock on the sale promotion banner.',
      whatYouWillDo: 'Select the database query that finds products where stock is greater than zero.',
      microExample: 'Product.find({ stock: { $gt: 0 } })'
    },
    instruction: 'Which Mongoose query correctly retrieves all products in the "smartphones" category that have more than 0 units in stock?',
    options: [
      {
        id: 'opt-a',
        text: 'Product.find({ category: "smartphones", stock: { $gt: 0 } });',
        isCorrect: true,
        explanation: 'Correct! The $gt operator filters for numbers strictly greater than 0, ensuring out-of-stock items are omitted.',
        skillPoints: { 'Database Querying': 100, 'MongoDB': 95 }
      },
      {
        id: 'opt-b',
        text: 'Product.find({ category: "smartphones", stock: "positive" });',
        isCorrect: false,
        explanation: '"positive" is a string; MongoDB expects numeric comparison operators like $gt.',
        skillPoints: { 'Database Querying': 20 }
      },
      {
        id: 'opt-c',
        text: 'Product.deleteAll({ stock: 0 });',
        isCorrect: false,
        explanation: 'This permanently deletes products from the database instead of simply querying available ones!',
        skillPoints: { 'Database Querying': 10 }
      },
      {
        id: 'opt-d',
        text: 'Product.search("give me phones with stock");',
        isCorrect: false,
        explanation: 'Databases require structured query syntax, not informal English sentences.',
        skillPoints: { 'Database Querying': 10 }
      }
    ],
    hint: 'Look for MongoDB’s "$gt" operator (greater than).',
    explanation: 'MongoDB query filters use structured comparison operators like $gt (greater than), $gte, $lt, and $in.',
    skillsAssessed: ['Database Querying', 'MongoDB']
  },
  {
    id: 'sd-l2-q10',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 10,
    title: 'Numerical: API Rate Limiting Calculation',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'To protect servers from automated bots, developers place rate limits (e.g., maximum 60 requests per minute per IP).',
      keyTerms: [
        { term: 'Rate Limiting', definition: 'Restricting the number of API calls a user or bot can execute in a time window.' },
        { term: 'HTTP 429', definition: 'The HTTP status code meaning "Too Many Requests".' }
      ],
      realWorldExample: 'A sneaker bot attempts to buy limited-edition wireless earbuds by hammering the CareerPath API with 10 requests per second.',
      whatYouWillDo: 'Calculate after how many seconds the bot hits a 60 requests per minute rate limit.',
      microExample: 'Limit = 60 requests. Rate = 10 requests/sec. 60 / 10 = 6 seconds.'
    },
    instruction: 'The CareerPath checkout API allows a maximum of 60 requests per 1-minute window. A bot sends requests at a rate of 10 requests per second. How many seconds will it take for the bot to get blocked with HTTP 429?',
    options: [
      {
        id: 'opt-a',
        text: '6 seconds (60 requests / 10 requests per sec)',
        isCorrect: true,
        explanation: 'Spot on! At 10 requests per second, the bot exhausts the 60-request quota in exactly 6 seconds and receives HTTP 429 Too Many Requests.',
        skillPoints: { 'System Design': 100, 'Security Math': 100 }
      },
      {
        id: 'opt-b',
        text: '60 seconds',
        isCorrect: false,
        explanation: 'At 10 requests/sec, the bot would have sent 600 requests in 60 seconds, which is 10x past the limit.',
        skillPoints: { 'System Design': 20 }
      },
      {
        id: 'opt-c',
        text: '1 second',
        isCorrect: false,
        explanation: 'In 1 second the bot only sends 10 requests, which is well below the 60 limit.',
        skillPoints: { 'System Design': 20 }
      },
      {
        id: 'opt-d',
        text: 'Never, rate limiting only works on emails',
        isCorrect: false,
        explanation: 'Rate limiting is a core server-side API defense used on HTTP endpoints.',
        skillPoints: { 'System Design': 10 }
      }
    ],
    hint: 'Divide the maximum allowed requests (60) by the rate per second (10).',
    explanation: 'Rate limiting calculations determine capacity and protect backend services from denial of service and credential stuffing.',
    skillsAssessed: ['System Design', 'Security Math']
  },

  // --------------------------------------------------------------------------
  // LEVEL 3: HARD (ADVANCED) - 10 QUESTIONS
  // Focus: Architecture, scalability, JWT authentication, caching, microservices, testing
  // --------------------------------------------------------------------------
  {
    id: 'sd-l3-q1',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 1,
    title: 'JWT Authentication: Storing Auth Tokens Safely',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'JSON Web Tokens (JWT) verify logged-in users. Where you store the token in the browser impacts security.',
      keyTerms: [
        { term: 'XSS (Cross-Site Scripting)', definition: 'An attack where malicious scripts read browser memory and localStorage.' },
        { term: 'HttpOnly Cookie', definition: 'A browser cookie that JavaScript cannot access, shielding it from XSS theft.' }
      ],
      realWorldExample: 'CareerPath customer credentials must remain secure even if an external advertising script gets hacked.',
      whatYouWillDo: 'Identify the most secure browser storage mechanism for authentication tokens.',
      microExample: 'HttpOnly + Secure + SameSite=Strict cookies.'
    },
    instruction: 'What is the most secure method to store a JWT authentication session in a web browser to prevent theft via XSS attacks?',
    options: [
      {
        id: 'opt-a',
        text: 'In an HttpOnly, Secure cookie with SameSite protection',
        isCorrect: true,
        explanation: 'Correct! An HttpOnly cookie cannot be read by JavaScript (document.cookie), making it immune to direct theft through XSS scripts.',
        skillPoints: { 'Authentication Security': 100, 'Web Security': 95 }
      },
      {
        id: 'opt-b',
        text: 'In plain localStorage accessible to any injected third-party script',
        isCorrect: false,
        explanation: 'localStorage is vulnerable to XSS; any malicious script running on the page can execute localStorage.getItem("token") and send it to attackers.',
        skillPoints: { 'Authentication Security': 25 }
      },
      {
        id: 'opt-c',
        text: 'In the URL query string (e.g. ?token=secret123)',
        isCorrect: false,
        explanation: 'Query string tokens leak into browser history, server access logs, and referrer headers.',
        skillPoints: { 'Authentication Security': 10 }
      },
      {
        id: 'opt-d',
        text: 'In an HTML comment visible in page source',
        isCorrect: false,
        explanation: 'HTML comments are publicly visible to anyone who right-clicks and chooses View Source.',
        skillPoints: { 'Authentication Security': 10 }
      }
    ],
    hint: 'Which cookie flag completely prevents JavaScript from accessing the cookie value?',
    explanation: 'HttpOnly cookies prevent client scripts from accessing session tokens, while Secure ensures transmission only over HTTPS.',
    skillsAssessed: ['Authentication Security', 'Web Security']
  },
  {
    id: 'sd-l3-q2',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 2,
    title: 'Redis Caching for High-Traffic Flash Sales',
    type: 'single-choice',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'During mega sales events, 50,000 users might query the homepage every minute. Querying the primary database for every single click will crash it.',
      keyTerms: [
        { term: 'In-Memory Cache (Redis)', definition: 'Super-fast memory storage that serves popular data in sub-millisecond speeds.' },
        { term: 'Cache Invalidation (TTL)', definition: 'Setting an expiration time (Time To Live) so data refreshes periodically.' }
      ],
      realWorldExample: 'CareerPath’s Diwali sale goes live at 12:00 AM. 100,000 customers load the Deals banner at the same moment.',
      whatYouWillDo: 'Select the optimal caching pattern to protect the database.',
      microExample: 'Check Redis cache first; if miss, query MongoDB, store in Redis for 60 seconds, and return.'
    },
    instruction: 'How should the CareerPath backend implement the "Cache-Aside" pattern for the top featured products endpoint?',
    options: [
      {
        id: 'opt-a',
        text: 'Check Redis first; if data exists (cache hit), return it immediately; if not (cache miss), query the database, save to Redis with a TTL, and return',
        isCorrect: true,
        explanation: 'Spot on! This is the standard Cache-Aside pattern. It delivers 99% of requests in <2ms while preventing database overload.',
        skillPoints: { 'Caching Architecture': 100, 'Performance Engineering': 95 }
      },
      {
        id: 'opt-b',
        text: 'Always write all customer credit cards into Redis without passwords',
        isCorrect: false,
        explanation: 'Never store plain payment details in unencrypted caches.',
        skillPoints: { 'Caching Architecture': 10 }
      },
      {
        id: 'opt-c',
        text: 'Delete the database and let Redis be the only permanent storage on Earth',
        isCorrect: false,
        explanation: 'Redis is primarily an in-memory cache, not a permanent relational or document datastore for core transactions.',
        skillPoints: { 'Caching Architecture': 10 }
      },
      {
        id: 'opt-d',
        text: 'Query the database 5 times in parallel for every single user to make sure the data is fresh',
        isCorrect: false,
        explanation: 'Querying 5 times will multiply database load by 500% and accelerate a crash.',
        skillPoints: { 'Caching Architecture': 10 }
      }
    ],
    hint: 'Think: Check fast memory first, fall back to database only when needed, and remember to save with an expiration time.',
    explanation: 'The Cache-Aside pattern minimizes database strain and maintains sub-millisecond response times during high-traffic surges.',
    skillsAssessed: ['Caching Architecture', 'Performance Engineering']
  },
  {
    id: 'sd-l3-q3',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 3,
    title: 'Database Indexing: Optimizing Slow Search',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Without an index, finding a product in 2 million rows requires scanning every single document (Table Scan). An index is like an alphabetized book index.',
      keyTerms: [
        { term: 'B-Tree Index', definition: 'A data structure that allows logarithmic O(log N) searches instead of O(N) full scans.' },
        { term: 'Compound Index', definition: 'An index created on multiple fields (e.g., category + price).' }
      ],
      realWorldExample: 'CareerPath customers filter products by category="electronics" and sort by price ascending. The query takes 4.2 seconds.',
      whatYouWillDo: 'Identify the Mongoose index definition that speeds up this query to under 15 milliseconds.',
      microExample: 'productSchema.index({ category: 1, price: 1 });'
    },
    instruction: 'Which index definition in Mongoose will optimize queries that filter by "category" and sort by "price"?',
    options: [
      {
        id: 'opt-a',
        text: 'productSchema.index({ category: 1, price: 1 });',
        isCorrect: true,
        explanation: 'Correct! A compound index on { category: 1, price: 1 } satisfies both the equality filter on category and the range/sort on price.',
        skillPoints: { 'Database Optimization': 100, 'Indexing': 95 }
      },
      {
        id: 'opt-b',
        text: 'productSchema.index({ randomString: -1 });',
        isCorrect: false,
        explanation: 'Indexing an unrelated field provides zero performance benefit to category and price queries.',
        skillPoints: { 'Database Optimization': 10 }
      },
      {
        id: 'opt-c',
        text: 'productSchema.dropAllIndexes();',
        isCorrect: false,
        explanation: 'Dropping all indexes makes queries even slower by forcing full collection scans.',
        skillPoints: { 'Database Optimization': 10 }
      },
      {
        id: 'opt-d',
        text: 'Indexes are not supported in modern databases',
        isCorrect: false,
        explanation: 'Indexes are fundamental to relational and NoSQL databases alike.',
        skillPoints: { 'Database Optimization': 10 }
      }
    ],
    hint: 'A compound index contains both fields used in the filter and sort.',
    explanation: 'Compound indexes ordered by filter equality fields followed by sort fields allow the database to locate matching documents instantly.',
    skillsAssessed: ['Database Optimization', 'Indexing']
  },
  {
    id: 'sd-l3-q4',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 4,
    title: 'Workplace Decision: Blue-Green Zero-Downtime Deployment',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'When deploying a new software update to CareerPath, you cannot take the website down and lose thousands of dollars in active purchases.',
      keyTerms: [
        { term: 'Blue-Green Deployment', definition: 'Maintaining two identical production environments (Blue and Green) and flipping traffic over instantly via the load balancer.' },
        { term: 'Rollback', definition: 'Instantly reverting traffic to the previous healthy version if errors spike.' }
      ],
      realWorldExample: 'CareerPath is releasing a new checkout engine at 2:00 PM on a Tuesday while 10,000 customers are shopping.',
      whatYouWillDo: 'Choose the industry standard deployment strategy to prevent downtime and customer cart abandonment.',
      microExample: 'Deploy to Green environment -> run health checks -> switch router from Blue to Green.'
    },
    instruction: 'How should the engineering team deploy a major backend upgrade to CareerPath without causing downtime for active shoppers?',
    options: [
      {
        id: 'opt-a',
        text: 'Use Blue-Green deployment: spin up the new version on an idle environment, run smoke tests, then switch the router/load balancer instantly',
        isCorrect: true,
        explanation: 'Excellent! Blue-Green deployment enables zero downtime and allows instantaneous rollback if any anomalies or errors occur.',
        skillPoints: { 'DevOps & Deployment': 100, 'High Availability': 95 }
      },
      {
        id: 'opt-b',
        text: 'Shut down all servers for 4 hours and put up a "Under Maintenance" sign',
        isCorrect: false,
        explanation: 'Shutting down e-commerce stores results in massive revenue loss and frustrates customers.',
        skillPoints: { 'DevOps & Deployment': 15 }
      },
      {
        id: 'opt-c',
        text: 'SSH into the live production server and edit code files directly while users are buying products',
        isCorrect: false,
        explanation: 'Editing production files directly ("cowboy coding") causes race conditions, syntax breaks, and catastrophic outages.',
        skillPoints: { 'DevOps & Deployment': 10 }
      },
      {
        id: 'opt-d',
        text: 'Only release updates once every 5 years to avoid deployments altogether',
        isCorrect: false,
        explanation: 'Infrequent deployments increase risk and prevent rapid bug fixes and feature releases.',
        skillPoints: { 'DevOps & Deployment': 10 }
      }
    ],
    hint: 'Which modern deployment strategy uses two parallel environments to achieve instant cutover with zero downtime?',
    explanation: 'Blue-Green and Canary deployments enable continuous delivery without interrupting active user sessions.',
    skillsAssessed: ['DevOps & Deployment', 'High Availability']
  },
  {
    id: 'sd-l3-q5',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 5,
    title: 'Testing: Unit Testing an Order Discount Function',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Automated tests run every time code is written to prove features work and prevent regression bugs.',
      keyTerms: [
        { term: 'Unit Test', definition: 'Testing an isolated function with various inputs to verify it returns expected outputs.' },
        { term: 'Edge Case', definition: 'Unusual inputs, such as negative numbers, zero, or extremely high quantities.' }
      ],
      realWorldExample: 'A function calculates a 10% discount. What happens if an order total is 0 or negative?',
      whatYouWillDo: 'Identify the testing framework assertion that verifies discount calculations.',
      microExample: 'expect(calculateDiscount(1000, 0.1)).toBe(100);'
    },
    instruction: 'Which test assertion written in Jest/Vitest correctly verifies that applying a 10% discount on a ₹2,000 cart results in a ₹200 discount?',
    options: [
      {
        id: 'opt-a',
        text: 'expect(calculateDiscount(2000, 0.10)).toBe(200);',
        isCorrect: true,
        explanation: 'Correct! The standard test assertion syntax in Jest/Vitest is expect(received).toBe(expected).',
        skillPoints: { 'Automated Testing': 100, 'Quality Assurance': 90 }
      },
      {
        id: 'opt-b',
        text: 'assert.hopeThat(calculateDiscount == 200);',
        isCorrect: false,
        explanation: '"hopeThat" is not a testing library matcher.',
        skillPoints: { 'Automated Testing': 15 }
      },
      {
        id: 'opt-c',
        text: 'console.log("Looks good to me!");',
        isCorrect: false,
        explanation: 'Logging a string to the console does not verify calculations or fail CI/CD build pipelines when bugs occur.',
        skillPoints: { 'Automated Testing': 15 }
      },
      {
        id: 'opt-d',
        text: 'throw new Error("Always fail the test");',
        isCorrect: false,
        explanation: 'Always throwing an error prevents tests from passing even when code is working.',
        skillPoints: { 'Automated Testing': 10 }
      }
    ],
    hint: 'Look for standard Jest/Vitest assertion: expect(...).toBe(...)',
    explanation: 'Unit tests with assertions like expect().toBe() give engineering teams the confidence to refactor code without fear of regressions.',
    skillsAssessed: ['Automated Testing', 'Quality Assurance']
  },
  {
    id: 'sd-l3-q6',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 6,
    title: 'Multiple Select: Defending Against SQL/NoSQL Injection',
    type: 'multi-select',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Injection attacks happen when untrusted customer inputs are concatenated directly into database query commands.',
      keyTerms: [
        { term: 'NoSQL Injection', definition: 'Injecting MongoDB operator objects like {"$gt": ""} to bypass passwords.' },
        { term: 'Parameterized Queries', definition: 'Passing parameters separately from query structure so input is treated strictly as data, not code.' }
      ],
      realWorldExample: 'A hacker inputs a malicious username string in an attempt to log in as admin without knowing the password.',
      whatYouWillDo: 'Select TWO engineering practices that eliminate database injection vulnerabilities.',
      microExample: 'Use parameterized queries / Mongoose schemas + sanitize inputs.'
    },
    instruction: 'Which TWO best practices effectively defend CareerPath APIs against injection attacks? (Select 2)',
    options: [
      {
        id: 'opt-a',
        text: 'Use parameterized queries or ORM/ODM sanitization (e.g., Mongoose typed schemas) instead of concatenating raw strings',
        isCorrect: true,
        explanation: 'Correct! Typed schemas and parameterized queries treat input strictly as data, preventing it from altering query execution logic.',
        skillPoints: { 'Cybersecurity': 50, 'Secure Coding': 50 }
      },
      {
        id: 'opt-b',
        text: 'Sanitize incoming request bodies with express-mongo-sanitize to strip illegal $ and . operators',
        isCorrect: true,
        explanation: 'Correct! Stripping dollar-sign operators prevents attackers from sending NoSQL query selectors in place of string values.',
        skillPoints: { 'Cybersecurity': 50, 'Backend Hardening': 50 }
      },
      {
        id: 'opt-c',
        text: 'Concatenate user text directly: `SELECT * FROM users WHERE user = "${req.body.user}"`',
        isCorrect: false,
        explanation: 'String concatenation is the number one cause of classic injection vulnerabilities!',
        skillPoints: { 'Cybersecurity': 0 }
      },
      {
        id: 'opt-d',
        text: 'Disable all passwords on the website so nobody needs to inject anything',
        isCorrect: false,
        explanation: 'Removing authentication allows anyone to access every customer account.',
        skillPoints: { 'Cybersecurity': 0 }
      }
    ],
    hint: 'Look for typed ORM/ODM parameterization and stripping dangerous operators ($ and .).',
    explanation: 'Parameterized queries and middleware like express-mongo-sanitize neutralize injection attacks by ensuring user input cannot manipulate database commands.',
    skillsAssessed: ['Cybersecurity', 'Secure Coding']
  },
  {
    id: 'sd-l3-q7',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 7,
    title: 'Matching: Microservices vs Monolith Architecture',
    type: 'matching',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Software architecture dictates how different pieces of a large e-commerce platform are built and scaled.',
      keyTerms: [
        { term: 'Monolith', definition: 'Single unified application where all services share the same codebase and memory.' },
        { term: 'Microservices', definition: 'Separate, independently deployable services communicating over APIs or message queues.' }
      ],
      realWorldExample: 'CareerPath’s payment service can scale up 20 instances during Black Friday while the customer review service stays small.',
      whatYouWillDo: 'Match architectural patterns to their core operational trade-off.',
      microExample: 'Monolith = simple to start; Microservices = independent scaling.'
    },
    instruction: 'Match each architectural approach with its primary real-world characteristic in CareerPath:',
    matchingPairs: [
      { id: 'm1', left: 'Monolithic Architecture', right: 'Simpler deployment and debugging, but entire app must be deployed together' },
      { id: 'm2', left: 'Microservices Architecture', right: 'Allows payment service to scale independently, but adds network complexity' },
      { id: 'm3', left: 'Event-Driven (RabbitMQ/Kafka)', right: 'Decouples order creation from sending invoice emails asynchronously' }
    ],
    hint: 'Think about deployment simplicity versus independent service scalability.',
    explanation: 'Monoliths are great for early velocity; microservices and event queues excel when independent domain scaling is required.',
    skillsAssessed: ['System Architecture', 'Scalability']
  },
  {
    id: 'sd-l3-q8',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 8,
    title: 'Arranging Steps: Resolving a Live Production Outage',
    type: 'ordering',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'When an unexpected bug causes orders to fail in production, developers must follow a disciplined Incident Response procedure.',
      keyTerms: [
        { term: 'Incident Response', definition: 'The structured protocol for triaging, mitigating, and documenting high-severity outages.' },
        { term: 'Post-Mortem', definition: 'A blameless engineering review to understand root cause and prevent recurrence.' }
      ],
      realWorldExample: 'At 11:30 AM, payment gateway webhooks begin throwing 500 errors. Customers cannot complete checkout.',
      whatYouWillDo: 'Order the incident response steps from initial detection to long-term prevention.',
      microExample: 'Acknowledge -> Mitigate/Rollback -> Root Cause Fix -> Post-Mortem.'
    },
    instruction: 'Arrange the industry-standard Incident Response steps in chronological order during a critical CareerPath checkout outage:',
    orderingItems: [
      { id: 'step-1', text: 'Triage & Acknowledge: Confirm the alert, open an incident bridge, and notify customer support', correctOrder: 1 },
      { id: 'step-2', text: 'Mitigate: Roll back the recent faulty release to immediately restore order processing for customers', correctOrder: 2 },
      { id: 'step-3', text: 'Investigate & Patch: Reproduce the bug in staging, write an automated test, and prepare a verified fix', correctOrder: 3 },
      { id: 'step-4', text: 'Blameless Post-Mortem: Document what failed, why monitoring missed it, and assign preventive action items', correctOrder: 4 }
    ],
    hint: 'Customer relief (mitigation/rollback) always comes before deep investigation, and post-mortem is the final learning step.',
    explanation: 'Prioritizing mitigation (e.g., rolling back to the last known good build) stops customer financial damage immediately while the fix is engineered safely.',
    skillsAssessed: ['Incident Management', 'Site Reliability Engineering']
  },
  {
    id: 'sd-l3-q9',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 9,
    title: 'Workplace Decision: Refactoring vs Feature Delivery',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'Engineers balance writing clean, maintainable code with meeting business deadlines for marketing and sales campaigns.',
      keyTerms: [
        { term: 'Technical Debt', definition: 'The future cost incurred by taking shortcuts today instead of implementing a robust solution.' },
        { term: 'Pragmatic Engineering', definition: 'Delivering business value on time while scheduling dedicated refactoring sprints.' }
      ],
      realWorldExample: 'The marketing team is launching the Diwali sale in 48 hours. The checkout codebase has messy legacy code.',
      whatYouWillDo: 'Choose the best workplace decision to protect business revenue without wrecking code stability.',
      microExample: 'Do minimal surgical fixes for the launch, ensure tests pass, and schedule refactoring after the sale peak.'
    },
    instruction: 'CareerPath’s Mega Diwali Sale launches in 48 hours. You notice the shopping cart code is messy and you want to completely rewrite it in a new framework. What should you do?',
    options: [
      {
        id: 'opt-a',
        text: 'Do not rewrite the architecture 48 hours before the biggest revenue event of the year; make only critical targeted fixes, test thoroughly, and schedule the refactoring for after the sale',
        isCorrect: true,
        explanation: 'Spot on! Rewriting core transaction code on the eve of a major sale introduces enormous risk of bugs and downtime. Pragmatic engineers prioritize business stability.',
        skillPoints: { 'Engineering Leadership': 100, 'Risk Management': 95 }
      },
      {
        id: 'opt-b',
        text: 'Delete the entire cart and rewrite it overnight without telling anyone',
        isCorrect: false,
        explanation: 'A rushed overnight rewrite without QA testing before a major sale is a recipe for catastrophic failure.',
        skillPoints: { 'Engineering Leadership': 10 }
      },
      {
        id: 'opt-c',
        text: 'Cancel the company’s Diwali sale and tell marketing that code purity comes before business revenue',
        isCorrect: false,
        explanation: 'Software exists to support the business and customers. Canceling major corporate revenue events over code aesthetics is unacceptable.',
        skillPoints: { 'Engineering Leadership': 10 }
      },
      {
        id: 'opt-d',
        text: 'Quit immediately because messy code is not allowed',
        isCorrect: false,
        explanation: 'All real-world production codebases have technical debt that must be managed responsibly.',
        skillPoints: { 'Engineering Leadership': 10 }
      }
    ],
    hint: 'Consider the business risk of changing core checkout code right before the busiest shopping day of the year.',
    explanation: 'Mature engineers understand timing and risk: stabilize and monitor during high-stakes commercial events, refactor during low-risk windows.',
    skillsAssessed: ['Engineering Leadership', 'Risk Management']
  },
  {
    id: 'sd-l3-q10',
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 10,
    title: 'Numerical: Load Balancer Latency & Throughput',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'A single server can handle a certain number of concurrent requests. When traffic exceeds this, servers become sluggish and start dropping connections.',
      keyTerms: [
        { term: 'Throughput (RPS)', definition: 'Requests Per Second that a server can process.' },
        { term: 'Horizontal Scaling', definition: 'Adding more identical server instances behind a load balancer.' }
      ],
      realWorldExample: 'CareerPath anticipates 3,000 requests per second during peak flash sale hours. Each Node.js server instance can handle 500 requests per second comfortably.',
      whatYouWillDo: 'Calculate the minimum number of server instances required to handle the peak load.',
      microExample: 'Total RPS needed = 3,000. Capacity per server = 500. 3,000 / 500 = 6 servers.'
    },
    instruction: 'CareerPath expects peak traffic of 3,000 requests per second during flash sales. If each container instance can comfortably handle 500 requests per second, what is the minimum number of instances the auto-scaler must run behind the load balancer?',
    options: [
      {
        id: 'opt-a',
        text: '6 instances (3,000 RPS / 500 RPS per instance)',
        isCorrect: true,
        explanation: 'Correct! 3,000 total RPS divided by 500 RPS capacity per container equals 6 instances (in practice, engineers often add +1 or +2 for N+1 redundancy).',
        skillPoints: { 'Capacity Planning': 100, 'System Architecture': 95 }
      },
      {
        id: 'opt-b',
        text: '1 instance with a very big mouse pad',
        isCorrect: false,
        explanation: 'Hardware accessories do not increase Node.js single-threaded event loop capacity.',
        skillPoints: { 'Capacity Planning': 10 }
      },
      {
        id: 'opt-c',
        text: '500 instances',
        isCorrect: false,
        explanation: '500 instances would provide capacity for 250,000 RPS, resulting in massive unnecessary cloud billing expenses.',
        skillPoints: { 'Capacity Planning': 20 }
      },
      {
        id: 'opt-d',
        text: '0 instances because cloud is magical and requires no servers',
        isCorrect: false,
        explanation: 'All cloud applications run on physical servers and containers somewhere.',
        skillPoints: { 'Capacity Planning': 10 }
      }
    ],
    hint: 'Divide the total expected RPS (3,000) by the capacity of one instance (500).',
    explanation: 'Capacity planning matches container instance counts to anticipated user traffic to guarantee uptime while keeping cloud hosting costs optimal.',
    skillsAssessed: ['Capacity Planning', 'System Architecture']
  }
];
