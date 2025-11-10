// // // client/src/pages/SymbolBook.js
// // import React, { useEffect, useState } from 'react';
// // import axios from 'axios';
// // import { useTranslation } from 'react-i18next';
// // import '../components/styles/index.css';

// // const SymbolBook = ({ language }) => {
// //   const [symbols, setSymbols] = useState([]);
// //   const [current, setCurrent] = useState(0);
// //   const { t } = useTranslation();

// //   useEffect(() => {
// //     const fetchSymbols = async () => {
// //       try {
// //         const res = await axios.get('http://localhost:5000/api/symbols');
// //         setSymbols(res.data);
// //       } catch (err) {
// //         console.error('Error loading symbols:', err);
// //       }
// //     };

// //     fetchSymbols();
// //   }, []);

// //   const handleNext = () => {
// //     if (current < symbols.length - 1) setCurrent(current + 1);
// //   };

// //   const handlePrev = () => {
// //     if (current > 0) setCurrent(current - 1);
// //   };

// //   if (symbols.length === 0) return <p>Loading symbols...</p>;

// //   const symbol = symbols[current];

// //   return (
// //     <div className="symbol-book" style={{ padding: '20px', maxWidth: '700px', margin: 'auto' }}>
// //       <h2>{t('symbols')}</h2>

// //       <div style={{ border: '1px solid #ccc', padding: '20px', textAlign: 'center' }}>
// //         <img
// //           src={symbol.imageURL}
// //           alt={symbol.name}
// //           style={{ width: '150px', height: '150px', objectFit: 'contain' }}
// //         />
// //         <h3>{symbol.name}</h3>
// //         <p>{symbol.explanation}</p>
// //       </div>

// //       <div style={{ marginTop: '20px' }}>
// //         <button onClick={handlePrev} disabled={current === 0}>← Prev</button>
// //         <button onClick={handleNext} disabled={current === symbols.length - 1}>Next →</button>
// //       </div>
// //     </div>
// //   );
// // };

// // export default SymbolBook;


// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useTranslation } from 'react-i18next';
// import '../components/styles/index.css';
// const SymbolBook = ({ language }) => {
//   const [symbols, setSymbols] = useState([]);
//   const [current, setCurrent] = useState(0);
//   const { t } = useTranslation();

//   useEffect(() => {
//     const fetchSymbols = async () => {
//       try {
//         const res = await axios.get(`http://localhost:5000/api/symbols?lang=${language || 'en'}`);
//         setSymbols(res.data);
//       } catch (err) {
//         console.error('Error loading symbols:', err);
//       }
//     };

//     fetchSymbols();
//   }, [language]);

//   const handleNext = () => {
//     if (current < symbols.length - 1) setCurrent(current + 1);
//   };

//   const handlePrev = () => {
//     if (current > 0) setCurrent(current - 1);
//   };

//   if (symbols.length === 0) return <p style={{ textAlign: 'center', marginTop: '30px' }}>Loading symbols...</p>;

//   const symbol = symbols[current];

//   return (
//     <div className="symbol-book" style={{ padding: '20px', maxWidth: '700px', margin: 'auto' }}>
//       <h2 style={{ textAlign: 'center' , color:'red',marginBottom:'20px'}}>{t('symbols') || 'Traffic Symbols'}</h2>

//       <div style={{
//         border: '1px solid #ccc',
//         padding: '20px',
//         textAlign: 'center',
//         borderRadius: '10px',
//         boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
//       }}>
//         <img src={symbol.imageUrl} alt={symbol.title} style={{ width: '150px', height: '150px', objectFit: 'contain' }}/>
//         <h3 style={{ marginTop: '10px' , color:'blue',marginBottom:'10px' }}>{symbol.title}</h3>
//         <p style={{ fontSize: '26px', color: 'black' }}>જવાબ : {symbol.description}</p>
//       </div>

//       <div style={{ marginTop: '20px', textAlign: 'center' }}>
//         <button onClick={handlePrev} disabled={current === 0} className="btn" style={{ marginRight: '10px' }}>
//           ← Prev
//         </button>
//         <button onClick={handleNext} disabled={current === symbols.length - 1} className="btn">
//           Next →
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SymbolBook;









// This Page Fetch Data From MongoDb Who Have Already Inserted Image Of Sign and Title and More Descriptions of Sign With Next , Prev Button Also Have For Reading.


import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import '../components/styles/index.css';

const SymbolBook = ({ language }) => {
  const [symbols, setSymbols] = useState([]);
  const [current, setCurrent] = useState(0);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchSymbols = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/symbols?lang=${language || 'en'}`);
        setSymbols(res.data);
      } catch (err) {
        console.error('Error loading symbols:', err);
      }
    };

    fetchSymbols();
  }, [language]);

  const handleNext = () => {
    if (current < symbols.length - 1) setCurrent(current + 1);
  };

  const handlePrev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  if (symbols.length === 0) return <p className="symbol-book-loading">Loading symbols...</p>;

  const symbol = symbols[current];

  return (
    <div className="symbol-book">
      <h2 className="symbol-book-title">{t('symbols') || 'Traffic Symbols'}</h2>
      <div className="symbol-book-card">
        <img src={symbol.imageUrl} alt={symbol.title} className="symbol-book-img" />
        <h3 className="symbol-book-subtitle">{symbol.title}</h3>
        <p className="symbol-book-description">જવાબ : {symbol.description}</p>
      </div>
      <div className="symbol-book-btn-group">
        <button onClick={handlePrev} disabled={current === 0} className="btn symbol-book-prev-btn">
          ← Prev
        </button>
        <button onClick={handleNext} disabled={current === symbols.length - 1} className="btn symbol-book-next-btn">
          Next →
        </button>
      </div>
    </div>
  );
};

export default SymbolBook;