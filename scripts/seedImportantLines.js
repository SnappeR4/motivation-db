const { query } = require('../config/database');

const lines = [
  ['Clarity before speed.', 'Focus'],
  ['If it’s not scheduled, it’s not real.', 'Discipline'],
  ['Discipline > Motivation.', 'Discipline'],
  ['Rest is a weapon.', 'Health'],
  ['Money flows to value.', 'Money'],
  ['Teach to learn twice.', 'Learning'],
  ['Say no to say yes to what matters.', 'Focus'],
  ['Progress, not perfection.', 'Mindset'],
  ['One task at a time.', 'Focus'],
  ['Avoid the shallow.', 'Focus'],
  ['The best time to plant a tree was 20 years ago.', 'Wisdom'],
  ['Done is better than perfect.', 'Productivity'],
  ['You are the average of the five people you spend time with.', 'Growth'],
  ['Your future self is watching.', 'Discipline'],
  ['Small hinges swing big doors.', 'Action']
];

const seed = async () => {
  try {
    console.log('🌱 Seeding important lines...');
    
    for (const [text, category] of lines) {
      await query(
        'INSERT INTO important_lines (text, category) VALUES ($1, $2) ON CONFLICT DO NOTHING',
        [text, category]
      );
    }
    
    const result = await query('SELECT COUNT(*) FROM important_lines');
    console.log(`✅ Successfully seeded ${result.rows[0].count} important lines`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding important lines:', err);
    process.exit(1);
  }
};

seed();