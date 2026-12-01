// GenericLikertTest.jsx
import React, { useState, useEffect } from 'react';
 
import TestWrapper from './TestWrapper.jsx';
import ResultsCard from './ResultsCard.jsx';
import LikertQuestion from "./LikertQuestion.jsx";
import {useTestState} from './useTestState.js';
// import { getChallenges } from "./challengesData.js";


/* the the list of personality tests 

Big 5 Personality Test
Communication Style
Love Languages
Moods 1 & 2
MNP
Attachment Style
Dutch Conflict Management Styles

The following i believe are all the likert tests 
1. Passive Aggressive scale
2. Emotional Regulation 
3. Empathy levels
4. Relationship Persistence 
5. Pessimism vs Optimism scale

 onComplete={(results) => console.log('TODO Results saved logic goes here ', results)}

*/
/*

config is expecting = { 
  instructions: "Answer the questions as honestly as you can to get the best personality challenges for you. "
  questions = [ {text:"" } ] 
  scoring : { ranges :[], maxScore } 
  title :"",
  recommendations : [],
  scale :  [{value, label}]
  
}; 
*/
export const LikertTestContent = ({ config, updateProgress, onComplete }) => {
  const [answers, setAnswers] = useState(Array(config.questions.length).fill(null));
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState(null);

  
  // Update progress as answers change
  useEffect(() => {
    const answered = answers.filter(a => a !== null).length;
    const progress = Math.round((answered / config.questions.length) * 100);
    updateProgress(progress);
  }, [answers, config.questions.length, updateProgress]);

  const handleAnswer = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = parseInt(value);
    setAnswers(newAnswers);
  };

  const calculateScore = () => {
    return config.questions.reduce((total, q, index) => {
      const answer = answers[index];
      if (answer === null) return total;
      return total + (q.isRev ? (4 - answer) : answer);
    }, 0);
  };

  const getResultData = () => {
    const score = calculateScore();
    const range = config.scoring.ranges.find(r => score <= r.max);
    return {
      score,
      label: range.label,
      challenges: range.challenges,
      interpretation: `${range.label} (${score}/${config.scoring.maxScore})`,
      maxScore: config.scoring.maxScore
    };
  };

  const handleSubmit = () => {
    if (answers.some(a => a === null)) {
      alert('Please answer all questions before submitting');
      return;
    }
    
    const resultData = getResultData();
    setResults(resultData);
    setShowResults(true);
    onComplete(resultData);
  };

  if (showResults && results) {
    return (
      <ResultsCard 
        title={config.title}
        score={results.score}
        maxScore={results.maxScore}
        interpretation={results.interpretation}
        challenges={results.challenges}
        recommendations={config.recommendations}
      />
    );
  }

  return (
    <div className="test-content"
     style={{"maxWidth":"490px", "margin":"16px auto"}}>
      <div className="instructions__wrap">
      <h3 className="instructions">{config.instructions}</h3>
      
      <div className="scale-labels d-flex justify-content-between mb-4">
        {Object.entries(config.scale).map(([value, label]) => (
          <div key={value} className="text-center">
            <div>{value}</div>
            <div className="small">{label}</div>
          </div>
        ))}
      </div>
      </div>



      <div className="questions-list">
        {config.questions.map((q, index) => (
          <div key={q.id} className="question-item mb-4">
            <div>
            <p className="question-text d-block mb-2">
             <b> {index + 1}. {q.text}</b>
            </p>
            <div className="options d-flex justify-content-between">
              {[0, 1, 2, 3, 4].map(value => (
                <div key={value} className="option-radio">
                  <input
                    id={`q${index}_${value}` }
                    type="radio"
                    name={`q${index}`}
                    value={value}
                    checked={answers[index] === value}
                    onChange={() => handleAnswer(index, value)}
                    className="me-1"
                  />
                  <label for={`q${index}_${value}`}>{value}</label>
                </div>
              ))}
            </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-4">
        <button 
          className="btn btn-primary btn-lg"
          onClick={handleSubmit}
          disabled={answers.some(a => a === null)}
        >
          Submit Answers
        </button>
      </div>
    </div>
  );
};


const GenericLikertTest = ({ config }) => {
  return (
    <TestWrapper
      title={config.titleAbbreviation}
      titleIcons={config?.titleIcons}
      testId={config.testId}
    >  
    {({ updateProgress, handleSubmit }) => (
        <LikertTestContent 
          config={config} 
          updateProgress={updateProgress}
          onComplete={handleSubmit}
        />
      )}
    </TestWrapper>
  );
};
export default GenericLikertTest;
  /*
  const { questions, scoring } = config;
  const { answers, progress, setAnswer } = useTestState(config.testId, questions.length);
  const [results, setResults] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const calculateScore = () => {
    return questions.reduce((total, q, index) => {
      const value = answers[index] || 0;
      return total + (q.isRev ? (4 - value) : value);
    }, 0);
  };
  const getResultData = () => {
    const score = calculateScore();
    const range = scoring.ranges.find(r => score <= r.max);
    return {
      score,
      label: range.label,
      challenges: range.challenges,
      interpretation: range.interpretation || `You scored ${score} which indicates ${range.label}`
    };
  };

  const handleSubmit = (handleTestSubmit) => {
    const resultData = getResultData();
    setResults(resultData);
    setShowResults(true);
    
    // Pass results to TestWrapper's save handler
    handleTestSubmit({
      testName: config.title,
      date: new Date().toISOString(),
      ...resultData
    });
  };
*/
