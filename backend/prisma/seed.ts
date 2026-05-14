import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import 'dotenv/config';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding NexaBridge database (SQLite version)...');

  // Clear existing data
  try {
    await prisma.notification.deleteMany({});
    await prisma.endorsement.deleteMany({});
    await prisma.evaluation.deleteMany({});
    await prisma.message.deleteMany({});
    await prisma.comment.deleteMany({});
    await prisma.task.deleteMany({});
    await prisma.project.deleteMany({});
    await prisma.teamMember.deleteMany({});
    await prisma.team.deleteMany({});
    await prisma.application.deleteMany({});
    await prisma.problemStatement.deleteMany({});
    await prisma.userSkill.deleteMany({});
    await prisma.skill.deleteMany({});
    await prisma.studentProfile.deleteMany({});
    await prisma.user.deleteMany({});
    await prisma.college.deleteMany({});
  } catch (e) {
    console.log('Note: Some tables might not exist yet or are already empty.');
  }

  // Colleges
  const colleges = await Promise.all([
    prisma.college.create({ data: { name: 'IIT Bombay', location: 'Mumbai', state: 'Maharashtra', affiliation: 'IIT' } }),
    prisma.college.create({ data: { name: 'VJTI Mumbai', location: 'Mumbai', state: 'Maharashtra', affiliation: 'Mumbai University' } }),
    prisma.college.create({ data: { name: 'IISc Bangalore', location: 'Bangalore', state: 'Karnataka', affiliation: 'IISc' } }),
    prisma.college.create({ data: { name: 'NIT Karnataka', location: 'Surathkal', state: 'Karnataka', affiliation: 'NIT' } }),
    prisma.college.create({ data: { name: 'IIT Madras', location: 'Chennai', state: 'Tamil Nadu', affiliation: 'IIT' } }),
    prisma.college.create({ data: { name: 'Anna University', location: 'Chennai', state: 'Tamil Nadu', affiliation: 'Anna University' } }),
    prisma.college.create({ data: { name: 'IIT Delhi', location: 'New Delhi', state: 'Delhi', affiliation: 'IIT' } }),
    prisma.college.create({ data: { name: 'DTU Delhi', location: 'New Delhi', state: 'Delhi', affiliation: 'DTU' } }),
    prisma.college.create({ data: { name: 'NIT Surat', location: 'Surat', state: 'Gujarat', affiliation: 'NIT' } }),
    prisma.college.create({ data: { name: 'DAIICT Gandhinagar', location: 'Gandhinagar', state: 'Gujarat', affiliation: 'DA-IICT' } }),
  ]);

  console.log(`✅ Created ${colleges.length} colleges`);

  // Skills
  const skillNames = [
    { name: 'Python', category: 'technical' }, { name: 'Machine Learning', category: 'technical' },
    { name: 'React.js', category: 'technical' }, { name: 'Node.js', category: 'technical' },
    { name: 'Data Science', category: 'technical' }, { name: 'IoT', category: 'technical' },
    { name: 'UI/UX Design', category: 'creative' }, { name: 'Figma', category: 'creative' },
    { name: 'Project Management', category: 'management' }, { name: 'Agile', category: 'management' },
    { name: 'Research Writing', category: 'research' }, { name: 'Data Analysis', category: 'research' },
    { name: 'React Native', category: 'technical' }, { name: 'TensorFlow', category: 'technical' },
    { name: 'AWS', category: 'technical' }, { name: 'Docker', category: 'technical' },
    { name: 'Computer Vision', category: 'technical' }, { name: 'NLP', category: 'technical' },
    { name: 'Blockchain', category: 'technical' }, { name: 'Cybersecurity', category: 'technical' },
  ];

  const skills = await Promise.all(skillNames.map(s => prisma.skill.create({ data: s })));
  console.log(`✅ Created ${skills.length} skills`);

  const hash = (p: string) => bcrypt.hash(p, 10);

  // Admin user
  const adminUser = await prisma.user.create({
    data: {
      name: 'Admin NexaBridge', email: 'admin@nexabridge.in',
      password_hash: await hash('Admin@123'), role: 'admin', verified: true,
    },
  });

  // Demo student
  const demoStudent = await prisma.user.create({
    data: {
      name: 'Demo Student', email: 'demo@student.com',
      password_hash: await hash('Demo@123'), role: 'student',
      college_id: colleges[0].id, verified: true,
      bio: 'Passionate about AI and solving national challenges.',
    },
  });
  await prisma.studentProfile.create({
    data: {
      user_id: demoStudent.id, year_of_study: 3, degree: 'B.Tech',
      department: 'Computer Science', github_url: 'https://github.com/demostudent', cgpa: 8.5,
    },
  });

  // Demo org
  const demoOrg = await prisma.user.create({
    data: {
      name: 'Demo Organization', email: 'demo@org.com',
      password_hash: await hash('Demo@123'), role: 'org', verified: true,
      bio: 'Government smart city initiative for digital India.',
    },
  });

  // 5 Orgs
  const orgs = [demoOrg];
  const orgNames = [
    'Ministry of Electronics and IT', 'Smart Cities Mission', 'NASSCOM Foundation', 'DRDO India',
  ];
  for (const name of orgNames) {
    orgs.push(await prisma.user.create({
      data: { name, email: `${name.toLowerCase().replace(/\s+/g, '.')}@nexabridge.in`,
        password_hash: await hash('Org@123'), role: 'org', verified: true },
    }));
  }

  // 30 Students
  const studentData = [
    { name: 'Arjun Sharma', college: 0, skills: [0,1,13] }, { name: 'Priya Nair', college: 1, skills: [2,3,6] },
    { name: 'Rahul Verma', college: 2, skills: [4,11,10] }, { name: 'Ananya Singh', college: 3, skills: [5,0,15] },
    { name: 'Vikram Patel', college: 4, skills: [16,17,1] }, { name: 'Sneha Reddy', college: 5, skills: [6,7,8] },
    { name: 'Karan Mehta', college: 6, skills: [18,19,14] }, { name: 'Divya Krishnan', college: 7, skills: [0,4,12] },
    { name: 'Aditya Joshi', college: 8, skills: [2,15,3] }, { name: 'Pooja Gupta', college: 9, skills: [9,8,10] },
    { name: 'Rohan Das', college: 0, skills: [1,13,16] }, { name: 'Nidhi Saxena', college: 1, skills: [6,7,2] },
    { name: 'Siddharth Rao', college: 2, skills: [19,14,3] }, { name: 'Kavya Iyer', college: 3, skills: [5,0,11] },
    { name: 'Manish Tiwari', college: 4, skills: [8,9,10] }, { name: 'Riya Mishra', college: 5, skills: [17,1,4] },
    { name: 'Harsh Agarwal', college: 6, skills: [15,12,0] }, { name: 'Simran Kaur', college: 7, skills: [7,6,8] },
    { name: 'Nikhil Sinha', college: 8, skills: [3,14,2] }, { name: 'Tanvi Shah', college: 9, skills: [11,10,9] },
    { name: 'Abhishek Kumar', college: 0, skills: [0,16,17] }, { name: 'Priyanka Jain', college: 1, skills: [2,7,6] },
    { name: 'Yash Chaudhari', college: 2, skills: [18,19,5] }, { name: 'Shreya Bose', college: 3, skills: [4,11,1] },
    { name: 'Akash Pillai', college: 4, skills: [3,15,14] }, { name: 'Ishita Roy', college: 5, skills: [8,9,10] },
    { name: 'Varun Malhotra', college: 6, skills: [1,13,0] }, { name: 'Deepa Nambiar', college: 7, skills: [6,7,12] },
    { name: 'Suresh Pandey', college: 8, skills: [19,18,5] }, { name: 'Meera Bhatt', college: 9, skills: [4,11,10] },
  ];

  const students: any[] = [demoStudent];
  for (const s of studentData) {
    const user = await prisma.user.create({
      data: { name: s.name, email: `${s.name.toLowerCase().replace(/\s+/g, '.')}@student.nexabridge.in`,
        password_hash: await hash('Student@123'), role: 'student',
        college_id: colleges[s.college].id, verified: true, bio: `Student passionate about technology and innovation.` },
    });
    await prisma.studentProfile.create({
      data: { user_id: user.id, year_of_study: Math.floor(Math.random() * 4) + 1,
        degree: 'B.Tech', department: 'Computer Science', cgpa: 7 + Math.random() * 2 },
    });
    for (const skillIdx of s.skills) {
      await prisma.userSkill.create({
        data: { user_id: user.id, skill_id: skills[skillIdx].id, proficiency_level: Math.floor(Math.random() * 3) + 3 },
      });
    }
    students.push(user);
  }
  console.log(`✅ Created ${students.length} students`);

  // 8 Problem Statements
  const problems = await Promise.all([
    prisma.problemStatement.create({ data: {
      org_id: orgs[1].id, title: 'AI-Based Waste Segregation System', domain: 'Smart Cities',
      description: 'Build an AI-powered system to segregate waste in real-time using computer vision mounted on smart bins across the city.',
      difficulty_level: 'hard', team_size_min: 3, team_size_max: 5,
      deadline: new Date('2024-12-31'), status: 'open', tags: ['Python','Computer Vision','IoT','Machine Learning'], reward_info: '₹2,00,000 + incubation support',
    }}),
    prisma.problemStatement.create({ data: {
      org_id: orgs[0].id, title: 'Telemedicine Platform for Rural India', domain: 'Healthcare',
      description: 'Develop a low-bandwidth telemedicine app connecting rural patients with doctors via video, chat, and AI-assisted diagnosis.',
      difficulty_level: 'medium', team_size_min: 3, team_size_max: 6,
      deadline: new Date('2024-11-30'), status: 'open', tags: ['React Native','Node.js','Machine Learning','UI/UX Design'], reward_info: '₹1,50,000 + patent opportunity',
    }}),
    prisma.problemStatement.create({ data: {
      org_id: orgs[2].id, title: 'Precision Agriculture Advisory System', domain: 'Agriculture',
      description: 'Create an IoT + AI advisory system for farmers to optimize crop yield based on soil, weather, and satellite data.',
      difficulty_level: 'hard', team_size_min: 4, team_size_max: 6,
      deadline: new Date('2025-01-31'), status: 'open', tags: ['IoT','Data Science','Python','Research Writing'], reward_info: '₹3,00,000',
    }}),
    prisma.problemStatement.create({ data: {
      org_id: orgs[3].id, title: 'Personalized EdTech for Vernacular Languages', domain: 'Education',
      description: 'Build an adaptive learning platform in 10 Indian regional languages with AI-generated content and quizzes.',
      difficulty_level: 'medium', team_size_min: 3, team_size_max: 5,
      deadline: new Date('2024-10-31'), status: 'open', tags: ['React.js','NLP','Machine Learning','UI/UX Design'], reward_info: '₹1,00,000',
    }}),
    prisma.problemStatement.create({ data: {
      org_id: orgs[1].id, title: 'Smart Traffic Management with Edge AI', domain: 'Smart Cities',
      description: 'Design an edge AI system for traffic signals that adapts in real-time based on vehicle density and emergency vehicles.',
      difficulty_level: 'hard', team_size_min: 4, team_size_max: 6,
      deadline: new Date('2025-02-28'), status: 'open', tags: ['Computer Vision','IoT','Python','AWS'], reward_info: '₹2,50,000',
    }}),
    prisma.problemStatement.create({ data: {
      org_id: orgs[0].id, title: 'Groundwater Quality Monitoring Network', domain: 'Environment',
      description: 'Deploy an IoT network to monitor groundwater quality in real-time with predictive contamination alerts.',
      difficulty_level: 'medium', team_size_min: 3, team_size_max: 5,
      deadline: new Date('2024-12-15'), status: 'open', tags: ['IoT','Data Science','Data Analysis','Research Writing'], reward_info: '₹1,75,000',
    }}),
    prisma.problemStatement.create({ data: {
      org_id: orgs[4].id, title: 'Blockchain-Based Land Record System', domain: 'Governance',
      description: 'Implement a tamper-proof land records system on blockchain to eliminate fraud in rural property transactions.',
      difficulty_level: 'hard', team_size_min: 3, team_size_max: 5,
      deadline: new Date('2025-03-31'), status: 'active', tags: ['Blockchain','React.js','Node.js','Cybersecurity'], reward_info: '₹2,00,000 + government deployment',
    }}),
    prisma.problemStatement.create({ data: {
      org_id: orgs[3].id, title: 'AI Cybersecurity Threat Detection', domain: 'Cybersecurity',
      description: 'Build an ML-based intrusion detection system for identifying zero-day attacks on critical national infrastructure.',
      difficulty_level: 'hard', team_size_min: 4, team_size_max: 6,
      deadline: new Date('2025-01-15'), status: 'open', tags: ['Cybersecurity','Machine Learning','Python','NLP'], reward_info: '₹4,00,000',
    }}),
  ]);
  console.log(`✅ Created ${problems.length} problem statements`);

  // 5 Mentors
  const mentors: any[] = [];
  const mentorNames = ['Dr. Rajesh Kumar', 'Prof. Sunita Sharma', 'Dr. Anil Gupta', 'Prof. Meenakshi Rao', 'Dr. Vikrant Singh'];
  for (const name of mentorNames) {
    mentors.push(await prisma.user.create({
      data: { name, email: `${name.toLowerCase().replace(/[\s.]/g, '.')}@mentor.nexabridge.in`,
        password_hash: await hash('Mentor@123'), role: 'mentor', verified: true,
        bio: 'Experienced industry mentor with 15+ years in technology.', },
    }));
  }
  console.log(`✅ Created ${mentors.length} mentors`);

  // 3 Teams with projects and tasks
  const team1 = await prisma.team.create({
    data: { problem_id: problems[0].id, name: 'Team Alpha Vision', status: 'active', formation_type: 'ai', max_members: 5 },
  });
  const team2 = await prisma.team.create({
    data: { problem_id: problems[1].id, name: 'Team HealthBridge', status: 'active', formation_type: 'manual', max_members: 6 },
  });
  const team3 = await prisma.team.create({
    data: { problem_id: problems[6].id, name: 'Team ChainLand', status: 'active', formation_type: 'ai', max_members: 5 },
  });

  // Add members to teams
  for (const tm of [[team1, [0,1,2]], [team2, [3,4,5]], [team3, [6,7,8]]]) {
    const [team, indices] = tm as [any, number[]];
    for (const idx of indices) {
      await prisma.teamMember.create({
        data: { team_id: team.id, user_id: students[idx].id, role: idx === 0 ? 'leader' : 'member', status: 'joined' },
      });
    }
  }

  // Projects for each team
  const project1 = await prisma.project.create({
    data: { team_id: team1.id, title: 'WasteVision AI', description: 'Real-time waste detection using YOLO v8', submission_status: 'in_progress' },
  });
  const project2 = await prisma.project.create({
    data: { team_id: team2.id, title: 'RuralCare Telemedicine', description: 'Low-bandwidth telehealth for Bharat', submission_status: 'in_progress' },
  });
  const project3 = await prisma.project.create({
    data: { team_id: team3.id, title: 'LandChain', description: 'Blockchain land registry on Hyperledger', submission_status: 'completed', submitted_at: new Date() },
  });

  // Tasks
  const taskStatuses = ['todo', 'inprogress', 'done'];
  const priorities = ['high', 'medium', 'low'];
  const taskTitles = [
    ['Setup YOLO model', 'Integrate IoT sensor stream', 'Build dashboard UI', 'Testing and QA'],
    ['Design wireframes', 'Build video call module', 'Develop AI diagnosis', 'Deploy on cloud'],
    ['Smart contract design', 'Frontend integration', 'Audit security', 'Documentation'],
  ];
  for (const [i, project] of [project1, project2, project3].entries()) {
    for (const [j, title] of taskTitles[i].entries()) {
      await prisma.task.create({
        data: { project_id: project.id, title, status: taskStatuses[j % 3], priority: priorities[j % 3],
          description: `Task for ${project.title}`, due_date: new Date(Date.now() + j * 7 * 86400000) },
      });
    }
  }

  // Chat messages for team 1
  const chatMessages = [
    { content: 'Hey team! Let\'s start with the model selection.', sender: students[0] },
    { content: 'I\'ll handle the IoT sensor integration.', sender: students[1] },
    { content: 'Great! I\'ll work on the UI dashboard.', sender: students[2] },
    { content: 'Should we use YOLO v8 or Detectron2?', sender: students[0] },
    { content: 'YOLO v8 is faster and lighter — perfect for edge deployment!', sender: students[1] },
  ];
  for (const msg of chatMessages) {
    await prisma.message.create({
      data: { team_id: team1.id, sender_id: msg.sender.id, content: msg.content, message_type: 'text' },
    });
  }

  // Evaluation for team3
  await prisma.evaluation.create({
    data: {
      evaluator_id: mentors[0].id, project_id: project3.id,
      score: 88, feedback_text: 'Excellent implementation! Smart contract logic is solid. UI needs minor polish.',
      criteria_scores: JSON.stringify({ innovation: 90, feasibility: 85, impact: 92, execution: 85 }),
    },
  });

  // Endorsements
  await prisma.endorsement.create({
    data: { endorser_id: students[1].id, endorsed_user_id: students[0].id, skill_id: skills[0].id, message: 'Excellent Python skills demonstrated in our project!' },
  });
  await prisma.endorsement.create({
    data: { endorser_id: students[2].id, endorsed_user_id: students[1].id, skill_id: skills[5].id, message: 'Great IoT expertise!' },
  });

  // Notifications
  await prisma.notification.create({
    data: { user_id: demoStudent.id, type: 'team_invite', title: 'Team Invitation', message: 'You have been invited to join Team Alpha Vision!', read: false, metadata: null },
  });
  await prisma.notification.create({
    data: { user_id: demoStudent.id, type: 'problem_match', title: 'New Problem Match', message: '3 new problems match your skills!', read: false, metadata: null },
  });

  console.log('✅ Created teams, projects, tasks, messages, evaluations, notifications');
  console.log('');
  console.log('🎉 Seeding complete!');
  console.log('');
  console.log('Demo credentials:');
  console.log('  Admin:   admin@nexabridge.in / Admin@123');
  console.log('  Student: demo@student.com / Demo@123');
  console.log('  Org:     demo@org.com / Demo@123');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
