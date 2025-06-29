import React, { useEffect, useState } from 'react';
import { supabase, supabaseUrl } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';
import './pages.css';

export default function AdminDashboard() {
  const [activeUsers, setActiveUsers] = useState(0);
  const [events, setEvents] = useState([]);
  const [sales, setSales] = useState(0);
  const [eventsCount, setEventsCount] = useState(0);
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [editingEventId, setEditingEventId] = useState(null);

  const [tittle, setTittle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState('');
  const [price, setPrice] = useState(0);
  const [time, setTime] = useState('');

  const navigate = useNavigate();

  const startEdit = (event) => {
    setEditingEventId(event.id);
    setTittle(event.tittle);
    setDescription(event.description);
    setDate(event.date);
    setTime(event.time);
    setLocation(event.location);
    setCategory(event.category);
    setPrice(event.price);
    setImageFile(null);
    setShowCreateEvent(true);
    setMessage('');
  };

  const cancelEdit = () => {
    setEditingEventId(null);
    setTittle('');
    setDescription('');
    setDate('');
    setTime('');
    setLocation('');
    setCategory('');
    setPrice(0);
    setImageFile(null);
    setMessage('');
    setShowCreateEvent(false);
  };

  const deleteEvent = async (id) => {
    const confirm = window.confirm("Are you sure you want to delete this event?");
    if (!confirm) return;

    const { error } = await supabase.from('events').delete().eq('id', id);
    if (error) {
      alert("Failed to delete event");
    } else {
      setEvents(events.filter(e => e.id !== id));
    }
    window.location.reload();
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  let imageUrl = '';

  // If a new image was selected, upload it
  if (imageFile) {
    const fileExt = imageFile.name.split('.').pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const { error: uploadError } = await supabase.storage
      .from('event-images')
      .upload(fileName, imageFile);

    if (uploadError) {
      setMessage('Image upload failed');
      return;
    }

    imageUrl = `${supabaseUrl}/storage/v1/object/public/event-images/${fileName}`;
  }

  // Prepare the payload
  const payload = {
    tittle,
    description,
    date,
    time,
    location,
    category,
    price: parseFloat(price),
  };

  // If a new image was uploaded, add it to the payload
  if (imageUrl) {
    payload.image_url = imageUrl;
  } else if (editingEventId) {
    // Use existing image_url if no new one was uploaded
    const existingEvent = events.find(e => e.id === editingEventId);
    if (existingEvent?.image_url) {
      payload.image_url = existingEvent.image_url;
    }
  }

  // Update or Insert
  if (editingEventId) {
    const { error } = await supabase
      .from('events')
      .update(payload)
      .eq('id', editingEventId);

    if (error) {
      setMessage(`Error updating event: ${error.message}`);
    } else {
      setMessage('✅ Event updated!');
      setEditingEventId(null);
      window.location.reload();
    }
  } else {
    const { error } = await supabase.from('events').insert(payload);
    if (error) {
      setMessage(`Error creating event: ${error.message}`);
    } else {
      setMessage('✅ Event created!');
      window.location.reload();
    }
  }
};


  useEffect(() => {
    const fetchEvents = async () => {
      const { data, error } = await supabase.from('events').select('*');
      if (!error) setEvents(data);
    };
    fetchEvents();
  }, []);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const { count: userCount } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true });
    setActiveUsers(userCount ?? 0);

    const { count: eventCount } = await supabase
      .from('events')
      .select('*', { count: 'exact', head: true });
    setEventsCount(eventCount ?? 0);

    const { data: salesData } = await supabase
      .from('ticket_sales')
      .select('amount');
    const totalSales = salesData?.reduce((acc, sale) => acc + sale.amount, 0) ?? 0;
    setSales(totalSales);
  };

  return (
    <div className="admin-dashboard" style={{ width: '100%', height: '100%', textAlign: 'center' }}>
      <h2>Admin Dashboard</h2>

      <div className="dashboard-cards">
        <div className="card"><h3>Active Users (30d)</h3><p>{activeUsers}</p></div>
        <div className="card"><h3>Total Events</h3><p>{eventsCount}</p></div>
        <div className="card"><h3>Total Sales</h3><p>Ksh.{sales}</p></div>
      </div>

      <div className="dashboard-actions">
        <button className="admin-btn" onClick={() => setShowCreateEvent(!showCreateEvent)}>
          {showCreateEvent ? '− Hide Create Event' : '+ Create Event'}
        </button>

        {showCreateEvent && (
          <div className="create-event-form fade-in">
            <form onSubmit={handleSubmit} className="event-form">
              <div className="form-group">
                <label>Event Title</label>
                <input type="text" value={tittle} onChange={(e) => setTittle(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Date</label>
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label>Time</label>
                  <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
                </div>
              </div>
              <div className="form-group">
                <label>Location</label>
                <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Category</label>
                <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Price</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Event Image</label>
                <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
              </div>

              <button type="submit" className="admin-btn">
                {editingEventId ? 'Update Event' : 'Create Event'}
              </button>

              {editingEventId && (
                <button type="button" className="admin-btn cancel" onClick={cancelEdit}>
                  Cancel Edit
                </button>
              )}

              {message && <p className="message">{message}</p>}
            </form>
          </div>
        )}
      </div>

      <div className="admin-events">
        <h3>Manage Events</h3>
        <table className="event-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Location</th>
              <th>Category</th>
              <th>Time</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(events) && events.length > 0 ? (
              events.map(ev => (
                <tr key={ev.id}>
                  <td>{ev.tittle}</td>
                  <td>{ev.date}</td>
                  <td>{ev.location}</td>
                  <td>{ev.category}</td>
                  <td>{ev.time}</td>
                  <td>Ksh.{ev.price.toFixed(2)}</td>
                  <td>
                    <button className="admin-btn small" onClick={() => startEdit(ev)}>Edit</button>
                    <button className="admin-btn small danger" onClick={() => deleteEvent(ev.id)}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="7">No events found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
