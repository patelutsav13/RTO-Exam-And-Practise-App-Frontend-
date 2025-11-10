// // client/src/pages/Signup.js
// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
// import '../components/styles/index.css';
// const Signup = () => {
//   const { t } = useTranslation();
//   const [form, setForm] = useState({
//     // username: '',
//     // email: '',
//     userName: '',
//     emailId: '',
//     password: '',
//     confirmPassword: ''
//   });
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSignup = async (e) => {
//     e.preventDefault();

//     if (form.password !== form.confirmPassword) {
//       return setError('Passwords do not match!');
//     }

//     try {
//       await axios.post('http://localhost:5000/api/signup', {
//         // username: form.username,
//         // email: form.email,
//         userName: form.userName,
//         emailId: form.emailId,
//         password: form.password
//       });
//       navigate('/login');
//     } catch (err) {
//     //   setError('Signup failed. Username or Email may already be in use.');
//     setError(err.response?.data?.msg || 'Signup failed');
//     }
//   };

//   return (
//     <div className="signup-page" style={{ maxWidth: '400px', margin: '40px auto' }}>
//       <h2>{t('signup')}</h2>
//       <form onSubmit={handleSignup}>
//         <label>Username:
//           {/* <input type="text" name="username" value={form.username} onChange={handleChange} required /> */}
//           <input type="text" name="userName" value={form.userName} onChange={handleChange} required />

//         </label><br />

//         <label>Email:
//           {/* <input type="email" name="email" value={form.email} onChange={handleChange} required /> */}
//           <input type="email" name="emailId" value={form.emailId} onChange={handleChange} required />
//         </label><br />

//         <label>Password:
//           <input type="password" name="password" value={form.password} onChange={handleChange} required />
//         </label><br />

//         <label>Confirm Password:
//           <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required />
//         </label><br />

//         <button type="submit">Signup</button>
//       </form>

//       {error && <p style={{ color: 'red' }}>{error}</p>}

//       <p>Already have an account? <a href="/login">Login</a></p>
//     </div>
//   );
// };

// export default Signup;



import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import '../components/styles/index.css';

const Signup = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    userName: '',
    emailId: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      return setError('Passwords do not match!');
    }
    try {
      await axios.post('http://localhost:5000/api/signup', {
        userName: form.userName,
        emailId: form.emailId,
        password: form.password
      });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.msg || 'Signup failed');
    }
  };

  return (
    <div className="signup-page">
      <h2>{t('signup')}</h2>
      <form onSubmit={handleSignup}>
        <label>
          Username:
          <input type="text" name="userName" value={form.userName} onChange={handleChange} required />
        </label>
        <br />
        <label>
          Email:
          <input type="email" name="emailId" value={form.emailId} onChange={handleChange} required />
        </label>
        <br />
        <label>
          Password:
          <input type="password" name="password" value={form.password} onChange={handleChange} required />
        </label>
        <br />
        <label>
          Confirm Password:
          <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required />
        </label>
        <br />
        <button type="submit">Signup</button>
      </form>
      {error && <p className="signup-error">{error}</p>}
      <p>
        Already have an account? <a href="/login">Login</a>
      </p>
    </div>
  );
};

export default Signup;