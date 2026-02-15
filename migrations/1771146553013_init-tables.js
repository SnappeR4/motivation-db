exports.up = (pgm) => {
  // Users table
  pgm.createTable('users', {
    id: 'id',
    name: { type: 'varchar(100)', notNull: true },
    email: { type: 'varchar(255)', notNull: true, unique: true },
    password_hash: { type: 'varchar(255)', notNull: true },
    created_at: { type: 'timestamp', default: pgm.func('current_timestamp') }
  });

  // Important lines (global)
  pgm.createTable('important_lines', {
    id: 'id',
    text: { type: 'text', notNull: true },
    category: { type: 'varchar(50)', notNull: true },
    is_active: { type: 'boolean', default: true }
  });

  // Tasks
  pgm.createTable('tasks', {
    id: 'id',
    user_id: { type: 'integer', notNull: true, references: 'users', onDelete: 'CASCADE' },
    title: { type: 'varchar(255)', notNull: true },
    priority: { type: 'integer', notNull: true, check: 'priority BETWEEN 1 AND 3' },
    energy: { type: 'varchar(10)', notNull: true }, // low, medium, high
    status: { type: 'varchar(20)', default: 'pending' }, // pending, completed, archived
    task_date: { type: 'date', notNull: true },
    deleted_at: { type: 'timestamp' }
  });
  pgm.createIndex('tasks', 'user_id');
  pgm.createIndex('tasks', 'task_date');

  // Reflections
  pgm.createTable('reflections', {
    id: 'id',
    user_id: { type: 'integer', notNull: true, references: 'users', onDelete: 'CASCADE' },
    date: { type: 'date', notNull: true },
    went_well: { type: 'text' },
    distraction: { type: 'text' },
    improvement: { type: 'text' },
    created_at: { type: 'timestamp', default: pgm.func('current_timestamp') }
  });
  
  // Add unique constraint separately
  pgm.addConstraint('reflections', 'reflections_user_id_date_unique', {
    unique: ['user_id', 'date']
  });

  // Daily user activities (for streaks)
  pgm.createTable('daily_user_activities', {
    id: 'id',
    user_id: { type: 'integer', notNull: true, references: 'users', onDelete: 'CASCADE' },
    date: { type: 'date', notNull: true },
    login_flag: { type: 'boolean', default: false },
    tasks_completed_count: { type: 'integer', default: 0 },
    reflection_submitted_flag: { type: 'boolean', default: false }
  });
  
  // Add unique constraint separately
  pgm.addConstraint('daily_user_activities', 'daily_user_activities_user_id_date_unique', {
    unique: ['user_id', 'date']
  });
};

exports.down = (pgm) => {
  pgm.dropTable('daily_user_activities');
  pgm.dropTable('reflections');
  pgm.dropTable('tasks');
  pgm.dropTable('important_lines');
  pgm.dropTable('users');
};