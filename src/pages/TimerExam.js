// // client/src/pages/TimerExam.js
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useTranslation } from 'react-i18next';
// import '../components/styles/index.css';

// const TimerExam = ({ user }) => {
//   const [questions, setQuestions] = useState([]);
//   const [current, setCurrent] = useState(0);
//   const [selected, setSelected] = useState({});
//   const [score, setScore] = useState(0);
//   const [timeLeft, setTimeLeft] = useState(59);
//   const [finished, setFinished] = useState(false);
//   const { t } = useTranslation();

//   useEffect(() => {
//     const fetchQuestions = async () => {
//       const res = await axios.get('http://localhost:5000/api/practice');
//       setQuestions(res.data);
//     };
//     fetchQuestions();
//   }, []);

//   useEffect(() => {
//     if (questions.length === 0 || finished) return;

//     const timer = setInterval(() => {
//       setTimeLeft((prev) => {
//         if (prev === 1) {
//           handleNext();
//           return 59;
//         }
//         return prev - 1;
//       });
//     }, 1000);

//     return () => clearInterval(timer);
//   }, [current, questions.length, finished]);

//   const handleNext = () => {
//     const answer = selected[current];
//     if (answer && answer === questions[current].correctAnswer) {
//       setScore((prev) => prev + 1);
//     }

//     if (current < questions.length - 1) {
//       setCurrent((prev) => prev + 1);
//       setTimeLeft(59);
//     } else {
//       setFinished(true);
//       submitResult();
//     }
//   };

//   const handleSelect = (value) => {
//     setSelected({ ...selected, [current]: value });
//   };

//   const submitResult = async () => {
//     try {
//       await axios.post('http://localhost:5000/api/timerexam/submit', {
//         // username: user?.username,
//         // email: user?.email,
//         userName: user?.userName,
//         emailId: user?.emailId,
//         score
//       });
//     } catch (err) {
//       console.error('Error submitting exam:', err);
//     }
//   };

//   if (questions.length === 0) return <p>Loading...</p>;

//   if (finished) {
//     return (
//       <div className="timer-result question-box" style={{ padding: '30px', textAlign: 'center',height:'200px',width:'500px',marginLeft:'700px', }}>
//         <h2>{t('your_score')}: {score}/15</h2>
//         <h3 style={{ color: score >= 11 ? 'green' : 'red' }}>
//           {score >= 11 ? t('you_are_pass') : t('you_are_fail')}
//         </h3>
//         <h3 style={{marginTop:'10px',color:'blue'}}>See Your Result in Your Dashboard</h3>
//       </div>
//     );
//   }

//   const q = questions[current];

//   return (
//     <div className="timer-exam question-box" style={{ padding: '20px', maxWidth: '700px', margin: 'auto' , marginTop:'60px' }}>
//       <h2 style={{color:'red'}}>{t('timer_exam')}</h2>
//       <div>
//         <p style={{color:'blue', marginTop:'20px'}}><strong>Q{current + 1}: {q.questionText}</strong></p>
//         <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
//           {q.options.map((opt, idx) => (
//             <li key={idx}>
//               <label>
//                 <input
//                   type="radio"
//                   name={`question-${current}`}
//                   onChange={() => handleSelect(opt)}
//                   checked={selected[current] === opt}
//                 />{' '}
//                 {opt}
//               </label>
//             </li>
//           ))}
//         </ul>

//         <p style={{ marginTop: '15px', color: 'crimson' }}>
//           ⏱️ Time Left: {timeLeft}s
//         </p>

//         <button onClick={handleNext} disabled={!selected[current]} className='btn btn-group'>
//           Next →
//         </button>
//       </div>
//     </div>
//   );
// };

// export default TimerExam;














// This Page Fetch Data From MongoDb Who Have Already Inserted Questions and Options With 59Sec Time For 1 Question Then Have Only Next Button After 15 Ques Show Mark 
// From 15 If > 11 then Show Pass Or Fiail And This Data Store in Dashboard.

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import '../components/styles/index.css';

const TimerExam = ({ user }) => {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState({});
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(59);
  const [finished, setFinished] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchQuestions = async () => {
      const res = await axios.get('http://localhost:5000/api/practice');
      setQuestions(res.data);
    };
    fetchQuestions();
  }, []);

  useEffect(() => {
    if (questions.length === 0 || finished) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === 1) {
          handleNext();
          return 59;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [current, questions.length, finished]);

  const handleNext = () => {
    const answer = selected[current];
    if (answer && answer === questions[current].correctAnswer) {
      setScore((prev) => prev + 1);
    }

    if (current < questions.length - 1) {
      setCurrent((prev) => prev + 1);
      setTimeLeft(59);
    } else {
      setFinished(true);
      submitResult();
    }
  };

  const handleSelect = (value) => {
    setSelected({ ...selected, [current]: value });
  };

  const submitResult = async () => {
    try {
      await axios.post('http://localhost:5000/api/timerexam/submit', {
        userName: user?.userName,
        emailId: user?.emailId,
        score
      });
    } catch (err) {
      console.error('Error submitting exam:', err);
    }
  };

  if (questions.length === 0) return <p>Loading...</p>;

  if (finished) {
    return (
      <div className="timer-result question-box timer-exam-result-container">
        <h2>{t('your_score')}: {score}/15</h2>
        <h3 className={`timer-exam-result-status ${score >= 11 ? 'timer-exam-pass' : 'timer-exam-fail'}`}>
          {score >= 11 ? t('you_are_pass') : t('you_are_fail')}
        </h3>
        <h3 className="timer-exam-dashboard-message">See Your Result in Your Dashboard</h3>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div className="timer-exam question-box timer-exam-container">
      <h2 className="timer-exam-title">{t('timer_exam')}</h2>
      <div>
        <p className="timer-exam-question">
          <strong>Q{current + 1}: {q.questionText}</strong>
        </p>
        <ul className="timer-exam-options">
          {q.options.map((opt, idx) => (
            <li key={idx}>
              <label>
                <input
                  type="radio"
                  name={`question-${current}`}
                  onChange={() => handleSelect(opt)}
                  checked={selected[current] === opt}
                />{' '}
                {opt}
              </label>
            </li>
          ))}
        </ul>
        <p className="timer-exam-time-left">⏱️ Time Left: {timeLeft}s</p>
        <button onClick={handleNext} disabled={!selected[current]} className="btn btn-group timer-exam-next-btn">
          Next →
        </button>
      </div>
    </div>
  );
};

export default TimerExam;