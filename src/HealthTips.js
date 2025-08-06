import React, { useState } from 'react';
import './HealthTips.css';

function HealthTips() {
  const tips = [
    {
      title: 'Drink lots of water',
      content: 'Hydration helps flush out toxins and reduce cravings caused by nicotine withdrawal.'
    },
    {
      title: 'Stay active and walk daily',
      content: 'Regular exercise boosts endorphins, distracts you from cravings, and supports lung recovery.'
    },
    {
      title: 'Avoid triggers like stress',
      content: 'Practice relaxation techniques like meditation or deep breathing to manage stress.'
    },
    {
      title: 'Seek support from family or helplines',
      content: 'Connecting with others helps you stay motivated and reduces chances of relapse.'
    },
    {
      title: 'Chew gum or eat healthy snacks',
      content: 'Keeping your mouth busy can help manage oral fixation and reduce the urge to smoke.'
    },
    {
      title: 'Set a quit date and stick to it',
      content: 'Mark a date on the calendar and mentally prepare for your smoke-free journey.'
    },
    {
      title: 'Use nicotine patches or gum',
      content: 'These can ease withdrawal symptoms and double your chances of quitting successfully.'
    },
    {
      title: 'Reward yourself for milestones',
      content: 'Celebrate small victories to stay motivated and track your progress over time.'
    }
  ];

  const [selectedTipIndex, setSelectedTipIndex] = useState(null);

  return (
    <div className="health-tips-container">
      <h2>Health Tips to Quit Smoking</h2>
      <div className="tips-grid">
        {tips.map((tip, index) => (
          <div
            key={index}
            className={`tip-card ${selectedTipIndex === index ? 'active' : ''}`}
            onClick={() => setSelectedTipIndex(index)}
          >
            {tip.title}
          </div>
        ))}
      </div>

      {selectedTipIndex !== null && (
        <div className="tip-detail">
          <h3>{tips[selectedTipIndex].title}</h3>
          <p>{tips[selectedTipIndex].content}</p>
        </div>
      )}
    </div>
  );
}

export default HealthTips;
