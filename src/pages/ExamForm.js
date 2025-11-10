// // src/components/ExamForm.js
// import React, { useState } from 'react';
// // import '../styles/ExamForm.css';
// import '../components/styles/index.css';
// import axios from 'axios';
// const ExamForm = () => {
//   const [formData, setFormData] = useState({
//     state: '',
//     rtoOffice: '',
//     pincode: '',
//     aadhar: '',
//     aadharAppNo: '',
//     fname: '',
//     mname: '',
//     lname: '',
//     relation: '',
//     relFname: '',
//     relMname: '',
//     relLname: '',
//     fullName: '',
//     gender: '',
//     dob: '',
//     birthPlace: '',
//     bloodGroup: '',
//     qualification: '',
//     phone: '',
//     email: '',
//     addrState: '',
//     district: '',
//     addrPincode: '',
//     paymentType: '',
//     amount: '1350'
//   });

//   const [message, setMessage] = useState('');

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post('http://localhost:5001/api/exam-form', formData);
//       setMessage(res.data.message);
//     } catch (err) {
//       setMessage('Submission failed');
//     }
//   };

//   return (
//     <div className="exam-form-container">
//       <h2 className="form-title">Online RTO Exam Form</h2>
//       <form onSubmit={handleSubmit} className="exam-form">
//         <div className="flex-three">
//           <div><label>State</label><select name="state" onChange={handleChange} required><option>Gujarat</option></select></div>
//           <div><label>RTO Office</label><select name="rtoOffice" onChange={handleChange} required><option>Ahmedabad</option>
//           <option>Mahesana</option>
//           <option>Surat</option>
//           <option>Vadodara</option>
//           <option>Anannd</option></select></div>
//           <div><label>Pincode</label><input name="pincode" type="text" onChange={handleChange} required /></div>
//         </div>

//         <fieldset><legend>Personal Details</legend>
//           <input name="aadhar" type="number" placeholder="Aadhar Number" onChange={handleChange} required />
//           <input name="aadharAppNo" type="number" placeholder="Aadhar Application Number" onChange={handleChange} required />
//           <div className="flex-three">
//             <input name="fname" placeholder="First Name" onChange={handleChange} required />
//             <input name="mname" placeholder="Middle Name" onChange={handleChange} required />
//             <input name="lname" placeholder="Last Name" onChange={handleChange} required />
//           </div>
//           <label>Relation</label>
//           <select name="relation" onChange={handleChange} required><option>Father</option><option>Mother</option></select>
//           <div className="flex-three">
//             <input name="relFname" placeholder="First Name" onChange={handleChange} required />
//             <input name="relMname" placeholder="Middle Name" onChange={handleChange} required />
//             <input name="relLname" placeholder="Last Name" onChange={handleChange} required />
//           </div>
//           <input name="fullName" placeholder="Full Name As Per Records" onChange={handleChange} required />
//           <select name="gender" onChange={handleChange} required><option>Male</option><option>Female</option></select>
//           <input name="dob" type="date" onChange={handleChange} required />
//           <input name="birthPlace" placeholder="Place of Birth" onChange={handleChange} required />
//           <input name="bloodGroup" placeholder="Blood Group" onChange={handleChange} />
//           <select name="qualification" onChange={handleChange}><option>10th</option><option>12th</option><option>Graduate</option></select>
//           <input name="phone" placeholder="Phone Number" type="tel" pattern="[0-9]{10}" onChange={handleChange} required />
//           <input name="email" placeholder="Email ID" type="email" onChange={handleChange} required />
//         </fieldset>

//         <fieldset><legend>Address</legend>
//           <input name="addrState" placeholder="State" onChange={handleChange} required />
//           <input name="district" placeholder="District" onChange={handleChange} required />
//           <input name="addrPincode" placeholder="Pincode" onChange={handleChange} required />
//         </fieldset>

//         <fieldset><legend>Payment</legend>
//           <label>Payment Type</label>
//           <select name="paymentType" onChange={handleChange} required>
//             <option>UPI</option>
//             <option>Debit Card</option>
//             <option>Net Banking</option>
//           </select>
//           <p>Scan QR Code and Enter Amount</p>
//           <img src="/images/qr.png" alt="QR Code" className="qr-code" />
//           <input name="amount" type="text" value={formData.amount} readOnly />
//         </fieldset>

//         <button type="submit" className="submit-btn">Submit</button>
//         {message && <p className="message">{message}</p>}
//       </form>
//     </div>
//   );
// };


// export default ExamForm;















import React, { useState } from 'react';
import '../components/styles/ExamForm.css';
import axios from 'axios';

const ExamForm = () => {
  const [formData, setFormData] = useState({
    state: '',
    rtoOffice: '',
    pincode: '',
    aadhar: '',
    aadharAppNo: '',
    fname: '',
    mname: '',
    lname: '',
    relation: '',
    relFname: '',
    relMname: '',
    relLname: '',
    fullName: '',
    gender: '',
    dob: '',
    birthPlace: '',
    bloodGroup: '',
    qualification: '',
    phone: '',
    email: '',
    addrState: '',
    district: '',
    addrPincode: '',
    paymentType: '',
    amount: '1350'
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5001/api/exam-form', formData);
      setMessage(res.data.message);
    } catch (err) {
      setMessage('Submission failed');
    }
  };


// This Page Have Onli Exam Form With Diffrent Details After Submit In You Gmail Comes Mail Of Sucessefully Submited and Exam Date And Time ....
  
  return (
    <div className="exam-form-container">
      <h2 className="form-title">Online RTO Exam Form</h2>
      <form onSubmit={handleSubmit} className="exam-form">
        <div className="flex-three">
          <div>
            <label>State</label>
            <select name="state" onChange={handleChange} required>
              <option>Gujarat</option>
            </select>
          </div>
          <div>
            <label>RTO Office</label>
            <select name="rtoOffice" onChange={handleChange} required>
              <option>Ahmedabad</option>
              <option>Mahesana</option>
              <option>Surat</option>
              <option>Vadodara</option>
              <option>Anannd</option>
            </select>
          </div>
          <div>
            <label>Pincode</label>
            <input name="pincode" type="text" onChange={handleChange} required />
          </div>
        </div>
        <fieldset>
          <legend>Personal Details</legend>
          <input name="aadhar" type="number" placeholder="Aadhar Number" onChange={handleChange} required />
          <input name="aadharAppNo" type="number" placeholder="Aadhar Application Number" onChange={handleChange} required />
          <div className="flex-three">
            <input name="fname" placeholder="First Name" onChange={handleChange} required />
            <input name="mname" placeholder="Middle Name" onChange={handleChange} required />
            <input name="lname" placeholder="Last Name" onChange={handleChange} required />
          </div>
          <label>Relation</label>
          <select name="relation" onChange={handleChange} required>
            <option>Father</option>
            <option>Mother</option>
          </select>
          <div className="flex-three">
            <input name="relFname" placeholder="First Name" onChange={handleChange} required />
            <input name="relMname" placeholder="Middle Name" onChange={handleChange} required />
            <input name="relLname" placeholder="Last Name" onChange={handleChange} required />
          </div>
          <input name="fullName" placeholder="Full Name As Per Records" onChange={handleChange} required />
          <select name="gender" onChange={handleChange} required>
            <option>Male</option>
            <option>Female</option>
          </select>
          <input name="dob" type="date" onChange={handleChange} required />
          <input name="birthPlace" placeholder="Place of Birth" onChange={handleChange} required />
          <input name="bloodGroup" placeholder="Blood Group" onChange={handleChange} />
          <select name="qualification" onChange={handleChange}>
            <option>10th</option>
            <option>12th</option>
            <option>Graduate</option>
          </select>
          <input name="phone" placeholder="Phone Number" type="tel" pattern="[0-9]{10}" onChange={handleChange} required />
          <input name="email" placeholder="Email ID" type="email" onChange={handleChange} required />
        </fieldset>
        <fieldset>
          <legend>Address</legend>
          <input name="addrState" placeholder="State" onChange={handleChange} required />
          <input name="district" placeholder="District" onChange={handleChange} required />
          <input name="addrPincode" placeholder="Pincode" onChange={handleChange} required />
        </fieldset>
        <fieldset>
          <legend>Payment</legend>
          <label>Payment Type</label>
          <select name="paymentType" onChange={handleChange} required>
            <option>UPI</option>
            <option>Debit Card</option>
            <option>Net Banking</option>
          </select>
          <p>Scan QR Code and Enter Amount</p>
          <img src="/images/qr.png" alt="QR Code" className="qr-code" />
          <input name="amount" type="text" value={formData.amount} readOnly />
        </fieldset>
        <button type="submit" className="submit-btn">Submit</button>
        {message && <p className="message">{message}</p>}
      </form>
    </div>
  );
};

export default ExamForm;