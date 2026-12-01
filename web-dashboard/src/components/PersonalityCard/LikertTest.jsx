// components/LikertTest.jsx
import React from 'react';
import TestWrapper from './TestWrapper.jsx';

const LikertTestContent = ({ config, updateProgress, onComplete }) => {
  // State and handlers for this specific test
  // ...
  
  return (
    <div>
      {/* Test content */}
    </div>
  );
};

const LikertTest = ({ config }) => {
  return (
    <TestWrapper title={config.title} testId={config.id}>
      {({ updateProgress, onComplete }) => (
        <LikertTestContent 
          config={config} 
          updateProgress={updateProgress}
          onComplete={onComplete}
        />
      )}
    </TestWrapper>
  );
};
export default LikertTest;