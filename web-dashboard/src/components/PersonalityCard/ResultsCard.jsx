// ResultsCard.jsx
import React from 'react';

const ResultsCard = ({ 
  title, 
  score, 
  maxScore,
  interpretation, 
  challenges, 
  recommendations 
}) => {
  const percentage = Math.round((score / maxScore) * 100);
  
  return (
    <div className="results-card">
      <h3 className="text-center mb-4">{title} Results</h3>
      
      <div className="score-summary text-center mb-4">
        <h4>Your Score: {score}/{maxScore}</h4>
        <div className="progress mt-2" style={{ height: '20px' }}>
          <div 
            className="progress-bar" 
            role="progressbar" 
            style={{ width: `${percentage}%` }}
            aria-valuenow={percentage}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            {percentage}%
          </div>
        </div>
        <p className="mt-2"><strong>Interpretation:</strong> {interpretation}</p>
      </div>

      {challenges && challenges.length > 0 && (
        <div className="challenges-section mb-4">
          <h5>Personalized Challenges:</h5>
          <ul>
            {challenges.map((challenge, i) => (
              <li key={i}>{challenge}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="recommendations">
        <h5>Recommended Resources:</h5>
        <ul>
          {recommendations.map((rec, i) => (
            <li key={i}>{rec}</li>
          ))}
        </ul>
      </div>

      <div className="text-center mt-4">
        <button 
          className="btn btn-outline-primary me-2"
          onClick={() => window.location.reload()}
        >
          Retake Test
        </button>
        <button className="btn btn-primary">
          Save Results
        </button>
      </div>
    </div>
  );
};

export default ResultsCard;