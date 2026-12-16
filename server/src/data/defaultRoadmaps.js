export const defaultRoadmaps = {
  'data-analyst': {
    careerId: 'data-analyst',
    careerTitle: 'Data Analyst',
    description: 'A comprehensive, project-based mastery pathway from SQL foundations to executive business intelligence.',
    milestones: [
      {
        id: 'da-m1',
        title: 'Master SQL Foundations & Complex Joins',
        skill: 'SQL Querying',
        learningObjective: 'Write multi-table INNER/LEFT joins, window functions (ROW_NUMBER, RANK, LAG/LEAD), CTEs, and aggregated subqueries.',
        resource: {
          title: 'SQLBolt & Mode Analytics SQL School',
          url: 'https://sqlbolt.com',
          type: 'Interactive Tutorial',
          free: true
        },
        practiceActivity: 'Solve 15 real-world e-commerce sales queries analyzing cohort retention and monthly recurring revenue.',
        estimatedEffort: '12 hours',
        completed: false
      },
      {
        id: 'da-m2',
        title: 'Exploratory Data Analysis with Python & Pandas',
        skill: 'Data Analysis & Metrics',
        learningObjective: 'Clean missing data, handle datetime parsing, compute standard deviation/correlations, and spot statistical anomalies.',
        resource: {
          title: 'Kaggle: Pandas & Data Cleaning Micro-Courses',
          url: 'https://www.kaggle.com/learn/pandas',
          type: 'Hands-on Course',
          free: true
        },
        practiceActivity: 'Analyze a public Kaggle dataset (e.g., Airbnb listings or Superstore Sales) and write a 5-point data hygiene report.',
        estimatedEffort: '16 hours',
        completed: false
      },
      {
        id: 'da-m3',
        title: 'Executive Dashboards & Visual Storytelling',
        skill: 'Data Visualization & Storytelling',
        learningObjective: 'Choose optimal chart types, reduce visual clutter, and build interactive KPI drill-downs in Tableau or PowerBI.',
        resource: {
          title: 'Storytelling with Data Video Series & Guides',
          url: 'https://www.storytellingwithdata.com/blog',
          type: 'Design Guides',
          free: true
        },
        practiceActivity: 'Create a 3-tab executive dashboard illustrating regional sales trends and logistics fulfillment metrics.',
        estimatedEffort: '14 hours',
        completed: false
      },
      {
        id: 'da-m4',
        title: 'Root Cause Analysis & Business Recommendation Capstone',
        skill: 'Critical Thinking & Root Cause Analysis',
        learningObjective: 'Translate quantitative metric shifts into structured business hypotheses and financial impact models.',
        resource: {
          title: 'McKinsey Problem Solving Frameworks Guide',
          url: 'https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights',
          type: 'Framework Articles',
          free: true
        },
        practiceActivity: 'Write a 2-page executive memo diagnosing a hypothetical 25% revenue leak with 3 prioritized operational solutions.',
        estimatedEffort: '10 hours',
        completed: false
      }
    ]
  },
  'ui-ux-designer': {
    careerId: 'ui-ux-designer',
    careerTitle: 'UI/UX Designer',
    description: 'Human-centered product design roadmap from heuristic auditing and wireframing to production design systems.',
    milestones: [
      {
        id: 'ux-m1',
        title: 'Jakob Nielsen’s 10 Usability Heuristics & User Research',
        skill: 'Heuristic Evaluation & Usability',
        learningObjective: 'Identify usability breakdowns, cognitive friction, and system visibility gaps in web and mobile applications.',
        resource: {
          title: 'NN/g 10 Usability Heuristics for User Interface Design',
          url: 'https://www.nngroup.com/articles/ten-usability-heuristics',
          type: 'Reference Guide',
          free: true
        },
        practiceActivity: 'Perform a heuristic audit of a poorly rated mobile checkout app and record 5 high-severity findings with screenshots.',
        estimatedEffort: '10 hours',
        completed: false
      },
      {
        id: 'ux-m2',
        title: 'Figma Component Systems & Auto Layout Mastery',
        skill: 'Wireframing & Prototyping (Figma)',
        learningObjective: 'Build responsive components with Auto Layout 5.0, variables, design tokens, and interactive micro-animations.',
        resource: {
          title: 'Official Figma YouTube Tutorials & Community Files',
          url: 'https://help.figma.com/hc/en-us/categories/360002051613-Figma-Design',
          type: 'Video Tutorials',
          free: true
        },
        practiceActivity: 'Design a responsive 3-step checkout component system with mobile and desktop breakpoint variants.',
        estimatedEffort: '18 hours',
        completed: false
      },
      {
        id: 'ux-m3',
        title: 'Accessibility & WCAG 2.2 Compliance Standards',
        skill: 'Visual Hierarchy & Typography',
        learningObjective: 'Implement compliant contrast ratios, accessible form labels, keyboard navigation focus indicators, and screen reader markup.',
        resource: {
          title: 'W3C Web Accessibility Initiative (WAI) Tutorials',
          url: 'https://www.w3.org/WAI/tutorials/forms/',
          type: 'Standard Documentation',
          free: true
        },
        practiceActivity: 'Audit form error handling across 4 major e-commerce websites and redesign one with full WCAG AA color/icon parity.',
        estimatedEffort: '8 hours',
        completed: false
      },
      {
        id: 'ux-m4',
        title: 'End-to-End Case Study & Usability Testing Capstone',
        skill: 'User Empathy & Research',
        learningObjective: 'Formulate test scripts, record user task completion times, and synthesize findings into an impactful portfolio case study.',
        resource: {
          title: 'UX Design Institute Portfolio Best Practices',
          url: 'https://www.uxdesigninstitute.com/blog/ux-case-study',
          type: 'Case Study Guide',
          free: true
        },
        practiceActivity: 'Conduct 3 recorded usability test sessions on your redesigned prototype and document the iteration insights.',
        estimatedEffort: '16 hours',
        completed: false
      }
    ]
  },
  'software-developer': {
    careerId: 'software-developer',
    careerTitle: 'Software Developer',
    description: 'Systematic engineering pathway covering algorithms, clean architecture, defensive debugging, and automated testing.',
    milestones: [
      {
        id: 'dev-m1',
        title: 'Modern JavaScript & TypeScript Rigor',
        skill: 'JavaScript / TypeScript',
        learningObjective: 'Master asynchronous promises, closures, typing interfaces, strict null checks, and array transformation pipelines.',
        resource: {
          title: 'JavaScript.info — The Modern JavaScript Tutorial',
          url: 'https://javascript.info',
          type: 'Comprehensive Tutorial',
          free: true
        },
        practiceActivity: 'Refactor 5 legacy callback-heavy functions into clean TypeScript async/await functions with discriminated unions.',
        estimatedEffort: '14 hours',
        completed: false
      },
      {
        id: 'dev-m2',
        title: 'Data Structures, Boundary Conditions & Algorithm Complexity',
        skill: 'Data Structures & Algorithms',
        learningObjective: 'Analyze Big-O time and space complexity, boundary edge cases (off-by-one, underflow, empty inputs), and hash maps.',
        resource: {
          title: 'NeetCode 150 Core Practice Problems',
          url: 'https://neetcode.io/practice',
          type: 'Interactive Coding',
          free: true
        },
        practiceActivity: 'Solve 20 foundational problems on sliding windows, hash maps, and two-pointer algorithms with clean edge-case tests.',
        estimatedEffort: '20 hours',
        completed: false
      },
      {
        id: 'dev-m3',
        title: 'Unit Testing, TDD & Automated CI/CD Pipelines',
        skill: 'Debugging & Code Review',
        learningObjective: 'Write unit and integration tests using Vitest/Jest, mock external services, and ensure high test coverage.',
        resource: {
          title: 'Vitest Official Documentation & Testing Guides',
          url: 'https://vitest.dev',
          type: 'Framework Documentation',
          free: true
        },
        practiceActivity: 'Write a comprehensive test suite for a shopping cart calculation engine covering all discount and boundary edge cases.',
        estimatedEffort: '12 hours',
        completed: false
      },
      {
        id: 'dev-m4',
        title: 'Production RESTful API & Database Architecture',
        skill: 'REST APIs & Backend Architecture',
        learningObjective: 'Design scalable Express/Node.js REST APIs with JWT security, schema validation, rate-limiting, and MongoDB queries.',
        resource: {
          title: 'The Odin Project: NodeJS Course',
          url: 'https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs',
          type: 'Curriculum',
          free: true
        },
        practiceActivity: 'Build a production-grade CRUD microservice with token auth, centralized error handling, and Docker containerization.',
        estimatedEffort: '18 hours',
        completed: false
      }
    ]
  }
};
