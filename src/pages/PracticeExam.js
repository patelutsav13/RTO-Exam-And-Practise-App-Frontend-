// client/src/pages/PracticeExam.js
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useTranslation } from 'react-i18next';
// import '../components/styles/index.css';

// const PracticeExam = ({ language }) => {
//   const [questions, setQuestions] = useState([]);
//   const [current, setCurrent] = useState(0);
//   const [answers, setAnswers] = useState({});
//   const { t } = useTranslation();

//   useEffect(() => {
//     const fetchPracticeQuestions = async () => {
//       try {
//         const res = await axios.get('http://localhost:5000/api/practice');
//         setQuestions(res.data);
//       } catch (err) {
//         console.error('Error fetching practice questions:', err);
//       }
//     };
//     fetchPracticeQuestions();
//   }, []);

//   const handleAnswer = (index, option) => {
//     setAnswers({ ...answers, [index]: option });
//   };

//   const handleNext = () => {
//     if (current < questions.length - 1) setCurrent(current + 1);
//   };

//   const handlePrev = () => {
//     if (current > 0) setCurrent(current - 1);
//   };

//   const getResult = () => {
//     let correct = 0;
//     questions.forEach((q, i) => {
//       if (answers[i] === q.correctAnswer) correct++;
//     });
//     return correct;
//   };

//   if (questions.length === 0) return <p>Loading questions...</p>;

//   const q = questions[current];
//   const totalCorrect = getResult();
//   const totalWrong = Object.keys(answers).length - totalCorrect;

//   const getResultMessage = () => {
//     if (totalCorrect >= 13) return t('you_are_genius');
//     if (totalCorrect >= 9) return t('you_are_close');
//     return t('better_luck');
//   };

//   return (
//     <div className="practice-exam question-box" style={{ padding: '20px', maxWidth: '700px', margin: 'auto' , marginTop:'60px' }}>
//       <h2 style={{color:'red'}}>{t('practice_exam')}</h2>

//       <p style={{marginTop:'20px' , color:'blue'}}><strong>Q{current + 1}: {q.questionText}</strong></p>

//       <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
//         {q.options.map((opt, idx) => (
//           <li key={idx}>
//             <label>
//               <input
//                 type="radio"
//                 name={`question-${current}`}
//                 checked={answers[current] === opt}
//                 onChange={() => handleAnswer(current, opt)}
//               />{' '}
//               {opt}
//             </label>
//           </li>
//         ))}
//       </ul>

//       <div style={{ marginTop: '20px' }}>
//         <button onClick={handlePrev} disabled={current === 0} style={{height:'30px' , width:'80px' , fontFamily:'verdana',fontSize:'20px',fontWeight:'bold' , color:'red'}} >Prev ← </button>
//         <button onClick={handleNext} disabled={current === questions.length - 1} style={{height:'30px' , width:'80px' , marginLeft: '30px' , fontFamily:'verdana',
//           fontSize:'20px',fontWeight:'bold' , color:'blue' }}>Next →</button>
//       </div>

//       <div style={{ marginTop: '30px' }}>
//         <button style={{ background: 'green', color: 'white' , height:'30px' , width:'80px' , fontFamily:'verdana',fontSize:'20px',fontWeight:'bold' }}>
//           ✅ {totalCorrect}
//         </button>
//         <button style={{ background: 'red', color: 'white', marginLeft: '30px' , height:'30px' , width:'80px' ,fontFamily:'verdana',fontSize:'20px',fontWeight:'bold'  }}>
//           ❌ {totalWrong}
//         </button>
//       </div>

//       {current === questions.length - 1 && (
//         <div style={{ marginTop: '20px', fontSize: '20px', color: 'blue' }}>
//           <strong>{getResultMessage()}</strong>
//         </div>
//       )}
//     </div>
//   );
// };

// export default PracticeExam;


// Question.aggregate([{ $sample: { size: 15 } }])









// This Page Fetch Random Data From MongoDb Who Have Already Inserted Questions and Options With  Prev Button Also Have For Practive If Ans is Right Then 
// Green Button Count or Wrong then Red Button Count With Next Prev Button , After All According To Your Perfomance Then show Text For Your Result.


import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import '../components/styles/index.css';

const PracticeExam = ({ language }) => {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const { t } = useTranslation();

  useEffect(() => {
    const fetchPracticeQuestions = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/practice');
        setQuestions(res.data);
      } catch (err) {
        console.error('Error fetching practice questions:', err);
      }
    };
    fetchPracticeQuestions();
  }, []);

  const handleAnswer = (index, option) => {
    setAnswers({ ...answers, [index]: option });
  };

  const handleNext = () => {
    if (current < questions.length - 1) setCurrent(current + 1);
  };

  const handlePrev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  const getResult = () => {
    let correct = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) correct++;
    });
    return correct;
  };

  if (questions.length === 0) return <p>Loading questions...</p>;

  const q = questions[current];
  const totalCorrect = getResult();
  const totalWrong = Object.keys(answers).length - totalCorrect;

  const getResultMessage = () => {
    if (totalCorrect >= 13) return t('you_are_genius');
    if (totalCorrect >= 9) return t('you_are_close');
    return t('better_luck');
  };

  return (
    <div className="practice-exam question-box practice-exam-container">
      <h2 className="practice-exam-title">{t('practice_exam')}</h2>
      <p className="practice-exam-question">
        <strong>Q{current + 1}: {q.questionText}</strong>
      </p>
      <ul className="practice-exam-options">
        {q.options.map((opt, idx) => (
          <li key={idx}>
            <label>
              <input
                type="radio"
                name={`question-${current}`}
                checked={answers[current] === opt}
                onChange={() => handleAnswer(current, opt)}
              />{' '}
              {opt}
            </label>
          </li>
        ))}
      </ul>
      <div className="practice-exam-btn-group">
        <button onClick={handlePrev} disabled={current === 0} className="practice-exam-prev-btn">
          Prev ←
        </button>
        <button onClick={handleNext} disabled={current === questions.length - 1} className="practice-exam-next-btn">
          Next →
        </button>
      </div>
      <div className="practice-exam-results">
        <button className="practice-exam-correct-btn">✅ {totalCorrect}</button>
        <button className="practice-exam-wrong-btn">❌ {totalWrong}</button>
      </div>
      {current === questions.length - 1 && (
        <div className="practice-exam-message">
          <strong>{getResultMessage()}</strong>
        </div>
      )}
    </div>
  );
};

export default PracticeExam;