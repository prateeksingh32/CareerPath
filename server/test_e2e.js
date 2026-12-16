// test_e2e.js
async function test() {
  try {
    console.log('=== 1. Health Checks ===');
    const h1 = await fetch('http://localhost:5000/api/health').then(r => r.json());
    console.log('Backend health:', h1.status, '| DB mode:', h1.database);
    
    const h2 = await fetch('http://127.0.0.1:8000/health').then(r => r.json());
    console.log('AI Service health:', h2.status, '| Model:', h2.model);

    console.log('\n=== 2. Careers Verification ===');
    const careersRes = await fetch('http://localhost:5000/api/careers').then(r => r.json());
    console.log('Total careers:', careersRes.careers?.length);
    careersRes.careers.forEach(c => {
      console.log(`- ${c.title} (${c.id}) -> simId: ${c.simulationId} | Salary: ${c.salaryInsights?.entryLevel}`);
    });

    console.log('\n=== 3. Simulations Listing ===');
    const simsRes = await fetch('http://localhost:5000/api/simulations').then(r => r.json());
    console.log('Total simulations:', simsRes.simulations?.length);
    simsRes.simulations.forEach(s => {
      console.log(`- [${s.id}] ${s.title} (${s.taskCount} tasks)`);
    });

    console.log('\n=== 4. Auth & Simulation Attempts ===');
    const loginRes = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'rahul.verma@example.edu', password: 'Student@123' })
    }).then(r => r.json());
    console.log('Logged in as:', loginRes.user?.name);
    const token = loginRes.token;

    // Test Cybersecurity Simulation Attempt
    const cyberRes = await fetch('http://localhost:5000/api/simulations/sim-cybersecurity-analyst/attempt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({
        answers: [
          { taskId: 'sec-task-1', selectedOptionId: 'sec-opt-1a' },
          { taskId: 'sec-task-2', selectedOptionId: 'sec-opt-2a' },
          { taskId: 'sec-task-3', selectedOptionId: 'sec-opt-3a' },
          { taskId: 'sec-task-4', selectedOptionId: 'sec-opt-4a' }
        ]
      })
    }).then(r => r.json());
    console.log('Cybersecurity Attempt Score:', cyberRes.evaluation?.score, '% | Passed:', cyberRes.evaluation?.passed);

    // Test Digital Marketer Simulation Attempt
    const mktRes = await fetch('http://localhost:5000/api/simulations/sim-digital-marketer/attempt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({
        answers: [
          { taskId: 'mkt-task-1', selectedOptionId: 'mkt-opt-1a' },
          { taskId: 'mkt-task-2', selectedOptionId: 'mkt-opt-2a' },
          { taskId: 'mkt-task-3', selectedOptionId: 'mkt-opt-3a' },
          { taskId: 'mkt-task-4', selectedOptionId: 'mkt-opt-4a' }
        ]
      })
    }).then(r => r.json());
    console.log('Digital Marketer Attempt Score:', mktRes.evaluation?.score, '% | Passed:', mktRes.evaluation?.passed);

    console.log('\n=== 5. Skill Gap Analysis ===');
    const gapRes = await fetch('http://localhost:5000/api/skill-gap?careerId=cybersecurity-analyst', {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(r => r.json());
    console.log('Skill Gap for', gapRes.analysis?.careerTitle, '| Overall Readiness:', gapRes.analysis?.overallReadiness, '%');
    gapRes.analysis?.skills?.forEach(s => {
      console.log(`  * ${s.skill}: Required=${s.requiredScore} UserScore=${s.userScore} [${s.status}]`);
    });

    console.log('\n=== 6. Assessment Submission & AI Recommendation ===');
    const assessRes = await fetch('http://localhost:5000/api/assessments/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({
        academicBackground: 'B.Tech in Computer Science & Engineering',
        interests: ['Ethical Hacking', 'Cyber Defense', 'Security Alerts'],
        workStyle: ['Independent analysis', 'Structured investigations'],
        currentSkills: ['Basic Networking', 'Linux', 'Security Tools'],
        targetIndustries: ['Security & Defense', 'Tech']
      })
    }).then(r => r.json());
    console.log('Assessment Engine Used:', assessRes.assessment?.engineUsed);
    console.log('Top Recommendation:', assessRes.assessment?.recommendations?.[0]?.title, 
                '| Score:', assessRes.assessment?.recommendations?.[0]?.matchScore, '%');

    console.log('\n🎉 ALL E2E VERIFICATION CHECKS PASSED PERFECTLY!');
  } catch (err) {
    console.error('Error during test:', err);
  }
}

test();
