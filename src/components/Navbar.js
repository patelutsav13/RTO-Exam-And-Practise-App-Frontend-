// // client/src/components/Navbar.js
// import React from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';


// const Navbar = ({ user }) => {
//   const { t, i18n } = useTranslation();
//   const navigate = useNavigate();


//   const handleLogout = () => {
//     localStorage.removeItem('rto_user');
//     localStorage.removeItem('token'); 

//     navigate('/login');
//     window.location.reload(); 
//   };
//   const changeLanguage = (e) => {
//     i18n.changeLanguage(e.target.value);
//   };

//   return (
//     <nav className="navbar">
//       <div className="navbar-left">
//         <h2>{t('app_title')}</h2>
//       </div>

//       <div className="navbar-center">
//         <Link to="/">{t('select_city')}</Link>
//         <Link to="/learn">{t('learn_questions')}</Link>
//         <Link to="/practice">{t('practice_exam')}</Link>
//         <Link to="/timerexam">{t('timer_exam')}</Link>
//         <Link to="/dashboard">{t('dashboard')}</Link>
//       </div>

//       <div className="navbar-right">
//         <select onChange={changeLanguage}>
//           <option value="en">English</option>
//           <option value="hi">हिंदी</option>
//           <option value="gu">ગુજરાતી</option>
//         </select>
//         {user ? (
//           <button onClick={handleLogout}>{t('logout')}</button>
//         ) : (
//           <>
//             <Link to="/login">{t('login')}</Link>
//             <Link to="/signup">{t('signup')}</Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Navbar = ({ user, setUser }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('rto_user');
    localStorage.removeItem('token');
    setUser(null); 
    navigate('/login');
  };

  const changeLanguage = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
  <div>
    <nav className="navbar">
      <div className="navbar-left">
        <h2>{t('app_title')}</h2>
      </div>

      <div className="navbar-center">
        <Link to="/">{t('select_city')}</Link>
        <Link to="/learn">{t('learn_questions')}</Link>
        <Link to="/practice">{t('practice_exam')}</Link>
        <Link to="/timerexam">{t('timer_exam')}</Link>
        {/* <Link to="/symbols">{t('traffic_symbols')}</Link> */}
        <Link to="/symbols">{t('traffic_symbols') || 'Traffic Symbols'}</Link>
        <Link to="/dashboard">{t('dashboard')}</Link>
        <Link to="/ExamForm">{t('ExamForm')}</Link>
      </div>

      <div className="navbar-right">
        <select onChange={changeLanguage}  style={{color:'red', fontFamily:'verdana',fontSize:'20px',backgroundColor:'white'}}>
          <option value="en">English</option>
          <option value="hi">हिंदी</option>
          <option value="gu">ગુજરાતી</option>
        </select>
        {user ? (
          <button onClick={handleLogout} style={{color:'red', fontFamily:'cambria',fontSize:'20px',}}>{t('logout')}</button>
        ) : (
          <>
            <Link to="/login">{t('login')}</Link>
            <Link to="/signup">{t('signup')}</Link>
          </>
        )}
      </div>
    </nav>
      <Link
      to="/trial-rules"
    style={{
    color: 'blue',
    fontSize: '20px',
    height: '50px',
    width: '140px',
    backgroundColor: 'lightblue',
    fontWeight: 'bold',
    marginTop: '50px',
    marginLeft:'20px',
    fontFamily: 'verdana',
    textDecoration: 'none',
    border: '2px solid black',
    borderRadius: '10%',
    display: 'inline-block',
    textAlign: 'center',
    lineHeight: '50px'
    }}
    >
      {t('TrialRules')}
  </Link>

  </div>
    
    
  );
};

export default Navbar;
