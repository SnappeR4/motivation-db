const db = require('../config/database');

const archiveOldTasks = async () => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const dateStr = yesterday.toISOString().split('T')[0];

  await db.query(
    `UPDATE tasks SET status = 'archived' 
     WHERE task_date < $1 AND status != 'archived' AND deleted_at IS NULL`,
    [dateStr]
  );
  console.log(`Archived tasks before ${dateStr}`);
};

// If running standalone
if (require.main === module) {
  archiveOldTasks()
    .then(() => process.exit(0))
    .catch(err => {
      console.error(err);
      process.exit(1);
    });
}

module.exports = { archiveOldTasks };