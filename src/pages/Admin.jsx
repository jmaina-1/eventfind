import React, { useEffect, useState } from 'react';
import { supabase , supabaseUrl } from '../supabaseClient';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import './pages.css';

export default function AdminDashboard() {
  const [activeUsers, setActiveUsers] = useState(0);
  const [events, setEvents] = useState([]);
  const [sales, setSales] = useState(0);
  const [eventsCount, setEventsCount] = useState(0);
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const navigate = useNavigate();
  const [tittle, setTittle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [message, setMessage] = useState('');
  const [price, setPrice] = useState(0);
  const [time, setTime] = useState('');


   const handleSubmit = async (e) => {
    e.preventDefault();

    let imageUrl = '';
    if (imageFile) {
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const { data, error } = await supabase.storage
        .from('event-images')
        .upload(fileName, imageFile);

      if (error) {
        setMessage('Image upload failed');
        return;
      }
      imageUrl = `${supabaseUrl}/storage/v1/object/public/event-images/${fileName}`;
    }

    const { error } = await supabase.from('events').insert({
      tittle,
      description,
      date,
      time,
      location,
      category,
      image_url: imageUrl,
      price: parseFloat(price),
    });

    if (error) {
        console.error("insert error:" , error.message , error.details);
      setMessage('Error creating event');

    } else {
        console.log("insert success");
      setMessage('Event created!');
    window.location.reload();
    }
  }
  useEffect(() => {
  const fetchEvents = async () => {
    const { data, error } = await supabase.from('events').select('*');
    if (error) {
      console.error("Error fetching events:", error.message);
    } else {
      setEvents(data);
    }
  };

  fetchEvents();
}, []);

  useEffect(() => {
    fetchStats();
  }, []);

const fetchStats = async () => {
  // Get total users
  const { count: userCount, error: userError } = await supabase
    .from('users')
    .select('*', { count: 'exact', head: true });

  if (userError) {
    console.error('User count fetch failed:', userError);
    setActiveUsers(0);
  } else {
    setActiveUsers(userCount ?? 0);
  }

  // Get total events
  const { count: eventCount, error: eventError } = await supabase
    .from('events')
    .select('*', { count: 'exact', head: true });

  if (eventError) {
    console.error('Error counting events:', eventError);
    setEventsCount(0);
  } else {
    setEventsCount(eventCount ?? 0);
  }

  // Get total ticket sales
  const { data: salesData, error: salesError } = await supabase
    .from('ticket_sales')
    .select('amount');

  if (!salesError && salesData) {
    const totalSales = salesData.reduce((acc, sale) => acc + sale.amount, 0);
    setSales(totalSales);
  }
};


  return (
    <div style={{ width: '100%', height: '100%', textAlign: 'center' }}className="admin-dashboard">
      <h2>Admin Dashboard</h2>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Active Users (30d)</h3>
          <p>{activeUsers}</p>
        </div>
        <div className="card">
          <h3>Total Events</h3>
            <p>{eventsCount}</p>
        </div>
        <div className="card">
          <h3>Total Sales</h3>
          <p>Ksh.{sales}</p>
        </div>
      </div>

 <div className="dashboard-actions">
        <button
          className="admin-btn"
          onClick={() => setShowCreateEvent(!showCreateEvent)}
        >
          {showCreateEvent ? '− Hide Create Event' : '+ Create Event'}
        </button>

        {showCreateEvent && (
          <div className="create-event-form">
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

  <button type="submit" className="admin-btn">Create Event</button>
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
        <Link to={`/edit-event/${ev.id}`} className="admin-btn small">Edit</Link>
      </td>
    </tr>
  ))
) : (
  <tr><td colSpan="5">No events found.</td></tr>
)}
          </tbody>
        </table>
      </div>
    </div>
  );
}
