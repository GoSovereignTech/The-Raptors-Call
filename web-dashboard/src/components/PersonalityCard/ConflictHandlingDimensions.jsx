

  /*
  
           the “Avoiding” approach (at the lower left corner) and acting like there is no problem.
  
                  “Problem-solving” – this is where we problem solve and collaborate, persistently advocating for BOTH our own interests and wellbeing, what we want, as well as what the other person needs and wants.
                   Yielding” is prioritizing the other person’s needs at the expense of yours, 
                   “Forcing” at the lower right corner is the opposite, prioritizing your needs and interests at the expense of your partner’s.
  
                   Compromising , when you show intermediate concern for your own interest paired with intermediate concern for others, you might be engaging in “Compromising” by searching for a middle ground. 
                   
                   Notes #2: 
                   The Thomas-Kilmann model suggests five modes that guide individuals in resolving conflicts. These are collaborating, competing, compromising, accommodating, and avoiding.[4][5]
  
                    Collaborating means both sides are willing to cooperate and listen to others.
                    Competing means standing up for one's rights and defending what one believes is correct.
                    Compromising means the parties seek a better, mutually-acceptable solution, finding "a middle ground".
                    Accommodating means that one yields to another's point of view.
                    Avoiding is where a solution is delayed or avoided altogether.
  
                    */
     /*
Below is a breakdown of conflict management styles, their potential to escalate or resolve conflict, and personality tests that can predict damaging approaches. I’ll also include actionable solutions to mitigate harmful behaviors.

Common Conflict Management Styles
Based on models like the Thomas-Kilmann Conflict Mode Instrument (TKI) and Rahim’s Organizational Conflict Inventory (ROCI-II):

Avoiding
  Behavior: Ignores conflict, withdraws, or delays addressing issues.
  Risk: Unresolved resentment, passive aggression, and long-term relationship erosion.
Competing (Dominating)
  Behavior: Prioritizes winning over collaboration; uses power, aggression, or intimidation.
  Risk: Escalates conflict, damages trust, and breeds resentment.
Accommodating
  Behavior: Yields to others’ needs to “keep peace.”
  Risk: Self-suppression, burnout, and unresolved personal boundaries.
Compromising
  Behavior: Seeks middle-ground solutions where both parties sacrifice something.
  Risk: Superficial fixes that may not address root causes.
Collaborating
  Behavior: Works with others to find mutually beneficial solutions.
  Strength: Builds trust and resolves underlying issues (ideal but time-intensive).
Passive-Aggressive
  Behavior: Indirect hostility (e.g., sarcasm, silent treatment, sabotage).
  Risk: Toxic communication patterns and escalating mistrust.
*/

// live-free/src/components/PersonalityCard/ConflictHandlingDimensions.jsx
import { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
import "./PersonalityCard.css";

const ConflictHandlingDimension = () => {
  const [answers, setAnswers] = useState(Array(20).fill(null));
  const [showResults, setShowResults] = useState(false);

  // Question to dimension mapping
  const dimensionMap = {
    yielding: [0, 5, 10, 15],    // Q1, Q6, Q11, Q16
    compromising: [1, 6, 11, 16], // Q2, Q7, Q12, Q17
    forcing: [2, 7, 12, 17],     // Q3, Q8, Q13, Q18
    problemSolving: [3, 8, 13, 18], // Q4, Q9, Q14, Q19
    avoiding: [4, 9, 14, 19]     // Q5, Q10, Q15, Q20
  };

  const questions = [
    "I give in to the wishes of the other party.",
    "I try to realize a middle-of-the-road solution.",
    "I push my own point of view.",
    "I examine issues until I find a solution that really satisfies me and the other party.",
    "I avoid confrontation about our differences.",
    "I concur with the other party.",
    "I emphasize that we have to find a compromise solution.",
    "I search for gains.",
    "I stand for my own and other's goals and interests.",
    "I avoid differences of opinion as much as possible.",
    "I try to accommodate the other party.",
    "I insist that we both give in a little.",
    "I fight for a good outcome for myself.",
    "I examine ideas from both sides to find a mutually optimal solution.",
    "I try to make differences seem less severe.",
    "I adapt to the parties' goals and interests.",
    "I strive whenever possible toward a 50-50 compromise.",
    "I do everything to win.",
    "I work out a solution that serves my own and the other's interests as well as possible.",
    "I try to avoid a confrontation with the other."
  ];



  
    const conflict = {
      Acc:{
        name: "Accommodating/Yielding",
        description:"means that one yields to another's point of view.",
        behavior: "Yields to others’ needs to “keep peace.”",
        risk: "Self-suppression, burnout, and unresolved personal boundaries."
      },
      Avo:{
        name: "Avoiding",
        behavior: "Ignores conflict, withdraws, or delays addressing issues Might be appropriate in some scenarios but not appropriate in other scenarios.",
        risk: "Unresolved resentment, passive aggression, and long-term relationship erosion."
      },
      Col: {
        name:"Collaborating/Problem Solving",
        behavior: "Works with others to find mutually beneficial solutions.",
        strength: "Builds trust and resolves underlying issues (ideal but time-intensive).",
        risk: "might not be appropriate to the situation",
        description: "means persistently advocating for BOTH our own interests and wellbeing, what we want, as well as what the other person needs and wants"
      },
      Com:{
        name:"Competing/Forcing/Dominating",
        description: "prioritizing your needs and interests at the expense of your partner’s",
        behavior: "Prioritizes winning over collaboration; uses power, aggression, or intimidation.",
        risk: "Escalates conflict, damages trust, and breeds resentment."
      },
      Compr:{
        name:"Compromising",
        description:"means the parties seek a better, mutually-acceptable solution, finding a middle ground",
        behavior: "Seeks middle-ground solutions where both parties sacrifice something.",
        risk: "Superficial fixes that may not address root causes."
      }
  
     
  };

  const handleAnswer = (questionIndex, value) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = parseInt(value);
    setAnswers(newAnswers);
  };

  const calculateScore = (dimension) => {
    return dimensionMap[dimension].reduce((sum, index) => sum + (answers[index] || 0), 0);
  };

  const getInterpretation = (dimension, score) => {
    const ranges = {
      yielding: { high: 14, medium: 9, low: 4 },
      compromising: { high: 17, medium: 11, low: 4 },
      forcing: { high: 15, medium: 9, low: 4 },
      problemSolving: { high: 17, medium: 11, low: 4 },
      avoiding: { high: 13, medium: 8, low: 4 }
    };

    if (score >= ranges[dimension].high) return 'High';
    if (score >= ranges[dimension].medium) return 'Medium';
    return 'Low';
  };

  const getResults = () => {
    const dimensions = ['yielding', 'compromising', 'forcing', 'problemSolving', 'avoiding'];
    const results = dimensions.map(dimension => ({
      name: dimension,
      score: calculateScore(dimension),
      interpretation: getInterpretation(dimension, calculateScore(dimension))
    })).sort((a, b) => b.score - a.score);

    return {
      predominant: results[0],
      secondary: results[1],
      allResults: results
    };
  };

  const { predominant, secondary, allResults } = showResults ? getResults() : {};

  const arPresetAnswers = [
      1,3,4,3,2,
      3,5,2,4,5,
      4,2,3,1,4,
      2,3,1,1,4
  ];
  const handlePreset=()=>{
    let newAnswers = [...answers];
    for (var i = 0; i<20; i++) {
       newAnswers[i] = parseInt(arPresetAnswers[i]);
    }
    setAnswers(newAnswers);
    console.log("newAnswers = ", newAnswers);
  }
  return (
    <div className="container text-white mx-auto p-4 PersonalityTestContainer" 
        style={{
            "color": "#fffff",
            "margin": "0 auto",
            "maxWidth": "650px",
            "background": "rgb(125, 107, 191)"
        }}>

      <h1 className="text-2xl font-bold mb-4">Test for Conflict Handling</h1>
      
      {!showResults ? (
        <>
          <div className="mb-6">
            <h4 className="font-bold mb-0">Purpose:</h4>
            <p>This self-assessment helps identify your preferred conflict-management style.</p>
         
            <h4 className="font-bold  mb-0">Instructions:</h4>
            <p>Read each statements below and select the response that you believe best reflects your position regarding each statement.  </p>
            <div className='d-flex justify-content-end'>
                <span className="px-1 text-center">1<br/>Not at all </span>
                <span className="px-1 text-center">2<br/>Seldom </span>
                <span className="px-1 text-center">3<br/>Sometimes </span>
                <span className="px-1 text-center">4<br/>Often </span>
                <span className="px-1 text-center">5<br/>Almost Always </span>
            </div>
            


          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead style={{"color":"#7d6bbf"}}>
                <tr>
                  <th className="text-left py-2 px-3">Statement</th>
                  <th className="px-2">1</th>
                  <th className="px-2">2</th>
                  <th className="px-2">3</th>
                  <th className="px-2">4</th>
                  <th className="px-2">5</th>
                </tr>
              </thead>
              <tbody>
                {questions.map((question, index) => (
                  <tr key={index} className="border-t">
                    <td className="py-2 px-3">{index + 1}. {question}</td>
                    {[1, 2, 3, 4, 5].map((value) => (
                      <td key={value} className="text-center py-2">
                        <input
                          type="radio"
                          name={`q${index}`}
                          value={value}
                          checked={answers[index] === value}
                          onChange={() => handleAnswer(index, value)}
                          className="form-radio h-4 w-4"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            onClick={() => setShowResults(true)}
            disabled={answers.some(a => a === null)}
            className="mt-6 bg-blue-500 text-white px-6 py-2 rounded disabled:opacity-50"
          >
            Show Results
          </button>
           <button className="primary" onClick={handlePreset}> Preset</button>
        </>
      ) : (
        <div className="results-section">
          <h2 className="text-xl font-bold mb-4">Your Results</h2>
          
          {allResults.map((result) => (
            <div
              key={result.name}
              className={`p-4 mb-4 rounded-lg ${
                result.name === predominant.name || result.name === secondary.name
                  ? 'bg-green-100 border-2 border-green-500'
                  : 'bg-gray-100'
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold capitalize">{result.name}</h3>
                {result.interpretation && (
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {result.interpretation} ({result.score} points)
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 mb-2">
                {dimensionDefinitions[result.name]}
              </p>
              <div className="text-sm">
                {result.interpretation} range: {getRangeText(result.name)}
              </div>
            </div>
          ))}
          
        </div>
       
      )}
    </div>
  );
};

const dimensionDefinitions = {
  yielding: "Yielding involves giving in completely to the other side's wishes...",
  compromising: "Compromising involves looking for a position where losses are offset...",
  forcing: "Forcing tries to win the conflict at the other's expense...",
  problemSolving: "Problem solving tries to find a mutually beneficial solution...",
  avoiding: "Avoiding tries to smooth over or avoid conflict situations..."
};

const getRangeText = (dimension) => {
  const ranges = {
    yielding: "High: 14-20, Medium: 9-13, Low: 4-8",
    compromising: "High: 17-20, Medium: 11-16, Low: 4-10",
    forcing: "High: 15-20, Medium: 9-14, Low: 4-8",
    problemSolving: "High: 17-20, Medium: 11-16, Low: 4-10",
    avoiding: "High: 13-20, Medium: 8-12, Low: 4-7"
  };
  return ranges[dimension];
};

export default ConflictHandlingDimension;