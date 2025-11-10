import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import CitySelector from './pages/CitySelector';
import DrivingSchools from './pages/DrivingSchools';
import LearnQuestions from './pages/LearnQuestions';
import PracticeExam from './pages/PracticeExam';
import TimerExam from './pages/TimerExam';
import SymbolBook from './pages/SymbolBook';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ExamForm from './pages/ExamForm';
import TrialRules from './pages/TrialRules';
import './i18n'; // i18n config
import './components/styles/index.css';

const App = () => {
  const [user, setUser] = useState(null);
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  useEffect(() => {
    // Auto-login from localStorage if token exists
    const token = localStorage.getItem('token');
    // const storedUser = localStorage.getItem('user');
    const storedUser = localStorage.getItem('rto_user');
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <>
    <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route
          path="/"
          element={
            <CitySelector
              selectedCity={selectedCity}
              setSelectedCity={setSelectedCity}
              selectedLanguage={selectedLanguage}
              setSelectedLanguage={setSelectedLanguage}
            />
          }
        />
        <Route path="/drivingschools" element={<DrivingSchools city={selectedCity} />} />
        <Route path="/learn" element={<LearnQuestions language={selectedLanguage} />} />
        <Route path="/practice" element={<PracticeExam language={selectedLanguage} />} />
        <Route path="/timerexam" element={<TimerExam user={user} />} />
        <Route path="/symbols" element={<SymbolBook language={selectedLanguage} />} />
        <Route path="/dashboard" element={<Dashboard user={user} />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/examform" element={<ExamForm language={selectedLanguage} />} />
        <Route path="/trial-rules" element={<TrialRules />} />
      </Routes>
    </>
  );
};

export default App;
