// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useTranslation } from 'react-i18next';
// import '../components/styles/index.css';

// const Dashboard = (props) => {
//     const storedUser = localStorage.getItem('rto_user');
//     const [user, setUser] = useState(props.user || (storedUser ? JSON.parse(storedUser) : null));
// //   const [user, setUser] = useState(props.user || JSON.parse(localStorage.getItem('rto_user')));
//   const [records, setRecords] = useState([]);
//   const { t } = useTranslation();

//   useEffect(() => {
//     const fetchResults = async () => {
//       try {
//         // const res = await axios.get(`http://localhost:5000/api/dashboard?email=${user.email}`);
//         const res = await axios.get(`http://localhost:5000/api/dashboard?email=${user.emailId}`);
//         setRecords(res.data);
//       } catch (err) {
//         console.error('Error loading dashboard:', err);
//       }
//     };

//     // if (user?.email) {
//     //   fetchResults();
//     // }
//     if (user?.emailId) {
//       fetchResults();
//     }
//   }, [user]);

//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`http://localhost:5000/api/dashboard/delete/${id}`);
//       setRecords(records.filter((r) => r._id !== id));
//     } catch (err) {
//       console.error('Delete failed:', err);
//     }
//   };

//   return (
//     <div className="container" style={{marginTop:'60px'}}>
//       {/* <h2>{t('dashboard')} - {user?.username}</h2> */}
//       <h2 style={{color:'blue' , marginBottom:'20px' , fontFamily:'verdana',fontWeight:'bold',fontSize:'35px'}}>{t('dashboard')} - {user?.userName}</h2>
//       {records.length === 0 ? (
//         <p style={{color:'red'}}>No exam records found.</p>
//       ) : (
//         <div className="card" style={{marginTop:'60px'}}>
//           <table className="dashboard-table">
//             <thead>
//               <tr>
//                 <th>#</th>
//                 <th>Marks</th>
//                 <th>Performance</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {records.map((rec, idx) => (
//                 <tr key={rec._id}>
//                   <td>{idx + 1}</td>
//                   <td>{rec.score}/15</td>
//                   <td>
//                     <span className={`performance-tag ${rec.score >= 11 ? 'good' : 'bad'}`}>
//                       {rec.score >= 11 ? 'Good' : 'Bad'}
//                     </span>
//                   </td>
//                   <td>
//                     <button onClick={() => handleDelete(rec._id)} className="btn btn-danger">
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Dashboard;





















import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import '../components/styles/index.css';


// First Show Username After Login  , Then If You Give Timer Exam After Login Then This Result With Bad Or Good Show Result Table With Delete Button
// After Click Delete Then Delete From Localhost and In Also MongoDb .

const Dashboard = (props) => {
  const storedUser = localStorage.getItem('rto_user');
  const [user, setUser] = useState(props.user || (storedUser ? JSON.parse(storedUser) : null));
  const [records, setRecords] = useState([]);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/dashboard?email=${user.emailId}`);
        setRecords(res.data);
      } catch (err) {
        console.error('Error loading dashboard:', err);
      }
    };

    if (user?.emailId) {
      fetchResults();
    }
  }, [user]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/dashboard/delete/${id}`);
      setRecords(records.filter((r) => r._id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  return (
    <div className="container dashboard-container">
      <h2 className="dashboard-title">{t('dashboard')} - {user?.userName}</h2>
      {records.length === 0 ? (
        <p className="dashboard-no-records">No exam records found.</p>
      ) : (
        <div className="card dashboard-card">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Marks</th>
                <th>Performance</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {records.map((rec, idx) => (
                <tr key={rec._id}>
                  <td>{idx + 1}</td>
                  <td>{rec.score}/15</td>
                  <td>
                    <span className={`performance-tag ${rec.score >= 11 ? 'good' : 'bad'}`}>
                      {rec.score >= 11 ? 'Good' : 'Bad'}
                    </span>
                  </td>
                  <td>
                    <button onClick={() => handleDelete(rec._id)} className="btn btn-danger">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;