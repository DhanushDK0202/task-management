import express from 'express';
import Task from '../models/Task.js';
import { isMongoConnected } from '../config/db.js';

const router = express.Router();

// In-Memory Storage Seed Data for instant out-of-the-box local testing
let inMemoryTasks = [
  {
    id: 'task_1',
    title: 'Design White & Orange Theme UI',
    description: 'Create vibrant high-contrast orange buttons, badges, glassmorphic header and crisp layout system.',
    status: 'Completed',
    priority: 'High',
    category: 'Design',
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    subtasks: [
      { id: 'sub_1', title: 'Pick primary orange #FF6B00 and dark text contrast', completed: true },
      { id: 'sub_2', title: 'Add Kanban columns & card hover effects', completed: true },
    ],
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'task_2',
    title: 'Setup MERN Stack Express API',
    description: 'Configure Express REST server with CORS, Mongoose Task model, endpoints and stats provider.',
    status: 'In Progress',
    priority: 'Urgent',
    category: 'Development',
    dueDate: new Date(Date.now() + 172800000).toISOString(),
    subtasks: [
      { id: 'sub_3', title: 'Build task model schema with subtasks', completed: true },
      { id: 'sub_4', title: 'Add search & filter query parameter support', completed: false },
      { id: 'sub_5', title: 'Integrate MongoDB connection', completed: true }
    ],
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'task_3',
    title: 'Implement Interactive Subtask Checklist',
    description: 'Allow users to add subtasks, toggle completion checkboxes, and calculate progress percentage.',
    status: 'In Review',
    priority: 'Medium',
    category: 'Development',
    dueDate: new Date(Date.now() + 259200000).toISOString(),
    subtasks: [
      { id: 'sub_6', title: 'Add subtask input field in modal', completed: true },
      { id: 'sub_7', title: 'Render animated progress bar on TaskCard', completed: true },
    ],
    createdAt: new Date(Date.now() - 43200000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'task_4',
    title: 'Integrate Localhost Website Embed Guide',
    description: 'Document simple iframe and React component snippet to embed this application into existing sites.',
    status: 'To Do',
    priority: 'Low',
    category: 'Documentation',
    dueDate: new Date(Date.now() + 432000000).toISOString(),
    subtasks: [
      { id: 'sub_8', title: 'Write clear README with localhost ports', completed: false }
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

// GET /api/tasks - Fetch all tasks with search & filter
router.get('/', async (req, res) => {
  try {
    const { search, status, priority, category, sortBy } = req.query;

    if (isMongoConnected) {
      let query = {};
      if (status && status !== 'All') query.status = status;
      if (priority && priority !== 'All') query.priority = priority;
      if (category && category !== 'All') query.category = category;
      if (search) {
        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ];
      }

      let sortOptions = { createdAt: -1 };
      if (sortBy === 'dueDate') sortOptions = { dueDate: 1 };
      if (sortBy === 'priority') sortOptions = { priority: -1 };
      if (sortBy === 'title') sortOptions = { title: 1 };

      const tasks = await Task.find(query).sort(sortOptions);
      return res.json(tasks);
    }

    // In-Memory Fallback Filtering
    let result = [...inMemoryTasks];

    if (status && status !== 'All') {
      result = result.filter(t => t.status === status);
    }
    if (priority && priority !== 'All') {
      result = result.filter(t => t.priority === priority);
    }
    if (category && category !== 'All') {
      result = result.filter(t => t.category.toLowerCase() === category.toLowerCase());
    }
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(t => 
        t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'dueDate') {
      result.sort((a, b) => new Date(a.dueDate || 0) - new Date(b.dueDate || 0));
    } else if (sortBy === 'title') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/stats - Analytical metrics
router.get('/stats', async (req, res) => {
  try {
    let tasks = [];
    if (isMongoConnected) {
      tasks = await Task.find();
    } else {
      tasks = inMemoryTasks;
    }

    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const inProgress = tasks.filter(t => t.status === 'In Progress').length;
    const toDo = tasks.filter(t => t.status === 'To Do').length;
    const inReview = tasks.filter(t => t.status === 'In Review').length;
    
    const now = new Date();
    const overdue = tasks.filter(t => t.dueDate && new Date(t.dueDate) < now && t.status !== 'Completed').length;

    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    res.json({
      total,
      completed,
      inProgress,
      toDo,
      inReview,
      overdue,
      completionRate
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/tasks - Create task
router.post('/', async (req, res) => {
  try {
    const { title, description, status, priority, category, dueDate, subtasks } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Task title is required' });
    }

    if (isMongoConnected) {
      const newTask = await Task.create({
        title,
        description: description || '',
        status: status || 'To Do',
        priority: priority || 'Medium',
        category: category || 'General',
        dueDate: dueDate ? new Date(dueDate) : null,
        subtasks: subtasks || [],
      });
      return res.status(201).json(newTask);
    }

    // In-Memory fallback
    const newTask = {
      id: 'task_' + Date.now(),
      title,
      description: description || '',
      status: status || 'To Do',
      priority: priority || 'Medium',
      category: category || 'General',
      dueDate: dueDate || null,
      subtasks: subtasks || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    inMemoryTasks.unshift(newTask);
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/tasks/:id - Update task
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status, priority, category, dueDate, subtasks } = req.body;

    if (isMongoConnected) {
      const updated = await Task.findByIdAndUpdate(
        id,
        {
          title,
          description,
          status,
          priority,
          category,
          dueDate: dueDate ? new Date(dueDate) : null,
          subtasks: subtasks || [],
        },
        { new: true, runValidators: true }
      );
      if (!updated) return res.status(404).json({ message: 'Task not found' });
      return res.json(updated);
    }

    const index = inMemoryTasks.findIndex(t => t.id === id);
    if (index === -1) return res.status(404).json({ message: 'Task not found' });

    inMemoryTasks[index] = {
      ...inMemoryTasks[index],
      title: title !== undefined ? title : inMemoryTasks[index].title,
      description: description !== undefined ? description : inMemoryTasks[index].description,
      status: status !== undefined ? status : inMemoryTasks[index].status,
      priority: priority !== undefined ? priority : inMemoryTasks[index].priority,
      category: category !== undefined ? category : inMemoryTasks[index].category,
      dueDate: dueDate !== undefined ? dueDate : inMemoryTasks[index].dueDate,
      subtasks: subtasks !== undefined ? subtasks : inMemoryTasks[index].subtasks,
      updatedAt: new Date().toISOString(),
    };

    res.json(inMemoryTasks[index]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PATCH /api/tasks/:id/status - Quick status update
router.patch('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['To Do', 'In Progress', 'In Review', 'Completed'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    if (isMongoConnected) {
      const updated = await Task.findByIdAndUpdate(id, { status }, { new: true });
      if (!updated) return res.status(404).json({ message: 'Task not found' });
      return res.json(updated);
    }

    const task = inMemoryTasks.find(t => t.id === id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    task.status = status;
    task.updatedAt = new Date().toISOString();
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/tasks/:id - Delete task
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (isMongoConnected) {
      const deleted = await Task.findByIdAndDelete(id);
      if (!deleted) return res.status(404).json({ message: 'Task not found' });
      return res.json({ message: 'Task deleted successfully', id });
    }

    const index = inMemoryTasks.findIndex(t => t.id === id);
    if (index === -1) return res.status(404).json({ message: 'Task not found' });
    inMemoryTasks.splice(index, 1);
    res.json({ message: 'Task deleted successfully', id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
