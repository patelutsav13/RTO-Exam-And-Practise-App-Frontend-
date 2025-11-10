// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useTranslation } from 'react-i18next';
// import '../components/styles/index.css';

// const LearnQuestions = ({ language }) => {
//   const [questions, setQuestions] = useState([]);
//   const [current, setCurrent] = useState(0);
//   const { t } = useTranslation();

//   useEffect(() => {
//     const fetchQuestions = async () => {
//       try {
//         const res = await axios.get('http://localhost:5000/api/questions');
//         setQuestions(res.data);
//       } catch (err) {
//         console.error('Error fetching questions:', err);
//       }
//     };

//     fetchQuestions();
//   }, []);

//   const handleNext = () => {
//     if (current < questions.length - 1) setCurrent(current + 1);
//   };

//   const handlePrev = () => {
//     if (current > 0) setCurrent(current - 1);
//   };

//   if (questions.length === 0) return <p>Loading questions...</p>;

//   const q = questions[current];

//   return (
//     <div className="container question-box">
//       <h2 style={{color:'red', marginBottom:'20px'}}>{t('learn_questions')}</h2>
//       <div>
//         <p style={{color:'blue'}}><strong>Q{current + 1}: {q.questionText}</strong></p>
//         <ul className="options-list">
//           {q.options.map((opt, idx) => (
//             <li key={idx}>
//               <label className={`option ${opt === q.correctAnswer ? 'correct' : ''}`}>
//                 <input
//                   type="radio"
//                   checked={opt === q.correctAnswer}
//                   readOnly
//                 />
//                 {' '}
//                 {opt}
//               </label>
//             </li>
//           ))}
//         </ul>
//         <div className="btn-group">
//           <button className="btn" onClick={handlePrev} disabled={current === 0}>← Prev</button>
//           <button className="btn" onClick={handleNext} disabled={current === questions.length - 1}>Next →</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LearnQuestions;





// This Page Fetch Data From MongoDb Who Have Already Inserted Questions and Options With Right Ans and Next , Prev Button Also Have For Reading.

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import '../components/styles/index.css';

const LearnQuestions = ({ language }) => {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/questions');
        setQuestions(res.data);
      } catch (err) {
        console.error('Error fetching questions:', err);
      }
    };

    fetchQuestions();
  }, []);

  const handleNext = () => {
    if (current < questions.length - 1) setCurrent(current + 1);
  };

  const handlePrev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  if (questions.length === 0) return <p>Loading questions...</p>;

  const q = questions[current];

  return (
    <div className="container question-box learn-questions-container">
      <h2 className="learn-questions-title">{t('learn_questions')}</h2>
      <div>
        <p className="learn-questions-question"><strong>Q{current + 1}: {q.questionText}</strong></p>
        <ul className="options-list">
          {q.options.map((opt, idx) => (
            <li key={idx}>
              <label className={`option ${opt === q.correctAnswer ? 'correct' : ''}`}>
                <input
                  type="radio"
                  checked={opt === q.correctAnswer}
                  readOnly
                />
                {' '}
                {opt}
              </label>
            </li>
          ))}
        </ul>
        <div className="btn-group">
          <button className="btn" onClick={handlePrev} disabled={current === 0}>← Prev</button>
          <button className="btn" onClick={handleNext} disabled={current === questions.length - 1}>Next →</button>
        </div>
      </div>
    </div>
  );
};

export default LearnQuestions;