// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useTranslation } from 'react-i18next';
// import '../components/styles/index.css';

// const DrivingSchools = ({ city }) => {
//   const [schools, setSchools] = useState([]);
//   const [selectedSchool, setSelectedSchool] = useState(null);
//   const { t } = useTranslation();

//   useEffect(() => {
//     const fetchSchools = async () => {
//       try {
//         const res = await axios.get(`http://localhost:5000/api/drivingschools?city=${city}`);
//         setSchools(res.data);
//       } catch (err) {
//         console.error('Error fetching schools:', err);
//       }
//     };

//     if (city) fetchSchools();
//   }, [city]);

//   return (
//     <div className="container" style={{marginTop:'60px'}}>
//       <h2 style={{color:'blue'}}>{t('driving_schools')} - {city}</h2>

//       {schools.length === 0 ? (
//         <p style={{color:'red'}}>No schools found in this city.</p>
//       ) : (
//         <ul className="school-list" style={{marginTop:'20px'}}>
//           {schools.map((school, idx) => (
//             <li key={idx} className="card school-card" style={{backgroundColor:'lightgrey'}}>
//               <strong>{school.name}</strong> <br />
//               <span>{t('address')}: {school.address}</span> <br />
//               <button className="btn" onClick={() => setSelectedSchool(school)}>More Details</button>
//             </li>
//           ))}
//         </ul>
//       )}

//       {selectedSchool && (
//       <div className="card school-details" style={{backgroundColor:'lightcyan'}}>
//       <h3>🏫 {selectedSchool.name}</h3>
//       <p><strong>📍 Address:</strong> {selectedSchool.address}</p>
//       <p><strong>📞 Phone:</strong> {selectedSchool.phone}</p>
//       <p><strong>💰 Fees:</strong> {selectedSchool.fee}</p>
//       <p><strong>🗓️ Practice Days:</strong> {selectedSchool.practiceDays}</p>
//       <p><strong>✅ Trial Included:</strong> {
//         selectedSchool.practiceDays.toLowerCase().includes('without')
//           ? 'No'
//           : 'Yes'
//       }</p>
//     </div>
//   )}

//     </div>
//   );
// };

// export default DrivingSchools;












import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import '../components/styles/index.css';

const DrivingSchools = ({ city }) => {
  const [schools, setSchools] = useState([]);
  const [selectedSchool, setSelectedSchool] = useState(null);
  const { t } = useTranslation();


  // This Driving School Data Fetch From MongoDb Database , In This Already Entered Data .

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/drivingschools?city=${city}`);
        setSchools(res.data);
      } catch (err) {
        console.error('Error fetching schools:', err);
      }
    };

    if (city) fetchSchools();
  }, [city]);


  // In This First Show Only Driving School Name And Location in All Langs . After Click More Details Then Show Other Details With Name and Location
  // Mobile No , Address , Practise Days , Fees and All Info
  
  return (
    <div className="container driving-schools-container">
      <h2 className="driving-schools-title">{t('driving_schools')} - {city}</h2>
      {schools.length === 0 ? (
        <p className="driving-schools-no-schools">No schools found in this city.</p>
      ) : (
        <ul className="school-list driving-schools-list">
          {schools.map((school, idx) => (
            <li key={idx} className="card school-card">
              <strong>{school.name}</strong> <br />
              <span>{t('address')}: {school.address}</span> <br />
              <button className="btn" onClick={() => setSelectedSchool(school)}>More Details</button>
            </li>
          ))}
        </ul>
      )}
      {selectedSchool && (
        <div className="card school-details">
          <h3>🏫 {selectedSchool.name}</h3>
          <p><strong>📍 Address:</strong> {selectedSchool.address}</p>
          <p><strong>📞 Phone:</strong> {selectedSchool.phone}</p>
          <p><strong>💰 Fees:</strong> {selectedSchool.fee}</p>
          <p><strong>🗓️ Practice Days:</strong> {selectedSchool.practiceDays}</p>
          <p>
            <strong>✅ Trial Included:</strong>{' '}
            {selectedSchool.practiceDays.toLowerCase().includes('without') ? 'No' : 'Yes'}
          </p>
        </div>
      )}
    </div>
  );
};

export default DrivingSchools;