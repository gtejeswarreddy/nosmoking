import React, { useState } from 'react';
import './JoinCampaign.css';

function JoinCampaign() {
  const [users, setUsers] = useState([]); // list of registered users
  const [currentUser, setCurrentUser] = useState(null); // logged-in user
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    phone: '',
    reason: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check if username/email already exists
    const isDuplicate = users.some(
      (user) =>
        user.name.toLowerCase() === formData.name.toLowerCase() ||
        user.email.toLowerCase() === formData.email.toLowerCase()
    );

    if (isDuplicate) {
      setError('Username or email already exists. Please try another.');
      return;
    }

    const newUser = { ...formData };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    setError('');
    setFormData({
      name: '',
      email: '',
      age: '',
      phone: '',
      reason: ''
    });
  };

  return (
    <div className="join-campaign-container">
      {currentUser && (
        <div className="profile-banner">
          <p>👋 Welcome, <strong>{currentUser.name}</strong>! You've joined the campaign.</p>
        </div>
      )}

      <h2>Join Our Anti-Smoking Campaign</h2>

      {error && <p className="error">{error}</p>}

      <form className="join-form" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Full Name" value={formData.name} required onChange={handleChange} />
        <input type="email" name="email" placeholder="Email Address" value={formData.email} required onChange={handleChange} />
        <input type="number" name="age" placeholder="Age" value={formData.age} required onChange={handleChange} />
        <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} required onChange={handleChange} />
        <textarea name="reason" placeholder="Why do you want to join?" value={formData.reason} required onChange={handleChange}></textarea>

        <button type="submit">Submit & Create Profile</button>
      </form>

      {currentUser && (
        <div className="profile-card">
          <h3>{currentUser.name}'s Profile</h3>
          <p><strong>Email:</strong> {currentUser.email}</p>
          <p><strong>Age:</strong> {currentUser.age}</p>
          <p><strong>Phone:</strong> {currentUser.phone}</p>
          <p><strong>Reason:</strong> {currentUser.reason}</p>
        </div>
      )}
    </div>
  );
}

export default JoinCampaign;
