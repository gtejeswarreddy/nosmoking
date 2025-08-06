import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Header';
import Home from './Home';
import HealthTips from './HealthTips';
import Contact from './Contact';
import About from './About';
import JoinCampaign from './JoinCampaign';
function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/healthtips" element={<HealthTips />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/join" element={<JoinCampaign />} />
      </Routes>
    </Router>
  );
}

export default App;
