// ============================================================================
// CAREERPATH QUESTION BANK: PROJECT COORDINATOR (30 Questions: 10 Easy, 10 Medium, 10 Hard)
// Fictional E-Commerce Company: CareerPath
// ============================================================================

export const projectCoordinatorQuestions = [
  // --------------------------------------------------------------------------
  // LEVEL 1: EASY (BEGINNER) - 10 QUESTIONS
  // Focus: Project fundamentals, Kanban boards, Daily Standups, task dependencies
  // --------------------------------------------------------------------------
  {
    id: 'pc-l1-q1',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 1,
    title: 'The Role of a Project Coordinator',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Project Coordinators are the conductors of the company orchestra. They organize tasks, track deadlines, unblock teammates, and ensure goals are completed on time.',
      keyTerms: [
        { term: 'Project Coordinator', definition: 'The professional responsible for organizing schedules, facilitating team communication, and tracking task milestones.' },
        { term: 'Milestone', definition: 'A major progress marker or checkpoint in a project timeline (e.g. "Checkout Design Complete").' }
      ],
      realWorldExample: 'CareerPath is launching a major Diwali Mega Sale in 3 weeks involving Designers, Developers, Data Analysts, and Marketers.',
      whatYouWillDo: 'Identify the core responsibility of the Project Coordinator on this project.',
      microExample: 'Conductor keeps the violinists, drummers, and brass players in perfect sync.'
    },
    instruction: 'What is the primary responsibility of the Project Coordinator during CareerPath\'s Diwali sale preparation?',
    options: [
      {
        id: 'opt-a',
        text: 'Facilitating cross-team collaboration, tracking milestones, removing blockers, and keeping the project on schedule and within budget',
        isCorrect: true,
        explanation: 'Correct! Project Coordinators ensure teams stay aligned, communicate smoothly, and hit deadlines without getting stuck.',
        skillPoints: { 'Project Management': 100, 'Team Alignment': 95 }
      },
      {
        id: 'opt-b',
        text: 'Personally writing all 50,000 lines of backend Java code while everyone else takes a nap',
        isCorrect: false,
        explanation: 'Software Developers write code; Coordinators facilitate and track delivery.',
        skillPoints: { 'Project Management': 15 }
      },
      {
        id: 'opt-c',
        text: 'Sweeping the floor at the logistics warehouse',
        isCorrect: false,
        explanation: 'Facilities maintenance, not project management.',
        skillPoints: { 'Project Management': 5 }
      },
      {
        id: 'opt-d',
        text: 'Guessing random dates and changing deadlines every 10 minutes without telling anyone',
        isCorrect: false,
        explanation: 'Chaotic behavior that damages project execution.',
        skillPoints: { 'Project Management': 5 }
      }
    ],
    hint: 'Think about team alignment, scheduling, tracking milestones, and resolving blockers.',
    explanation: 'Project Coordinators enable high-performing teams by creating clarity, managing timelines, and maintaining transparent status updates.',
    skillsAssessed: ['Project Management', 'Team Alignment']
  },
  {
    id: 'pc-l1-q2',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 2,
    title: 'The Kanban Board: Workflow Columns',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Kanban boards (like Trello or Jira) visualize work as cards moving across vertical columns from left to right as work progresses.',
      keyTerms: [
        { term: 'Kanban Board', definition: 'A visual task management tool that shows work stages across columns.' },
        { term: 'WIP (Work In Progress)', definition: 'Tasks currently actively being worked on by team members.' }
      ],
      realWorldExample: 'CareerPath tracks 30 tasks for the checkout redesign on a digital Kanban board.',
      whatYouWillDo: 'Identify the standard 4 columns of a Kanban board from start to finish.',
      microExample: 'Backlog (To Do) -> In Progress -> In Review -> Done.'
    },
    instruction: 'What is the standard, logical progression of columns on a team Kanban board as a task moves toward completion?',
    options: [
      {
        id: 'opt-a',
        text: 'To Do (Backlog) ➔ In Progress ➔ In Review / Testing ➔ Done',
        isCorrect: true,
        explanation: 'Spot on! This four-column flow represents the classic Agile Kanban pipeline: tasks are planned, executed, verified, and delivered.',
        skillPoints: { 'Kanban Methodology': 100, 'Workflow Visualization': 95 }
      },
      {
        id: 'opt-b',
        text: 'Done ➔ In Progress ➔ To Do ➔ Cancelled',
        isCorrect: false,
        explanation: 'Reverse order: tasks are completed at the end, not the beginning.',
        skillPoints: { 'Kanban Methodology': 15 }
      },
      {
        id: 'opt-c',
        text: 'Secret Column ➔ Mystery Column ➔ Hidden Column',
        isCorrect: false,
        explanation: 'Kanban requires radical transparency, not hidden mystery columns.',
        skillPoints: { 'Kanban Methodology': 5 }
      },
      {
        id: 'opt-d',
        text: 'Delete Everything ➔ Run Away ➔ Panic',
        isCorrect: false,
        explanation: 'Completely unhelpful.',
        skillPoints: { 'Kanban Methodology': 5 }
      }
    ],
    hint: 'Think about where tasks start (To Do) and where they end up once verified (Done).',
    explanation: 'Kanban boards provide instant visual status for all stakeholders and prevent work from getting lost.',
    skillsAssessed: ['Kanban Methodology', 'Workflow Visualization']
  },
  {
    id: 'pc-l1-q3',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 3,
    title: 'The Daily Standup Meeting (The 3 Questions)',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'The Daily Standup is a short 15-minute morning check-in where teammates stand up (to keep it brief) and share quick status updates.',
      keyTerms: [
        { term: 'Daily Standup / Scrum', definition: 'A 15-minute recurring meeting to synchronize team activities and flag blockers.' },
        { term: 'Blocker / Impediment', definition: 'Anything preventing a team member from making progress on their assigned task.' }
      ],
      realWorldExample: 'CareerPath’s 6-person checkout team meets every morning at 10:00 AM.',
      whatYouWillDo: 'Identify the three standard questions answered by every participant.',
      microExample: '1. What I did yesterday; 2. What I will do today; 3. Any blockers in my way.'
    },
    instruction: 'What are the three standard questions answered by each team member during a 15-minute Daily Standup meeting?',
    options: [
      {
        id: 'opt-a',
        text: '1. What did I complete yesterday? 2. What will I work on today? 3. Are there any blockers or impediments in my way?',
        isCorrect: true,
        explanation: 'Correct! These three questions keep updates laser-focused on progress and immediately surface impediments for the coordinator to remove.',
        skillPoints: { 'Agile Ceremonies': 100, 'Facilitation': 95 }
      },
      {
        id: 'opt-b',
        text: '1. What is my favorite movie? 2. Who is the best superhero? 3. Can we go home early?',
        isCorrect: false,
        explanation: 'Casual small talk does not align project deliverables.',
        skillPoints: { 'Agile Ceremonies': 10 }
      },
      {
        id: 'opt-c',
        text: '1. How much money do I want? 2. Who broke the coffee machine? 3. Why is Monday bad?',
        isCorrect: false,
        explanation: 'Irrelevant to daily sprint progress.',
        skillPoints: { 'Agile Ceremonies': 10 }
      },
      {
        id: 'opt-d',
        text: 'Nobody speaks; everyone stares at the floor in complete silence for 3 hours',
        isCorrect: false,
        explanation: 'Standups are active collaborative communication checkpoints.',
        skillPoints: { 'Agile Ceremonies': 5 }
      }
    ],
    hint: 'Think: Yesterday, Today, Blockers.',
    explanation: 'The three questions ensure accountability, peer transparency, and rapid blocker identification.',
    skillsAssessed: ['Agile Ceremonies', 'Facilitation']
  },
  {
    id: 'pc-l1-q4',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 4,
    title: 'Task Dependencies: Who Waits for Whom?',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Some tasks cannot begin until other tasks are finished. This relationship is called a Task Dependency.',
      keyTerms: [
        { term: 'Dependency', definition: 'A relationship where Task B requires the output or completion of Task A before it can start.' },
        { term: 'Finish-to-Start (FS)', definition: 'Task A must finish before Task B can start.' }
      ],
      realWorldExample: 'Developers cannot code the checkout screen until the UI/UX Designer delivers the final approved wireframe designs.',
      whatYouWillDo: 'Identify the blocking dependency in the feature launch flow.',
      microExample: 'Wireframe must be done BEFORE coding begins.'
    },
    instruction: 'The Software Developer needs to build the new "1-Click Checkout" button. Which task is a direct predecessor dependency that must be completed first?',
    options: [
      {
        id: 'opt-a',
        text: 'The UI/UX Designer must complete and deliver the approved button wireframe, states, and responsive layout specifications',
        isCorrect: true,
        explanation: 'Spot on! Developers cannot build the user interface until designers have specified what the button looks like, its states, and behavior.',
        skillPoints: { 'Dependency Management': 100, 'Cross-Team Coordination': 95 }
      },
      {
        id: 'opt-b',
        text: 'The warehouse janitor must wash the front windows of the corporate office',
        isCorrect: false,
        explanation: 'No dependency exists between office window cleaning and web code implementation.',
        skillPoints: { 'Dependency Management': 10 }
      },
      {
        id: 'opt-c',
        text: 'The marketing team must spend all ₹10 Lakhs of their budget on TV ads before code is written',
        isCorrect: false,
        explanation: 'Marketing runs ads after features are tested and ready, not before coding begins.',
        skillPoints: { 'Dependency Management': 15 }
      },
      {
        id: 'opt-d',
        text: 'All employees must buy a new laptop simultaneously',
        isCorrect: false,
        explanation: 'Irrelevant to feature dependencies.',
        skillPoints: { 'Dependency Management': 5 }
      }
    ],
    hint: 'What does a developer need in hand before they can write code for a visual screen?',
    explanation: 'Mapping Finish-to-Start dependencies prevents team members from waiting idly and eliminates rework.',
    skillsAssessed: ['Dependency Management', 'Cross-Team Coordination']
  },
  {
    id: 'pc-l1-q5',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 5,
    title: 'Match Project Methodologies to Characteristics',
    type: 'matching',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Organizations manage projects using different frameworks: traditional sequential (Waterfall) vs flexible iterative (Agile Scrum).',
      keyTerms: [
        { term: 'Waterfall', definition: 'Sequential phase-based model: plan everything upfront, build once, release at the very end.' },
        { term: 'Agile / Scrum', definition: 'Iterative model: build in 2-week sprints, adapt to changes, release value continuously.' }
      ],
      realWorldExample: 'CareerPath uses Agile sprints so it can rapidly adapt features based on customer feedback.',
      whatYouWillDo: 'Match each methodology to its primary characteristic.',
      microExample: 'Agile = 2-week sprints; Waterfall = rigid sequential phases.'
    },
    instruction: 'Match each project management approach with its defining characteristic:',
    matchingPairs: [
      { id: 'm1', left: 'Agile (Scrum)', right: 'Work is broken into 2-week iterative sprints with frequent customer feedback and flexibility' },
      { id: 'm2', left: 'Waterfall', right: 'Sequential linear phases (Requirements ➔ Design ➔ Build ➔ Test ➔ Release) with fixed upfront scope' },
      { id: 'm3', left: 'Kanban', right: 'Continuous flow system limiting Work In Progress (WIP) without fixed timeboxed sprint deadlines' }
    ],
    hint: 'Agile uses 2-week sprints; Waterfall is rigid and linear; Kanban focuses on continuous flow with WIP limits.',
    explanation: 'Modern e-commerce and software teams predominantly use Agile and Kanban to adapt rapidly to market conditions.',
    skillsAssessed: ['Methodology Literacy', 'Agile Frameworks']
  },
  {
    id: 'pc-l1-q6',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 6,
    title: 'True or False: The Project Triangle Trade-Off',
    type: 'true-false',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'The Project Management Iron Triangle consists of Scope (features), Time (deadline), and Cost/Resources (team size/budget).',
      keyTerms: [
        { term: 'Iron Triangle', definition: 'You cannot change Scope without affecting Time or Cost, unless Quality suffers.' }
      ],
      realWorldExample: 'The CEO demands adding 50 new features to the Diwali sale with zero extra budget and zero deadline extension.',
      whatYouWillDo: 'Evaluate whether you can infinitely expand scope without affecting time, cost, or quality.',
      microExample: 'More features = Need more time OR more people/money OR reduced quality.'
    },
    instruction: 'Statement: "A project team can double the number of features (Scope) on a tight deadline without needing more time, extra budget, or sacrificing software quality."',
    options: [
      {
        id: 'opt-true',
        text: 'True',
        isCorrect: false,
        explanation: 'False! The Iron Triangle dictates that expanding scope without extra time or budget forces teams to cut quality, leading to buggy software and burnout.',
        skillPoints: { 'Project Governance': 10 }
      },
      {
        id: 'opt-false',
        text: 'False',
        isCorrect: true,
        explanation: 'Correct! In project management, Scope, Time, and Cost are constrained together. Changing one necessitates adjusting the others to protect quality.',
        skillPoints: { 'Project Governance': 100, 'Iron Triangle': 95 }
      }
    ],
    hint: 'If you double the work, can you still finish in the exact same time without more people or cutting corners?',
    explanation: 'Understanding the Iron Triangle enables coordinators to negotiate realistic expectations with demanding executive stakeholders.',
    skillsAssessed: ['Project Governance', 'Iron Triangle']
  },
  {
    id: 'pc-l1-q7',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 7,
    title: 'Unblocking Teammates: Removing Roadblocks',
    type: 'single-choice',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'One of a coordinator\'s highest-value jobs is removing friction so specialized engineers and designers can focus on their craft.',
      keyTerms: [
        { term: 'Impediment Removal', definition: 'Actively solving administrative, access, or communication hurdles that stall team members.' }
      ],
      realWorldExample: 'During morning standup, the Lead Developer says: "I cannot test the payment gateway because I haven\'t received API credentials from the bank partner."',
      whatYouWillDo: 'Take immediate action as the Project Coordinator to unblock the developer.',
      microExample: 'Coordinator contacts the bank manager, escalates priority, and secures the test credentials.'
    },
    instruction: 'During standup, your developer reports they are blocked because they lack test API keys from the external payment gateway. What should the Project Coordinator do?',
    options: [
      {
        id: 'opt-a',
        text: 'Take immediate ownership of the blocker: contact the partner integration manager, escalate the credential request, and provide the developer with an ETA today',
        isCorrect: true,
        explanation: 'Spot on! Coordinators take ownership of administrative and vendor blockers so technical teammates can remain focused on building.',
        skillPoints: { 'Blocker Resolution': 100, 'Proactive Leadership': 95 }
      },
      {
        id: 'opt-b',
        text: 'Tell the developer to write their own credit card network from scratch over the weekend',
        isCorrect: false,
        explanation: 'Building an entire global banking network over the weekend is impossible and inappropriate.',
        skillPoints: { 'Blocker Resolution': 10 }
      },
      {
        id: 'opt-c',
        text: 'Ignore the comment and immediately change the subject to the weather',
        isCorrect: false,
        explanation: 'Ignoring blockers leads to missed deadlines and project delays.',
        skillPoints: { 'Blocker Resolution': 5 }
      },
      {
        id: 'opt-d',
        text: 'Blame the developer for not having magical psychic powers',
        isCorrect: false,
        explanation: 'Unprofessional hostility damages team psychological safety.',
        skillPoints: { 'Blocker Resolution': 5 }
      }
    ],
    hint: 'A coordinator\'s job is to take ownership of administrative and partner blockers to keep the team moving.',
    explanation: 'Proactive blocker removal protects developer velocity and prevents small delays from cascading into project crises.',
    skillsAssessed: ['Blocker Resolution', 'Proactive Leadership']
  },
  {
    id: 'pc-l1-q8',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 8,
    title: 'Ordering: The Cross-Functional CareerPath Feature Launch',
    type: 'ordering',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Launching a new e-commerce feature connects all five careers at CareerPath in a synchronized business workflow.',
      keyTerms: [
        { term: 'Cross-Functional Team', definition: 'A team containing all specialized roles (Coordinator, Designer, Developer, Analyst, Marketer) required to ship a feature.' }
      ],
      realWorldExample: 'CareerPath launches a "1-Click Diwali Gift Box Checkout" feature.',
      whatYouWillDo: 'Order the chronological steps across all five careers from initial planning to promotion.',
      microExample: 'Coordinator plans -> Designer prototypes -> Developer builds -> Analyst checks -> Marketer promotes.'
    },
    instruction: 'Arrange these five cross-functional steps in the chronological order of how the CareerPath feature is built and launched:',
    orderingItems: [
      { id: 'f1', text: 'Project Coordinator defines the sprint plan, task backlog, deadlines, and milestone schedule', correctOrder: 1 },
      { id: 'f2', text: 'UI/UX Designer creates interactive wireframes and prototypes for the customer gift checkout flow', correctOrder: 2 },
      { id: 'f3', text: 'Software Developer writes the frontend React components and connects the backend order API', correctOrder: 3 },
      { id: 'f4', text: 'Data Analyst verifies telemetry tracking, test orders, and ensures analytics dashboards record sales data accurately', correctOrder: 4 },
      { id: 'f5', text: 'Digital Marketer launches the ad campaigns, social reels, and promotional emails to drive shopper traffic', correctOrder: 5 }
    ],
    hint: 'Planning comes first (Coordinator), followed by Design, Development, Data testing, and finally Marketing launch.',
    explanation: 'This 5-phase connected workflow reflects how modern tech companies build, test, and market digital products.',
    skillsAssessed: ['Cross-Functional Workflow', 'Project Lifecycle']
  },
  {
    id: 'pc-l1-q9',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 9,
    title: 'Workplace Decision: Managing a Missed Deadline Alert',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'Delays happen in business. The worst thing you can do is hide a delay until the day of release. Transparent early communication allows teams to adapt.',
      keyTerms: [
        { term: 'Early Warning System', definition: 'Alerting stakeholders as soon as a delay is anticipated rather than waiting for the deadline.' }
      ],
      realWorldExample: 'A developer estimates that complex payment security testing will take 3 extra days, pushing completion past Friday.',
      whatYouWillDo: 'Decide how to communicate this delay to leadership on Tuesday morning.',
      microExample: 'Flag the risk early with 2 solution options (e.g. reduce minor scope or adjust release date).'
    },
    instruction: 'On Tuesday, your developer alerts you that payment testing will take 3 extra days, meaning Friday\'s deadline will be missed. How should the Project Coordinator handle this?',
    options: [
      {
        id: 'opt-a',
        text: 'Communicate proactively: notify the project sponsor immediately on Tuesday, explain the root cause, and present options (e.g. descoping a non-critical feature vs moving release to Monday)',
        isCorrect: true,
        explanation: 'Spot on! Transparent early warning gives leadership time to adjust marketing schedules and make informed trade-offs without crisis panic.',
        skillPoints: { 'Stakeholder Communication': 100, 'Risk Management': 95 }
      },
      {
        id: 'opt-b',
        text: 'Keep it a secret and pretend everything is fine until Friday 5:00 PM, then turn off your phone and run away',
        isCorrect: false,
        explanation: 'Hiding known delays destroys trust and turns a manageable adjustment into a full-blown corporate emergency.',
        skillPoints: { 'Stakeholder Communication': 10 }
      },
      {
        id: 'opt-c',
        text: 'Yell at the developer until they cry',
        isCorrect: false,
        explanation: 'Harassment and hostility destroy team psychological safety.',
        skillPoints: { 'Stakeholder Communication': 0 }
      },
      {
        id: 'opt-d',
        text: 'Tell the marketing team to double their ad spend right now',
        isCorrect: false,
        explanation: 'Promoting a broken, unreleased feature will cause massive customer backlash.',
        skillPoints: { 'Stakeholder Communication': 10 }
      }
    ],
    hint: 'Proactive communication on Tuesday is far better than a surprise failure on Friday.',
    explanation: 'No surprises: professional coordinators communicate risks early alongside practical solution alternatives.',
    skillsAssessed: ['Stakeholder Communication', 'Risk Management']
  },
  {
    id: 'pc-l1-q10',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'easy',
    levelNumber: 1,
    taskNumber: 10,
    title: 'Numerical: Calculating Sprint Velocity',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'In Agile, teams estimate task effort in "Story Points". Sprint Velocity is the total number of story points a team completes in a 2-week sprint.',
      keyTerms: [
        { term: 'Story Points', definition: 'A unit of estimation reflecting effort and complexity.' },
        { term: 'Sprint Velocity', definition: 'The average number of story points completed per sprint.' }
      ],
      realWorldExample: 'Over the last 3 sprints, CareerPath\'s team completed 30, 32, and 28 story points.',
      whatYouWillDo: 'Calculate the team’s average sprint velocity.',
      microExample: '(30 + 32 + 28) ÷ 3 = 90 ÷ 3 = 30 points per sprint.'
    },
    instruction: 'CareerPath\'s engineering team completed 30 points in Sprint 1, 32 points in Sprint 2, and 28 points in Sprint 3. What is their average Sprint Velocity?',
    options: [
      {
        id: 'opt-a',
        text: '30 points per sprint ((30 + 32 + 28) ÷ 3 = 90 ÷ 3 = 30)',
        isCorrect: true,
        explanation: 'Correct! Average velocity of 30 points per sprint allows the coordinator to forecast how much work the team can safely commit to in Sprint 4.',
        skillPoints: { 'Velocity Forecasting': 100, 'Agile Metrics': 95 }
      },
      {
        id: 'opt-b',
        text: '90 points per sprint',
        isCorrect: false,
        explanation: '90 is the total sum across all 3 sprints combined, not the per-sprint average.',
        skillPoints: { 'Velocity Forecasting': 20 }
      },
      {
        id: 'opt-c',
        text: '3 points per sprint',
        isCorrect: false,
        explanation: 'Math error.',
        skillPoints: { 'Velocity Forecasting': 15 }
      },
      {
        id: 'opt-d',
        text: 'Velocity cannot be measured with numbers',
        isCorrect: false,
        explanation: 'Velocity is a core quantitative metric in Scrum.',
        skillPoints: { 'Velocity Forecasting': 10 }
      }
    ],
    hint: 'Add the points from all 3 sprints (90) and divide by the number of sprints (3).',
    explanation: 'Historical velocity provides empirical evidence for sprint capacity planning, preventing teams from over-committing.',
    skillsAssessed: ['Velocity Forecasting', 'Agile Metrics']
  },

  // --------------------------------------------------------------------------
  // LEVEL 2: MEDIUM (INTERMEDIATE) - 10 QUESTIONS
  // Focus: Scope creep defense, Risk registers, Critical Path Method, Sprint Burndown
  // --------------------------------------------------------------------------
  {
    id: 'pc-l2-q1',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 1,
    title: 'Defending Against Scope Creep',
    type: 'single-choice',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Scope Creep happens when stakeholders keep adding "just one more small feature" to an active project without adding time or budget, eventually causing project collapse.',
      keyTerms: [
        { term: 'Scope Creep', definition: 'The uncontrolled expansion of project scope without adjustments to time, cost, and resources.' },
        { term: 'Backlog Grooming / Phase 2', definition: 'Capturing new feature ideas in the product backlog to build in the next release.' }
      ],
      realWorldExample: 'Midway through building the Diwali checkout, an executive asks to add a full cryptocurrency wallet and social gaming mini-game.',
      whatYouWillDo: 'Protect the critical launch deadline while treating the stakeholder respectfully.',
      microExample: 'Acknowledge the idea, document in backlog, schedule for Phase 2 post-launch.'
    },
    instruction: 'Three days before the scheduled feature freeze, a marketing stakeholder asks to add a cryptocurrency payment integration to the checkout. How should the coordinator respond?',
    options: [
      {
        id: 'opt-a',
        text: 'Acknowledge the idea positively, explain that adding it now introduces high risk of missing the Diwali launch date, document it in the Product Backlog, and schedule it for evaluation in Phase 2',
        isCorrect: true,
        explanation: 'Spot on! This protects the primary launch deadline while respecting stakeholder input through disciplined backlog management.',
        skillPoints: { 'Scope Management': 100, 'Stakeholder Diplomacy': 95 }
      },
      {
        id: 'opt-b',
        text: 'Immediately stop all current work and force developers to work 48 hours without sleep to build crypto payments',
        isCorrect: false,
        explanation: 'Causes burnout, breaks code stability, and guarantees a buggy launch.',
        skillPoints: { 'Scope Management': 10 }
      },
      {
        id: 'opt-c',
        text: 'Throw your keyboard out the window and shout insult words at the stakeholder',
        isCorrect: false,
        explanation: 'Unprofessional conduct.',
        skillPoints: { 'Scope Management': 5 }
      },
      {
        id: 'opt-d',
        text: 'Say yes to everything and let the launch crash in flames on public launch day',
        isCorrect: false,
        explanation: 'Fails to protect project governance.',
        skillPoints: { 'Scope Management': 10 }
      }
    ],
    hint: 'How do professional coordinators say "Not right now, but let\'s capture it for Phase 2"?',
    explanation: 'Scope management requires diplomacy and discipline: protect current release commitments while capturing future enhancements in the backlog.',
    skillsAssessed: ['Scope Management', 'Stakeholder Diplomacy']
  },
  {
    id: 'pc-l2-q2',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 2,
    title: 'The Risk Register: Likelihood vs Impact Matrix',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'A Risk Register lists potential project threats, grading them by Probability (Likelihood) and Impact (Damage) to prioritize proactive mitigation.',
      keyTerms: [
        { term: 'Risk Matrix', definition: 'A grid plotting Likelihood (Low/Med/High) vs Impact (Low/Med/High).' },
        { term: 'Risk Mitigation', definition: 'Actions taken beforehand to reduce either the probability or the impact of a risk.' }
      ],
      realWorldExample: 'Risk: The payment gateway might crash under peak 10x Diwali transaction surges.',
      whatYouWillDo: 'Identify the proper classification and mitigation strategy for this high-severity risk.',
      microExample: 'High Impact + Medium Likelihood = Red Priority. Mitigation: Set up backup fallback gateway.'
    },
    instruction: 'If there is a medium chance that CareerPath\'s primary payment gateway will crash during the flash sale, potentially halting all orders, how should this be categorized and mitigated in the Risk Register?',
    options: [
      {
        id: 'opt-a',
        text: 'High Severity (High Impact / Medium Probability). Mitigation: Integrate a secondary fallback payment gateway with automatic routing if the primary fails.',
        isCorrect: true,
        explanation: 'Correct! Payment outages stop revenue immediately. Having an automated secondary gateway fallback neutralizes the risk completely.',
        skillPoints: { 'Risk Assessment': 100, 'Contingency Planning': 95 }
      },
      {
        id: 'opt-b',
        text: 'Low Severity. Ignore it because payment gateways never crash on holiday weekends',
        isCorrect: false,
        explanation: 'Payment gateways routinely experience holiday outages under extreme traffic.',
        skillPoints: { 'Risk Assessment': 15 }
      },
      {
        id: 'opt-c',
        text: 'Delete the Risk Register so nobody knows bad things can happen',
        isCorrect: false,
        explanation: 'Pretending risks don\'t exist invites catastrophe.',
        skillPoints: { 'Risk Assessment': 5 }
      },
      {
        id: 'opt-d',
        text: 'Close the store during the flash sale so no payments happen',
        isCorrect: false,
        explanation: 'Defeats the purpose of the business.',
        skillPoints: { 'Risk Assessment': 10 }
      }
    ],
    hint: 'A payment outage is a High Impact risk that demands an active fallback contingency plan.',
    explanation: 'Risk registers allow coordinators to anticipate crises and architect contingency fallbacks before problems manifest in production.',
    skillsAssessed: ['Risk Assessment', 'Contingency Planning']
  },
  {
    id: 'pc-l2-q3',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 3,
    title: 'The Critical Path Method (CPM)',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'The Critical Path is the longest sequence of dependent tasks that must be completed on time for the entire project to finish on its deadline.',
      keyTerms: [
        { term: 'Critical Path', definition: 'The sequence of dependent tasks with ZERO float/slack time. Any delay on this path delays the entire project.' },
        { term: 'Float / Slack', definition: 'The amount of time a task can be delayed without delaying the final project completion date.' }
      ],
      realWorldExample: 'If database security audit takes 5 days and checkout coding takes 8 days in direct sequence, that 13-day chain is the Critical Path.',
      whatYouWillDo: 'Identify the consequence of a 1-day delay on a Critical Path task.',
      microExample: '1 day delay on Critical Path = Final project delivery moves back by 1 day.'
    },
    instruction: 'If a task located on the Critical Path is delayed by 2 business days, what happens to the overall project completion date?',
    options: [
      {
        id: 'opt-a',
        text: 'The entire project completion date is delayed by 2 business days (unless tasks are crashed or fast-tracked)',
        isCorrect: true,
        explanation: 'Spot on! By definition, critical path tasks have zero float. A delay on any critical task directly pushes back the final delivery date.',
        skillPoints: { 'Critical Path Method': 100, 'Schedule Analysis': 95 }
      },
      {
        id: 'opt-b',
        text: 'Nothing happens; critical path tasks have infinite flexible slack time',
        isCorrect: false,
        explanation: 'Non-critical tasks have slack; critical path tasks have zero slack.',
        skillPoints: { 'Critical Path Method': 15 }
      },
      {
        id: 'opt-c',
        text: 'The project magically finishes 2 days earlier',
        isCorrect: false,
        explanation: 'Delays cannot make a project finish earlier.',
        skillPoints: { 'Critical Path Method': 5 }
      },
      {
        id: 'opt-d',
        text: 'The computer clock runs backwards',
        isCorrect: false,
        explanation: 'Nonsense.',
        skillPoints: { 'Critical Path Method': 5 }
      }
    ],
    hint: 'Critical path tasks have zero slack; any delay directly delays the end date.',
    explanation: 'Identifying and monitoring the Critical Path ensures coordinators direct maximum attention and resources to the tasks that govern the final deadline.',
    skillsAssessed: ['Critical Path Method', 'Schedule Analysis']
  },
  {
    id: 'pc-l2-q4',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 4,
    title: 'Reading a Sprint Burndown Chart',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'A Burndown Chart tracks remaining work day-by-day in a sprint. The line should steadily slope downward toward zero by the last day.',
      keyTerms: [
        { term: 'Ideal Guideline', definition: 'A straight diagonal line from total points at Day 1 down to 0 at Day 10.' },
        { term: 'Actual Line Above Ideal', definition: 'Indicates the team is behind schedule and may not finish all committed points.' }
      ],
      realWorldExample: 'On Day 7 of a 10-day sprint, the team still has 80% of story points incomplete.',
      whatYouWillDo: 'Interpret what an actual burndown line trending far above the ideal line signifies.',
      microExample: 'Actual line flat at the top = Work is blocked or stalled.'
    },
    instruction: 'On Day 6 of a 10-day sprint, the actual burndown line is trending substantially higher than the ideal diagonal burndown line. What does this tell the Project Coordinator?',
    options: [
      {
        id: 'opt-a',
        text: 'The team is behind schedule: tasks are either blocked, taking longer than estimated, or new unplanned work was added. The coordinator must investigate blockers immediately.',
        isCorrect: true,
        explanation: 'Correct! When remaining points are above the ideal trajectory, work is not burning down fast enough to hit the sprint commitment.',
        skillPoints: { 'Agile Analytics': 100, 'Burndown Interpretation': 95 }
      },
      {
        id: 'opt-b',
        text: 'The team is 5 weeks ahead of schedule and should go home',
        isCorrect: false,
        explanation: 'If actual remaining work is high, the team is behind schedule, not ahead.',
        skillPoints: { 'Agile Analytics': 15 }
      },
      {
        id: 'opt-c',
        text: 'The chart is upside down',
        isCorrect: false,
        explanation: 'Burndown charts measure remaining work on the Y-axis.',
        skillPoints: { 'Agile Analytics': 5 }
      },
      {
        id: 'opt-d',
        text: 'Burndown charts only measure indoor room temperature',
        isCorrect: false,
        explanation: 'Burndown charts measure software sprint effort.',
        skillPoints: { 'Agile Analytics': 5 }
      }
    ],
    hint: 'If the line showing remaining work is higher than expected, is the team on track or behind schedule?',
    explanation: 'Burndown charts provide real-time warning indicators, allowing coordinators to descoping non-essential items before the sprint ends.',
    skillsAssessed: ['Agile Analytics', 'Burndown Interpretation']
  },
  {
    id: 'pc-l2-q5',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 5,
    title: 'Multiple Select: Running an Effective Sprint Retrospective',
    type: 'multi-select',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'At the end of every sprint, the team holds a "Retrospective" to reflect on what went well, what struggled, and what to improve next sprint.',
      keyTerms: [
        { term: 'Sprint Retrospective', definition: 'A blameless ceremony dedicated to continuous process improvement.' },
        { term: 'Actionable Improvement Item', definition: 'A concrete change assigned to an owner for the next sprint.' }
      ],
      realWorldExample: 'In the previous sprint, developers were blocked waiting for Figma designs for 3 days.',
      whatYouWillDo: 'Select TWO best practices for running a productive, blameless retrospective.',
      microExample: 'Focus on process not personal blame + commit to 1-2 concrete action items.'
    },
    instruction: 'Which TWO practices ensure a Sprint Retrospective leads to genuine team process improvement? (Select 2)',
    options: [
      {
        id: 'opt-a',
        text: 'Maintain a blameless culture focused on fixing broken processes and communication gaps rather than pointing fingers at individuals',
        isCorrect: true,
        explanation: 'Correct! Psychological safety and blameless inquiry allow teammates to speak honestly about systemic workflow problems.',
        skillPoints: { 'Retrospective Facilitation': 50, 'Team Psychological Safety': 50 }
      },
      {
        id: 'opt-b',
        text: 'Conclude with 1 to 2 clear, concrete action items with designated owners to implement in the very next sprint',
        isCorrect: true,
        explanation: 'Correct! Retrospectives must produce actionable operational commitments; otherwise, they degrade into useless venting sessions.',
        skillPoints: { 'Retrospective Facilitation': 50, 'Continuous Improvement': 50 }
      },
      {
        id: 'opt-c',
        text: 'Force the lowest-performing developer to wear a funny hat and apologize to everyone',
        isCorrect: false,
        explanation: 'Public humiliation is abusive and destroys team cohesion.',
        skillPoints: { 'Retrospective Facilitation': 0 }
      },
      {
        id: 'opt-d',
        text: 'Ban all talking and cancel all future improvements',
        isCorrect: false,
        explanation: 'Eliminating reflection halts team growth.',
        skillPoints: { 'Retrospective Facilitation': 0 }
      }
    ],
    hint: 'Look for blameless process focus and concrete action items with owners.',
    explanation: 'Productive retrospectives nurture psychological safety and turn painful mistakes into continuous operational gains.',
    skillsAssessed: ['Retrospective Facilitation', 'Continuous Improvement']
  },
  {
    id: 'pc-l2-q6',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 6,
    title: 'Workplace Decision: Cross-Team Dependency Stalemate',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'Sometimes two departments stall each other: Team A says "We can\'t start until Team B shares specs," and Team B says "We can\'t write specs until Team A gives us requirements."',
      keyTerms: [
        { term: 'Stalemate / Deadlock', definition: 'When two teams wait on each other with zero progress occurring.' }
      ],
      realWorldExample: 'The Frontend Devs and the Backend API team are waiting for each other to decide the order payload format.',
      whatYouWillDo: 'Step in as the Project Coordinator to break the deadlock immediately.',
      microExample: 'Call an immediate 20-minute working sync to co-create an API contract document.'
    },
    instruction: 'The Frontend team and Backend API team are in a deadlock, each waiting on the other to define the order data format. How does the Project Coordinator resolve this?',
    options: [
      {
        id: 'opt-a',
        text: 'Call an immediate 30-minute joint alignment session, bring both technical leads together, and facilitate drafting a shared API contract document before ending the call',
        isCorrect: true,
        explanation: 'Spot on! Active facilitation breaks email stalemates. A collaborative working session establishes clear interface contracts so both sides can build in parallel.',
        skillPoints: { 'Conflict Resolution': 100, 'Facilitation': 95 }
      },
      {
        id: 'opt-b',
        text: 'Wait 6 months to see which team gives up first',
        isCorrect: false,
        explanation: 'Waiting guarantees missed commercial deadlines.',
        skillPoints: { 'Conflict Resolution': 10 }
      },
      {
        id: 'opt-c',
        text: 'Send 45 passive-aggressive emails with 50 executives CC\'d',
        isCorrect: false,
        explanation: 'CC-bombing escalates political friction without solving the technical impasse.',
        skillPoints: { 'Conflict Resolution': 10 }
      },
      {
        id: 'opt-d',
        text: 'Delete the entire checkout feature so neither team needs an API',
        isCorrect: false,
        explanation: 'Canceling core features due to minor communication friction is unacceptable.',
        skillPoints: { 'Conflict Resolution': 5 }
      }
    ],
    hint: 'Bring both leads into a brief live alignment call to agree on an API contract immediately.',
    explanation: 'Decisive coordinators eliminate passive email ping-pong by bringing decision-makers into real-time collaborative working sessions.',
    skillsAssessed: ['Conflict Resolution', 'Facilitation']
  },
  {
    id: 'pc-l2-q7',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 7,
    title: 'Work In Progress (WIP) Limits in Kanban',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Multitasking kills productivity. Kanban places WIP limits on columns (e.g. maximum 3 tasks "In Progress" at once) to force the team to finish old work before starting new work.',
      keyTerms: [
        { term: 'WIP Limit', definition: 'The maximum allowed number of task cards in a specific workflow column at any given time.' },
        { term: 'Stop Starting, Start Finishing', definition: 'The core mantra of Kanban to maximize throughput.' }
      ],
      realWorldExample: 'A developer has 7 different tasks half-finished, with none completed and ready for testing.',
      whatYouWillDo: 'Identify the primary benefit of enforcing a WIP limit of 3.',
      microExample: 'Limits multitasking -> tasks get finished and shipped much faster.'
    },
    instruction: 'What is the primary operational benefit of enforcing Work In Progress (WIP) limits on CareerPath\'s development Kanban board?',
    options: [
      {
        id: 'opt-a',
        text: 'It eliminates context-switching, exposes bottlenecks immediately, and encourages teammates to finish active tasks before starting new ones',
        isCorrect: true,
        explanation: 'Correct! "Stop starting, start finishing." WIP limits reduce context switching fatigue and dramatically accelerate cycle time.',
        skillPoints: { 'Kanban Optimization': 100, 'Cycle Time Reduction': 95 }
      },
      {
        id: 'opt-b',
        text: 'It allows developers to sleep at their desks for 8 hours a day',
        isCorrect: false,
        explanation: 'WIP limits optimize work flow, not sleep habits.',
        skillPoints: { 'Kanban Optimization': 10 }
      },
      {
        id: 'opt-c',
        text: 'It turns off the internet at the office',
        isCorrect: false,
        explanation: 'Unrelated.',
        skillPoints: { 'Kanban Optimization': 5 }
      },
      {
        id: 'opt-d',
        text: 'WIP limits ensure that no software is ever finished',
        isCorrect: false,
        explanation: 'WIP limits actually increase throughput and completion rates.',
        skillPoints: { 'Kanban Optimization': 10 }
      }
    ],
    hint: 'How does limiting multitasking help teams finish work faster?',
    explanation: 'Enforcing WIP limits prevents bottlenecks from getting hidden, improves team focus, and accelerates time-to-market.',
    skillsAssessed: ['Kanban Optimization', 'Cycle Time Reduction']
  },
  {
    id: 'pc-l2-q8',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 8,
    title: 'Arranging Steps: Formal Change Request Protocol',
    type: 'ordering',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'When an executive wants to add a major feature to a project that already has an approved budget and deadline, a structured Change Management process is required.',
      keyTerms: [
        { term: 'Change Request (CR)', definition: 'A documented proposal to modify project scope, budget, or timeline.' },
        { term: 'Impact Assessment', definition: 'Calculating exactly how many additional days and dollars the change will require.' }
      ],
      realWorldExample: 'Leadership requests adding a Gift Card redemption system to the current sprint.',
      whatYouWillDo: 'Arrange the formal change control steps in the correct order.',
      microExample: 'Document CR -> Assess Impact -> Review with Sponsor -> Approve/Reject -> Update Plan.'
    },
    instruction: 'Arrange these five steps of a formal Change Request protocol in the correct chronological order:',
    orderingItems: [
      { id: 'cr1', text: 'Receive and document the requested change in a formal Change Request ticket', correctOrder: 1 },
      { id: 'cr2', text: 'Conduct an Impact Assessment with tech leads to evaluate required extra hours, budget, and risk', correctOrder: 2 },
      { id: 'cr3', text: 'Present trade-offs to the Project Sponsor (e.g. "Will cost ₹2L extra and add 5 days")', correctOrder: 3 },
      { id: 'cr4', text: 'Sponsor makes formal decision: Approve, Reject, or Defer to future release', correctOrder: 4 },
      { id: 'cr5', text: 'If approved, update project baseline schedule, milestones, and notify all teams', correctOrder: 5 }
    ],
    hint: 'Document first, assess impact second, get sponsor approval third, and update schedules fourth.',
    explanation: 'A formal change control process prevents chaotic scope creep and ensures sponsors understand the financial and timeline consequences of new requests.',
    skillsAssessed: ['Change Management', 'Governance']
  },
  {
    id: 'pc-l2-q9',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 9,
    title: 'Matching: Agile Roles & Responsibilities',
    type: 'matching',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Scrum defines distinct responsibilities for the Product Owner, Scrum Master / Coordinator, and Developers to prevent conflicts of interest.',
      keyTerms: [
        { term: 'Product Owner (PO)', definition: 'Decides WHAT to build (owns the backlog and business priority).' },
        { term: 'Scrum Master / Coordinator', definition: 'Decides HOW the team works together smoothly (facilitator, removes blockers).' },
        { term: 'Development Team', definition: 'Decides HOW to build technically and estimates the required effort.' }
      ],
      realWorldExample: 'CareerPath’s feature delivery squad coordinates daily.',
      whatYouWillDo: 'Match each role to their core authority.',
      microExample: 'PO = What; Coordinator = Process & Unblocking; Devs = Technical execution.'
    },
    instruction: 'Match each Agile team role with its primary core responsibility in CareerPath:',
    matchingPairs: [
      { id: 'r1', left: 'Product Owner (PO)', right: 'Owns product vision, manages business priorities, and defines backlog user stories' },
      { id: 'r2', left: 'Scrum Master / Project Coordinator', right: 'Facilitates agile ceremonies, removes blockers, and protects team velocity' },
      { id: 'r3', left: 'Development Team (Engineers & Designers)', right: 'Estimates task complexity, engineers technical architecture, and delivers working software' }
    ],
    hint: 'PO owns WHAT; Coordinator owns PROCESS; Developers own TECHNICAL HOW.',
    explanation: 'Role clarity prevents micromanagement and empowers each specialist to focus on their domain.',
    skillsAssessed: ['Agile Roles', 'Organizational Design']
  },
  {
    id: 'pc-l2-q10',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'medium',
    levelNumber: 2,
    taskNumber: 10,
    title: 'Numerical: Fast-Tracking vs Crashing a Schedule',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'When behind schedule, managers use two schedule compression techniques: "Crashing" (adding more people/money) or "Fast-Tracking" (running tasks in parallel).',
      keyTerms: [
        { term: 'Crashing', definition: 'Adding resources to shorten task duration at increased financial cost.' },
        { term: 'Fast-Tracking', definition: 'Performing sequential tasks in parallel, increasing rework risk.' }
      ],
      realWorldExample: 'Task A takes 10 days with 1 developer costing ₹50,000. Adding a 2nd developer reduces duration to 6 days at a total cost of ₹90,000.',
      whatYouWillDo: 'Calculate the cost per day saved by crashing the task.',
      microExample: 'Extra cost = ₹40,000. Days saved = 4 days. Cost per day saved = ₹10,000.'
    },
    instruction: 'A critical path QA testing task takes 10 days at a base cost of ₹50,000. By paying an external testing partner ₹40,000 extra (total ₹90,000), the task finishes in 6 days (4 days saved). What is the crashing cost per day saved?',
    options: [
      {
        id: 'opt-a',
        text: '₹10,000 per day saved (₹40,000 extra cost ÷ 4 days saved)',
        isCorrect: true,
        explanation: 'Correct! ₹40,000 incremental cost divided by 4 days saved = ₹10,000 per day saved. If the business stands to lose ₹50,000 per day of delay, this is a smart financial investment.',
        skillPoints: { 'Schedule Compression': 100, 'Cost-Benefit Analysis': 95 }
      },
      {
        id: 'opt-b',
        text: '₹40,000 per day saved',
        isCorrect: false,
        explanation: '₹40,000 is the total extra cost, not the cost per individual day saved.',
        skillPoints: { 'Schedule Compression': 20 }
      },
      {
        id: 'opt-c',
        text: '₹4,000 per day saved',
        isCorrect: false,
        explanation: 'Math error. 40,000 / 4 is 10,000, not 4,000.',
        skillPoints: { 'Schedule Compression': 20 }
      },
      {
        id: 'opt-d',
        text: 'Zero cost because time travel is free',
        isCorrect: false,
        explanation: 'Crashing schedules requires real financial compensation.',
        skillPoints: { 'Schedule Compression': 5 }
      }
    ],
    hint: 'Divide the extra crashing cost (₹40,000) by the number of days saved (4 days).',
    explanation: 'Calculating the crash cost per day allows project leaders to choose the most cost-effective tasks to compress on the critical path.',
    skillsAssessed: ['Schedule Compression', 'Cost-Benefit Analysis']
  },

  // --------------------------------------------------------------------------
  // LEVEL 3: HARD (ADVANCED) - 10 QUESTIONS
  // Focus: Earned Value Management (EVM), Blameless Post-Mortems, Release Orchestration
  // --------------------------------------------------------------------------
  {
    id: 'pc-l3-q1',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 1,
    title: 'Earned Value Management: CPI and SPI Calculations',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Earned Value Management (EVM) is the gold standard project performance methodology. It measures cost and schedule efficiency using mathematical indices.',
      keyTerms: [
        { term: 'CPI (Cost Performance Index)', definition: 'Earned Value (EV) ÷ Actual Cost (AC). CPI > 1.0 means under budget (great); CPI < 1.0 means over budget (bad).' },
        { term: 'SPI (Schedule Performance Index)', definition: 'Earned Value (EV) ÷ Planned Value (PV). SPI > 1.0 means ahead of schedule; SPI < 1.0 means behind schedule.' }
      ],
      realWorldExample: 'CareerPath has planned to complete ₹10 Lakhs of work by Week 4. It completed ₹8 Lakhs of work (EV) and spent ₹10 Lakhs (AC).',
      whatYouWillDo: 'Calculate and interpret the CPI and SPI.',
      microExample: 'CPI = 8/10 = 0.8 (Over budget); SPI = 8/10 = 0.8 (Behind schedule).'
    },
    instruction: 'At Milestone 3, CareerPath\'s checkout project shows EV = ₹8,00,000, PV = ₹10,00,000, and AC = ₹10,00,00,0. What is the status of the project?',
    options: [
      {
        id: 'opt-a',
        text: 'Behind schedule (SPI = 0.80 < 1.0) and Over budget (CPI = 0.80 < 1.0). Immediate corrective action is required.',
        isCorrect: true,
        explanation: 'Spot on! SPI = 8L / 10L = 0.80 (running behind schedule). CPI = 8L / 10L = 0.80 (getting only 80 paise of work for every rupee spent, meaning over budget).',
        skillPoints: { 'Earned Value Management': 100, 'Project Financials': 95 }
      },
      {
        id: 'opt-b',
        text: 'Flawless: Ahead of schedule and under budget with massive surplus',
        isCorrect: false,
        explanation: 'Both CPI and SPI are below 1.0, which indicates distress in both schedule and budget.',
        skillPoints: { 'Earned Value Management': 15 }
      },
      {
        id: 'opt-c',
        text: 'The project has finished in 1942',
        isCorrect: false,
        explanation: 'Nonsense.',
        skillPoints: { 'Earned Value Management': 5 }
      },
      {
        id: 'opt-d',
        text: 'EVM only applies to baking cookies',
        isCorrect: false,
        explanation: 'EVM is used globally in enterprise software, aerospace, and commercial construction.',
        skillPoints: { 'Earned Value Management': 5 }
      }
    ],
    hint: 'If CPI < 1.0 you are over budget; if SPI < 1.0 you are behind schedule.',
    explanation: 'EVM provides an objective, mathematically rigorous diagnosis of project health before financial or schedule disasters become irreversible.',
    skillsAssessed: ['Earned Value Management', 'Project Financials']
  },
  {
    id: 'pc-l3-q2',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 2,
    title: 'Release Orchestration: The Master Launch Runbook',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'A major feature launch requires synchronizing database migrations, DNS cutovers, marketing blast emails, and customer support staffing.',
      keyTerms: [
        { term: 'Release Runbook', definition: 'A minute-by-minute execution checklist detailing who does what, when, and how during a live release.' },
        { term: 'Go / No-Go Decision', definition: 'A formal meeting 2 hours before release where all team leads vote to proceed or abort.' }
      ],
      realWorldExample: 'CareerPath launches its new checkout engine at 12:00 AM midnight.',
      whatYouWillDo: 'Identify the essential elements of an enterprise release runbook.',
      microExample: 'Step-by-step checklist + responsible owner + rollback triggers + Go/No-Go vote.'
    },
    instruction: 'What critical governance mechanism ensures CareerPath\'s midnight multi-team feature deployment executes smoothly without chaotic missteps?',
    options: [
      {
        id: 'opt-a',
        text: 'A structured Release Runbook with minute-by-minute task sequencing, explicit owners, verification checkpoints, rollback triggers, and a formal Go/No-Go decision gate',
        isCorrect: true,
        explanation: 'Correct! A comprehensive runbook with assigned owners and clear rollback protocols eliminates ambiguity during high-stakes production cutovers.',
        skillPoints: { 'Release Management': 100, 'Operational Excellence': 95 }
      },
      {
        id: 'opt-b',
        text: 'Asking everyone to press random buttons at midnight and hoping for good luck',
        isCorrect: false,
        explanation: 'Chaos engineering without controls guarantees catastrophic deployment failure.',
        skillPoints: { 'Release Management': 10 }
      },
      {
        id: 'opt-c',
        text: 'Not telling customer support that a new checkout was launched so they can be surprised',
        isCorrect: false,
        explanation: 'Blindsiding support leaves frontline staff unable to assist confused customers.',
        skillPoints: { 'Release Management': 10 }
      },
      {
        id: 'opt-d',
        text: 'Turning off electricity across the city',
        isCorrect: false,
        explanation: 'Destructive and irrelevant.',
        skillPoints: { 'Release Management': 5 }
      }
    ],
    hint: 'Think about a detailed runbook with minute-by-minute steps, rollback plans, and Go/No-Go gates.',
    explanation: 'Enterprise release orchestration synchronizes engineering, QA, marketing, and support into a cohesive, low-risk operational deployment.',
    skillsAssessed: ['Release Management', 'Operational Excellence']
  },
  {
    id: 'pc-l3-q3',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 3,
    title: 'Facilitating a Blameless Post-Mortem',
    type: 'single-choice',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'When an unexpected outage happens during a release, mature engineering organizations hold a Blameless Post-Mortem to understand systemic root causes.',
      keyTerms: [
        { term: 'Blameless Post-Mortem', definition: 'An investigation assuming good faith: humans do not fail on purpose, systems and guardrails fail.' },
        { term: '5 Whys', definition: 'Asking "Why" five times in succession to drill down past superficial human error to the root procedural flaw.' }
      ],
      realWorldExample: 'A typo in a database environment variable broke payment processing for 45 minutes.',
      whatYouWillDo: 'Identify the proper blameless question that focuses on system failure rather than personal attack.',
      microExample: 'Not "Who made the typo?", but "Why didn\'t automated tests catch the invalid variable before production?"'
    },
    instruction: 'During a release outage, an engineer made a typo in a configuration file. Which question embodies the blameless post-mortem approach?',
    options: [
      {
        id: 'opt-a',
        text: '"Why did our automated staging tests and validation scripts allow an invalid configuration file to reach production without failing the build?"',
        isCorrect: true,
        explanation: 'Spot on! Blameless inquiry focuses on systemic safeguards: automated validation should catch human typos long before production deployment.',
        skillPoints: { 'Root Cause Analysis': 100, 'Blameless Culture': 95 }
      },
      {
        id: 'opt-b',
        text: '"Who typed this typo and why are they so careless?"',
        isCorrect: false,
        explanation: 'Blaming individuals creates fear and encourages engineers to hide future mistakes.',
        skillPoints: { 'Root Cause Analysis': 10 }
      },
      {
        id: 'opt-c',
        text: '"Can we fire everyone who worked on this project?"',
        isCorrect: false,
        explanation: 'Destructive leadership that eliminates institutional knowledge.',
        skillPoints: { 'Root Cause Analysis': 5 }
      },
      {
        id: 'opt-d',
        text: '"Let\'s never talk about this again and pretend it never happened."',
        isCorrect: false,
        explanation: 'Failing to document failures guarantees the same outage will recur in the future.',
        skillPoints: { 'Root Cause Analysis': 10 }
      }
    ],
    hint: 'Focus on why the automated validation guardrails failed to catch the human mistake.',
    explanation: 'Blameless post-mortems build resilient engineering systems by replacing human perfection with automated guardrails and checklists.',
    skillsAssessed: ['Root Cause Analysis', 'Blameless Culture']
  },
  {
    id: 'pc-l3-q4',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 4,
    title: 'Workplace Decision: Cross-Departmental Priority Conflict',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'Different executives have competing priorities: Marketing wants flash sale banners, Security wants password upgrades, and Finance wants tax report exports.',
      keyTerms: [
        { term: 'RICE Scoring', definition: 'Prioritization framework evaluating Reach × Impact × Confidence ÷ Effort.' },
        { term: 'Strategic Alignment', definition: 'Prioritizing projects that map directly to executive corporate Objectives and Key Results (OKRs).' }
      ],
      realWorldExample: 'Three vice presidents demand their feature be built in Sprint 14, but engineering only has capacity for one.',
      whatYouWillDo: 'Use an objective scoring framework to resolve the conflict with leadership.',
      microExample: 'Score all three features via RICE and align with company Q3 OKRs.'
    },
    instruction: 'Three VPs demand their feature be built in the next sprint, but engineering only has capacity for one major project. How does the Project Coordinator objectively resolve this conflict?',
    options: [
      {
        id: 'opt-a',
        text: 'Facilitate an objective RICE scoring workshop (Reach, Impact, Confidence, Effort) benchmarked against the company\'s annual Q3 OKRs with all three stakeholders present',
        isCorrect: true,
        explanation: 'Spot on! Transparent, objective scoring frameworks (like RICE or WSJF) tied to corporate goals remove politics and build consensus.',
        skillPoints: { 'Prioritization Frameworks': 100, 'Executive Negotiation': 95 }
      },
      {
        id: 'opt-b',
        text: 'Pick whichever VP shouted the loudest in the hallway this morning',
        isCorrect: false,
        explanation: 'Deciding by volume rewards toxic political behavior and damages company strategy.',
        skillPoints: { 'Prioritization Frameworks': 10 }
      },
      {
        id: 'opt-c',
        text: 'Secretly promise all three VPs that their feature is #1, then build none of them',
        isCorrect: false,
        explanation: 'Dishonest conduct that ruins professional reputation.',
        skillPoints: { 'Prioritization Frameworks': 5 }
      },
      {
        id: 'opt-d',
        text: 'Flip a 3-sided coin in the dark',
        isCorrect: false,
        explanation: 'Arbitrary randomness is not strategic governance.',
        skillPoints: { 'Prioritization Frameworks': 5 }
      }
    ],
    hint: 'Use a structured, data-driven framework like RICE (Reach, Impact, Confidence, Effort) tied to company OKRs.',
    explanation: 'RICE prioritization replaces political favoritism with measurable business value and transparent trade-offs.',
    skillsAssessed: ['Prioritization Frameworks', 'Executive Negotiation']
  },
  {
    id: 'pc-l3-q5',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 5,
    title: 'Capacity Planning & Resource Allocation',
    type: 'single-choice',
    rubricCategory: 'practical',
    topicIntro: {
      concept: 'Humans are not machines. Effective capacity planning accounts for vacations, holidays, operational bugs, and meeting overhead (The 80% Rule).',
      keyTerms: [
        { term: 'Available Capacity', definition: 'The realistic hours available for new feature work after subtracting KTLO (Keeping The Lights On) and meetings.' },
        { term: 'Fudge Factor / Buffer', definition: 'Reserving 20% capacity for unplanned production bugs and urgent customer support tickets.' }
      ],
      realWorldExample: 'A team has 5 developers working 40 hours a week (200 gross hours). Planning 200 hours of pure new coding guarantees delays.',
      whatYouWillDo: 'Calculate realistic net capacity for sprint commitment.',
      microExample: '200 gross hours × 80% focus factor = 160 realistic feature hours.'
    },
    instruction: 'Why should a Project Coordinator plan sprint commitments using an 80% focus capacity factor rather than booking 100% of developers\' 40-hour work week?',
    options: [
      {
        id: 'opt-a',
        text: 'Because real-world work weeks inevitably include code reviews, daily standups, unplanned urgent bug hotfixes, and unexpected sick leave',
        isCorrect: true,
        explanation: 'Correct! An 80% focus factor provides necessary resilience against real-world operational friction, preventing sprint failure and developer burnout.',
        skillPoints: { 'Capacity Planning': 100, 'Resource Management': 95 }
      },
      {
        id: 'opt-b',
        text: 'Because developers only work on Tuesdays',
        isCorrect: false,
        explanation: 'Nonsense assertion.',
        skillPoints: { 'Capacity Planning': 5 }
      },
      {
        id: 'opt-c',
        text: 'Because computers need 20% of the week to take a nap',
        isCorrect: false,
        explanation: 'Hardware servers operate 24/7.',
        skillPoints: { 'Capacity Planning': 5 }
      },
      {
        id: 'opt-d',
        text: 'There is no reason; 100% capacity booking always succeeds 100% of the time',
        isCorrect: false,
        explanation: 'Booking 100% capacity guarantees constant missed commitments and chronic team burnout.',
        skillPoints: { 'Capacity Planning': 10 }
      }
    ],
    hint: 'Think about code reviews, meetings, unexpected bug triage, and human downtime.',
    explanation: 'Realistic capacity modeling protects predictability, sustains engineering morale, and delivers consistent sprint commitments.',
    skillsAssessed: ['Capacity Planning', 'Resource Management']
  },
  {
    id: 'pc-l3-q6',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 6,
    title: 'Multiple Select: Essential Elements of a Definition of Done (DoD)',
    type: 'multi-select',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'A feature is not "Done" just because a developer wrote the code on their laptop. The Definition of Done (DoD) is the team’s quality contract before shipping.',
      keyTerms: [
        { term: 'Definition of Done (DoD)', definition: 'The agreed-upon checklist of quality standards a user story must satisfy before being considered complete.' }
      ],
      realWorldExample: 'A developer says "I am done!" but hasn\'t written tests, hasn\'t tested on mobile, and the code hasn\'t been reviewed.',
      whatYouWillDo: 'Select TWO non-negotiable checklist items for a robust e-commerce Definition of Done.',
      microExample: 'Peer code review passed + automated tests green + QA verified on mobile.'
    },
    instruction: 'Which TWO quality criteria must be satisfied for a CareerPath checkout feature to meet the team\'s formal "Definition of Done"? (Select 2)',
    options: [
      {
        id: 'opt-a',
        text: 'Code has passed peer code review, all unit/integration tests pass in the CI/CD pipeline, and zero high-severity bugs remain',
        isCorrect: true,
        explanation: 'Correct! Peer review and passing automated test suites are fundamental quality gates of the Definition of Done.',
        skillPoints: { 'Quality Governance': 50, 'Definition of Done': 50 }
      },
      {
        id: 'opt-b',
        text: 'Feature has been tested and verified across responsive mobile/desktop viewports and verified by QA against acceptance criteria',
        isCorrect: true,
        explanation: 'Correct! Verifying responsive behavior against product acceptance criteria guarantees cross-device customer reliability.',
        skillPoints: { 'Quality Governance': 50, 'Acceptance Testing': 50 }
      },
      {
        id: 'opt-c',
        text: 'The developer thought about the code in the shower for 5 seconds',
        isCorrect: false,
        explanation: 'Thinking about code is not a quality control gate.',
        skillPoints: { 'Quality Governance': 0 }
      },
      {
        id: 'opt-d',
        text: 'All previous customers have been sent a postcard asking for permission',
        isCorrect: false,
        explanation: 'Irrelevant and impractical.',
        skillPoints: { 'Quality Governance': 0 }
      }
    ],
    hint: 'Look for peer code review, passing CI/CD tests, and responsive verification against acceptance criteria.',
    explanation: 'A rigorous Definition of Done establishes an unyielding quality floor, preventing technical debt and production regressions.',
    skillsAssessed: ['Quality Governance', 'Definition of Done']
  },
  {
    id: 'pc-l3-q7',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 7,
    title: 'Matching: Project Governance Documents',
    type: 'matching',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'Professional project management relies on standard governance artifacts to align sponsors, teams, and vendors.',
      keyTerms: [
        { term: 'Project Charter', definition: 'The founding document authorized by leadership granting authority to start.' },
        { term: 'RACI Matrix', definition: 'Clarifies who is Responsible, Accountable, Consulted, and Informed for each deliverable.' },
        { term: 'SLA (Service Level Agreement)', definition: 'Contract specifying expected response and resolution times for issues.' }
      ],
      realWorldExample: 'CareerPath onboarded 3 new external software contractors for the peak quarter.',
      whatYouWillDo: 'Match each governance artifact to its operational purpose.',
      microExample: 'RACI = roles & accountability; Charter = authorization.'
    },
    instruction: 'Match each project governance artifact with its primary organizational purpose in CareerPath:',
    matchingPairs: [
      { id: 'g1', left: 'Project Charter', right: 'Formally authorizes the project, defines high-level objectives, and names the coordinator' },
      { id: 'g2', left: 'RACI Matrix', right: 'Clarifies who is Responsible, Accountable, Consulted, and Informed for each milestone' },
      { id: 'g3', left: 'Service Level Agreement (SLA)', right: 'Legally defines vendor response time guarantees (e.g. payment partner resolves P1 bugs within 15 mins)' }
    ],
    hint: 'Charter authorizes; RACI assigns accountability; SLA sets vendor response time contracts.',
    explanation: 'Governance artifacts establish clear authority, eliminate organizational confusion, and hold external vendors accountable.',
    skillsAssessed: ['Project Governance', 'RACI Matrix']
  },
  {
    id: 'pc-l3-q8',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 8,
    title: 'Workplace Decision: Triaging Live Release Critical Bugs',
    type: 'scenario-decision',
    rubricCategory: 'decision',
    topicIntro: {
      concept: 'During deployment staging tests 4 hours before launch, QA uncovers 1 Critical Blocker bug (checkout crashes on Safari iOS) and 4 Trivial Cosmetic bugs (minor text alignment).',
      keyTerms: [
        { term: 'Bug Triage', definition: 'Categorizing defects by severity (Blocker, Major, Minor, Trivial) to decide whether to ship or delay.' },
        { term: 'P0 Blocker', definition: 'Prevents core functionality (like completing payment); non-negotiable fix required before launch.' }
      ],
      realWorldExample: 'It is 8:00 PM. Launch is scheduled for midnight.',
      whatYouWillDo: 'Make the executive triage decision on what must be fixed vs what can wait.',
      microExample: 'P0 Safari crash MUST be fixed before go-live; cosmetic text alignment can be patched next week.'
    },
    instruction: 'Four hours before the live midnight launch, QA discovers that checkout crashes completely on iPhones (P0 Blocker), but desktop checkout works. There are also 4 minor cosmetic text misalignments. What is the triage decision?',
    options: [
      {
        id: 'opt-a',
        text: 'The P0 mobile crash is a release blocker: halt deployment until the iOS crash is patched and verified by QA. Defer the 4 minor cosmetic text bugs to a post-launch maintenance patch.',
        isCorrect: true,
        explanation: 'Spot on! Over 70% of e-commerce traffic is mobile. Releasing with a broken iOS checkout would cause massive revenue loss. Cosmetic bugs can wait.',
        skillPoints: { 'Bug Triage': 100, 'Release Governance': 95 }
      },
      {
        id: 'opt-b',
        text: 'Ignore the iPhone crash completely and spend all 4 hours fixing the cosmetic font alignment',
        isCorrect: false,
        explanation: 'Prioritizing trivial cosmetics over complete transaction failure on mobile is backwards and irresponsible.',
        skillPoints: { 'Bug Triage': 10 }
      },
      {
        id: 'opt-c',
        text: 'Release immediately and tell iPhone users to buy an Android phone',
        isCorrect: false,
        explanation: 'Alienating the highest-spending mobile user segment destroys commercial revenue.',
        skillPoints: { 'Bug Triage': 5 }
      },
      {
        id: 'opt-d',
        text: 'Delete the entire database so nobody can ever buy anything again',
        isCorrect: false,
        explanation: 'Destructive non-solution.',
        skillPoints: { 'Bug Triage': 0 }
      }
    ],
    hint: 'Mobile transaction failure is a non-negotiable blocker (P0) that must halt deployment.',
    explanation: 'Disciplined bug triage distinguishes critical revenue-blocking defects from low-priority cosmetics, protecting brand reputation and business revenue.',
    skillsAssessed: ['Bug Triage', 'Release Governance']
  },
  {
    id: 'pc-l3-q9',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 9,
    title: 'Numerical: Critical Path Float / Slack Calculation',
    type: 'numerical',
    rubricCategory: 'problem-solving',
    topicIntro: {
      concept: 'Float (Slack) is the amount of time a task can slip without affecting the final project completion date.',
      keyTerms: [
        { term: 'Total Float Formula', definition: 'Late Finish (LF) - Early Finish (EF), or Late Start (LS) - Early Start (ES).' },
        { term: 'Zero Float', definition: 'Any task with 0 days of float is on the Critical Path.' }
      ],
      realWorldExample: 'A non-critical task "Design New Favicon Icon" can finish as early as Day 4, but is not needed until Day 10.',
      whatYouWillDo: 'Calculate the total float (slack) for this task.',
      microExample: 'Late Finish (Day 10) - Early Finish (Day 4) = 6 days of float.'
    },
    instruction: 'A supporting task "Write Promotional Blog Post" has an Early Finish (EF) of Day 6 and a Late Finish (LF) of Day 15. How many days of Float (Slack) does this task have?',
    options: [
      {
        id: 'opt-a',
        text: '9 days of float (Day 15 - Day 6 = 9 days of flexibility)',
        isCorrect: true,
        explanation: 'Correct! LF - EF = 15 - 6 = 9 days. This task can be delayed up to 9 days without delaying the overall project launch date.',
        skillPoints: { 'Critical Path Float': 100, 'Network Scheduling': 95 }
      },
      {
        id: 'opt-b',
        text: '0 days of float (Strict critical path)',
        isCorrect: false,
        explanation: 'Zero float applies only when Late Finish equals Early Finish.',
        skillPoints: { 'Critical Path Float': 20 }
      },
      {
        id: 'opt-c',
        text: '21 days of float',
        isCorrect: false,
        explanation: 'Incorrect addition rather than subtraction.',
        skillPoints: { 'Critical Path Float': 15 }
      },
      {
        id: 'opt-d',
        text: '6 days of float',
        isCorrect: false,
        explanation: '6 is the Early Finish date, not the slack duration.',
        skillPoints: { 'Critical Path Float': 15 }
      }
    ],
    hint: 'Subtract Early Finish (6) from Late Finish (15).',
    explanation: 'Calculating float enables coordinators to temporarily reallocate resources from flexible tasks to high-risk critical path bottlenecks.',
    skillsAssessed: ['Critical Path Float', 'Network Scheduling']
  },
  {
    id: 'pc-l3-q10',
    careerId: 'project-coordinator',
    careerTitle: 'Project Coordinator',
    level: 'hard',
    levelNumber: 3,
    taskNumber: 10,
    title: 'Synchronizing the 5 Careers: The CareerPath Ecosystem',
    type: 'single-choice',
    rubricCategory: 'knowledge',
    topicIntro: {
      concept: 'In a real-world enterprise like CareerPath, successful digital products require constant closed-loop collaboration between all 5 careers.',
      keyTerms: [
        { term: 'Continuous Delivery Feedback Loop', definition: 'Coordinator plans ➔ Designer creates UX ➔ Developer builds code ➔ Analyst evaluates customer behavior ➔ Marketer scales revenue.' }
      ],
      realWorldExample: 'Data Analyst uncovers high mobile cart abandonment. Coordinator tickets the issue. Designer simplifies the flow. Developer implements 1-click UPI. Marketer launches retargeting. Sales rebound!',
      whatYouWillDo: 'Identify how the 5 careers work together as a single unified engine.',
      microExample: 'All 5 disciplines operate as interconnected gears in the same machine.'
    },
    instruction: 'How does the Project Coordinator ensure the five careers at CareerPath operate as one interconnected, high-velocity e-commerce engine?',
    options: [
      {
        id: 'opt-a',
        text: 'By establishing a continuous feedback loop: Data Analyst insights trigger UX redesigns, which developers implement, coordinators track to release, and marketers amplify to customers',
        isCorrect: true,
        explanation: 'Spot on! The 5 careers at CareerPath are deeply interconnected: insights from Data inform UX, which Devs code, Marketers sell, and Coordinators orchestrate.',
        skillPoints: { 'Cross-Functional Mastery': 100, 'Holistic Coordination': 95 }
      },
      {
        id: 'opt-b',
        text: 'By locking all 5 teams into separate concrete bunkers and forbidding them from speaking to each other',
        isCorrect: false,
        explanation: 'Silos and isolation destroy company collaboration and product quality.',
        skillPoints: { 'Cross-Functional Mastery': 5 }
      },
      {
        id: 'opt-c',
        text: 'By canceling all 5 jobs and letting computers run the company alone without human leadership',
        isCorrect: false,
        explanation: 'Professional human strategy, design, development, and coordination are essential to successful business.',
        skillPoints: { 'Cross-Functional Mastery': 5 }
      },
      {
        id: 'opt-d',
        text: 'By having every employee do the exact same job at the exact same hour',
        isCorrect: false,
        explanation: 'Specialized roles leverage complementary strengths to deliver complex software projects.',
        skillPoints: { 'Cross-Functional Mastery': 10 }
      }
    ],
    hint: 'Think about how insights from data inform design, which developers build, coordinators orchestrate, and marketers sell.',
    explanation: 'The CareerPath career simulation platform mirrors modern tech: all five careers function as interconnected pillars of one shared commercial mission.',
    skillsAssessed: ['Cross-Functional Mastery', 'Holistic Coordination']
  }
];
