// import React from 'react';

// const TrialRules = () => {
//   return (
//     <div style={{marginLeft:'30px' , marginRight:'20px' , border:'2px solid black' , marginTop:'10px'}}>
//         <div style={{ display: 'flex', width: '100%', padding: '20px' }}>
//       {/* Left: Car Trial Track */}
//       <div style={{ width: '50%', padding: '10px' }}>
//         <h1 style={{ color: 'blue', textAlign: 'center' }}>Car Trial Track</h1>
//         <img
//           src="/images/car-track.png"
//           alt="Car Trial Track"
//           style={{ width: '100%', borderRadius: '10px', marginBottom: '20px' }}
//         />
//         <h2 style={{ color: 'black' }}>Rules:</h2>
//         <ol style={{ color: 'red', fontWeight: 'bold' }}>
//           <li>Wear seatbelt at all times.</li>
//           <li>Drive within the track boundaries.</li>
//           <li>Stop completely at stop lines.</li>
//           <li>Use indicators properly.</li>
//           <li>No harsh braking or sudden turns.</li>
//         </ol>
//       </div>

//       {/* Right: Bike Trial Track */}
//       <div style={{ width: '50%', padding: '10px' }}>
//         <h1 style={{ color: 'blue', textAlign: 'center' }}>Bike Trial Track</h1>
//         <img
//           src="/images/bike-track.png"
//           alt="Bike Trial Track"
//           style={{ width: '80%', borderRadius: '10px', marginBottom: '20px' }}
//         />
//         <h2 style={{ color: 'black' }}>Rules:</h2>
//         <ol style={{ color: 'red', fontWeight: 'bold' }}>
//           <li>Wear helmet at all times.</li>
//           <li>Balance bike through the track curves.</li>
//           <li>Follow speed limits.</li>
//           <li>Use hand signals where applicable.</li>
//           <li>Do not skid or accelerate too fast.</li>
//         </ol>
//       </div>
//     </div>

//     </div>    
// );
// };

// export default TrialRules;






// Page Show Both 2 and 4 Wheelers Vehicle Track Image and Rules.

import React from 'react';

const TrialRules = () => {
  return (
    <div className="trial-rules-container">
      <div className="trial-rules-flex">
        <div className="trial-rules-car-section">
          <h1 className="trial-rules-car-title">Car Trial Track</h1>
          <img
            src="/images/car-track.png"
            alt="Car Trial Track"
            className="trial-rules-car-img"
          />
          <h2 className="trial-rules-rules-title">Rules:</h2>
          <ol className="trial-rules-car-rules">
            <li>Wear seatbelt at all times.</li>
            <li>Drive within the track boundaries.</li>
            <li>Stop completely at stop lines.</li>
            <li>Use indicators properly.</li>
            <li>No harsh braking or sudden turns.</li>
          </ol>
        </div>
        <div className="trial-rules-bike-section">
          <h1 className="trial-rules-bike-title">Bike Trial Track</h1>
          <img
            src="/images/bike-track.png"
            alt="Bike Trial Track"
            className="trial-rules-bike-img"
          />
          <h2 className="trial-rules-rules-title">Rules:</h2>
          <ol className="trial-rules-bike-rules">
            <li>Wear helmet at all times.</li>
            <li>Balance bike through the track curves.</li>
            <li>Follow speed limits.</li>
            <li>Use hand signals where applicable.</li>
            <li>Do not skid or accelerate too fast.</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default TrialRules;