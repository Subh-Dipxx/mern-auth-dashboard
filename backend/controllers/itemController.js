const db = require('../config/db');

// @route GET /api/items
// @desc Get all items for logged-in user
exports.getItems = async (req, res) => {
  try {
    const [items] = await db.query(
      'SELECT * FROM items WHERE user_id = ? ORDER BY created_at DESC',
      [req.userId]
    );

    res.json({ items });
  } catch (error) {
    console.error('Get items error:', error);
    res.status(500).json({ message: 'Failed to fetch items' });
  }
};

// @route GET /api/items/:id
// @desc Get single item by ID
exports.getItem = async (req, res) => {
  try {
    const { id } = req.params;

    const [items] = await db.query(
      'SELECT * FROM items WHERE id = ? AND user_id = ?',
      [id, req.userId]
    );

    if (items.length === 0) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.json({ item: items[0] });
  } catch (error) {
    console.error('Get item error:', error);
    res.status(500).json({ message: 'Failed to fetch item' });
  }
};

// @route POST /api/items
// @desc Create new item
exports.createItem = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const itemStatus = status || 'active';

    const [result] = await db.query(
      'INSERT INTO items (user_id, title, description, status) VALUES (?, ?, ?, ?)',
      [req.userId, title, description || null, itemStatus]
    );

    const [items] = await db.query('SELECT * FROM items WHERE id = ?', [result.insertId]);

    res.status(201).json({
      message: 'Item created successfully',
      item: items[0]
    });
  } catch (error) {
    console.error('Create item error:', error);
    res.status(500).json({ message: 'Failed to create item' });
  }
};

// @route PUT /api/items/:id
// @desc Update item
exports.updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    // Check if item exists and belongs to user
    const [items] = await db.query(
      'SELECT * FROM items WHERE id = ? AND user_id = ?',
      [id, req.userId]
    );

    if (items.length === 0) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Update item
    await db.query(
      'UPDATE items SET title = ?, description = ?, status = ? WHERE id = ?',
      [title || items[0].title, description !== undefined ? description : items[0].description, status || items[0].status, id]
    );

    const [updatedItems] = await db.query('SELECT * FROM items WHERE id = ?', [id]);

    res.json({
      message: 'Item updated successfully',
      item: updatedItems[0]
    });
  } catch (error) {
    console.error('Update item error:', error);
    res.status(500).json({ message: 'Failed to update item' });
  }
};

// @route DELETE /api/items/:id
// @desc Delete item
exports.deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if item exists and belongs to user
    const [items] = await db.query(
      'SELECT * FROM items WHERE id = ? AND user_id = ?',
      [id, req.userId]
    );

    if (items.length === 0) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Delete item
    await db.query('DELETE FROM items WHERE id = ?', [id]);

    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({ message: 'Failed to delete item' });
  }
};

// @route GET /api/stats
// @desc Get dashboard statistics
exports.getStats = async (req, res) => {
  try {
    const [stats] = await db.query(
      `SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed
      FROM items 
      WHERE user_id = ?`,
      [req.userId]
    );

    res.json({
      stats: {
        total: stats[0].total || 0,
        active: stats[0].active || 0,
        pending: stats[0].pending || 0,
        completed: stats[0].completed || 0
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Failed to fetch statistics' });
  }
};
