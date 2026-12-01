import React from 'react';
 

const LikertQuestion = (  question, index, value, onChange=() => {}) =>{

    return (
        <div className="Personality__LikertQuestion-wrap mb-4">
            <div className="Personality__LikertQuestion-question"> 
                <p>{index + 1}. {question.text}</p>
            </div>
            <div className="d-flex justify-content-center">
                {[0, 1, 2, 3, 4].map((option) => (
                <label 
                    key={option} 
                    className={`likert-option ${value === option ? 'checked' : ''}`}
                >
                    <input
                    type="radio"
                    name={`question-${index}`}
                    value={option}
                    checked={value === option}
                    onChange={() => onChange(index, option)}
                    className="visually-hidden"
                    />
                    <span className="option-number">{option}</span>
                    <span className="option-label">
                    {question.scale ? question.scale[option] : option}
                    </span>
                </label>
                ))}
            </div>
        </div>
    )
};
export default LikertQuestion;