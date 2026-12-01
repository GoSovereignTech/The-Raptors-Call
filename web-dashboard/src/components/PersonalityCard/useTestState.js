import { useState, useEffect } from 'react';

export const useTestState = (testId, questionCount) => {
  const [answers, setAnswers] = useState(() => {
    const saved = localStorage.getItem(`test_${testId}`);
    return saved ? JSON.parse(saved) : Array(questionCount).fill(null);
  });

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Calculate progress
    const answered = answers.filter(a => a !== null).length;
    setProgress((answered / questionCount) * 100);
  }, [answers]);

  return {
    answers,
    progress,
    setAnswer: (index, value) => {
      const newAnswers = [...answers];
      newAnswers[index] = value;
      setAnswers(newAnswers);
    }
  };
};