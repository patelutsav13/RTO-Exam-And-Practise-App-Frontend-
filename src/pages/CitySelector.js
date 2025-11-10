// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
// import '../components/styles/index.css';
// const CitySelector = ({ selectedCity, setSelectedCity, selectedLanguage, setSelectedLanguage }) => {
//   const { t, i18n } = useTranslation();
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (selectedCity && selectedLanguage) {
//       i18n.changeLanguage(selectedLanguage); // update i18n
//       navigate('/drivingschools');
//     } else {
//       alert('Please select both city and language');
//     }
//   };

//   return (
//     <div className="container">
//       <h2 style={{color:'red', marginBottom:'30px'}}>{t('select_city')}</h2>

//       <form onSubmit={handleSubmit} className='login-form'>
//         <label>
//           {t('select_city')}:
//           <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)} required>
//             <option value="">-- Select City --</option>
//             <option value="Ahmedabad">Ahmedabad</option>
//             <option value="Surat">Surat</option>
//             <option value="Vadodara">Vadodara</option>
//             <option value="Mahesana">Mahesana</option>
//             <option value="Gandhinagar">Gandhinagar</option>
//             <option value="Bharuch">Bharuch</option>
//           </select>
//         </label>

//         <label>
//           {t('select_language')}:
//           <select value={selectedLanguage} onChange={(e) => setSelectedLanguage(e.target.value)} required>
//             <option value="en">English</option>
//             <option value="hi">हिंदी</option>
//             <option value="gu">ગુજરાતી</option>
//           </select>
//         </label>

//         <button type="submit">{t('submit')}</button>
//       </form>
//     </div>
//   );
// };

// export default CitySelector;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import '../components/styles/index.css';

// This Is Select City From Dropdwon and Choose Languaes From JSON (ENG , HIN , GUJ).
const CitySelector = ({ selectedCity, setSelectedCity, selectedLanguage, setSelectedLanguage }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedCity && selectedLanguage) {
      i18n.changeLanguage(selectedLanguage); 
      navigate('/drivingschools');
    } else {
      alert('Please select both city and language');
    }
  };


// Form For City Selections After This Goto DrivingSchools.js For Show DrivingSchools Details.

  return (
    <div className="container city-selector-container">
      <h2 className="city-selector-title">{t('select_city')}</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <label>
          {t('select_city')}:
          <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)} required>
            <option value="">-- Select City --</option>
            <option value="Ahmedabad">Ahmedabad</option>
            <option value="Surat">Surat</option>
            <option value="Vadodara">Vadodara</option>
            <option value="Mahesana">Mahesana</option>
            <option value="Gandhinagar">Gandhinagar</option>
            <option value="Bharuch">Bharuch</option>
          </select>
        </label>
        <label>
          {t('select_language')}:
          <select value={selectedLanguage} onChange={(e) => setSelectedLanguage(e.target.value)} required>
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="gu">ગુજરાતી</option>
          </select>
        </label>
        <button type="submit">{t('submit')}</button>
      </form>
    </div>
  );
};

export default CitySelector;