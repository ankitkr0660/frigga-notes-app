import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:5000/api/notes';

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('General');
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch all notes on initial load
  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setNotes(response.data);
      setError('');
    } catch (err) {
      setError('Failed to connect to the server. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Create or Update note
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('Please enter both title and content.');
      return;
    }

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, { title, content, category });
        setEditingId(null);
      } else {
        await axios.post(API_URL, { title, content, category });
      }
      setTitle('');
      setContent('');
      setCategory('General');
      setError('');
      fetchNotes();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving note.');
    }
  };

  // Populate form for editing
  const handleEdit = (note) => {
    setEditingId(note._id);
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category);
    setError('');
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
    setCategory('General');
  };

  // Delete note
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchNotes();
    } catch (err) {
      setError('Failed to delete note.');
    }
  };

  // Filter notes by search and category
  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filterCategory === 'All' || note.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container">
      <header>
        <h1>Smart Notes Manager</h1>
        <p>Full-Stack MERN Application</p>
      </header>

      {error && <div className="error-msg">{error}</div>}

      <form className="note-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Note Title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="General">General</option>
          <option value="Work">Work</option>
          <option value="Study">Study</option>
          <option value="Personal">Personal</option>
        </select>
        <textarea
          placeholder="Write your note here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingId ? 'Update Note' : 'Add Note'}
          </button>
          {editingId && (
            <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="General">General</option>
          <option value="Work">Work</option>
          <option value="Study">Study</option>
          <option value="Personal">Personal</option>
        </select>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading notes...</p>
      ) : filteredNotes.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#64748b' }}>No notes found. Add one above!</p>
      ) : (
        <div className="notes-grid">
          {filteredNotes.map((note) => (
            <div key={note._id} className="note-card">
              <div>
                <span className="badge">{note.category}</span>
                <h3>{note.title}</h3>
                <p>{note.content}</p>
              </div>
              <div className="card-actions">
                <button className="btn btn-edit" onClick={() => handleEdit(note)}>
                  Edit
                </button>
                <button className="btn btn-delete" onClick={() => handleDelete(note._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
