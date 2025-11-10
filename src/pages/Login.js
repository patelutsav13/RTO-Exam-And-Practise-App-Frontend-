// // client/src/pages/Login.js
// import React, { useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
// import '../components/styles/index.css';
// const Login = ({ setUser }) => {
//   const { t } = useTranslation();
// //   const [form, setForm] = useState({ username: '', password: '' });
//   const [form, setForm] = useState({ userName: '', password: '' });
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post('http://localhost:5000/api/login', form);
//       const { token, user } = res.data;
//     //   localStorage.setItem('token', token);
//     localStorage.setItem('rto_user', JSON.stringify(user));  
//     setUser(user);
//       navigate('/dashboard');
//     } catch (err) {
//       setError('🚨 Login failed. Please check your credentials.');
//     }
//   };

//   return (
//     <div className="container" style={{ maxWidth: '400px', margin: '40px auto' }}>
//       <h2>{t('login')}</h2>
//       <form onSubmit={handleLogin} className='login-form'>
//         <label>Username:
//           {/* <input type="text" name="username" value={form.username} onChange={handleChange} required /> */}
//           <input type="text" name="userName" value={form.userName} onChange={handleChange} required />
//         </label><br />

//         <label>Password:
//           <input type="password" name="password" value={form.password} onChange={handleChange} required />
//         </label><br />

//         <button type="submit">Login</button>

//       </form>

//       {error && <p style={{ color: 'red' }}>{error}</p>}
      
//       <p>Don't have an account? <a href="/signup">Signup</a></p>
//     </div>
//   );
// };

// export default Login;


import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import '../components/styles/index.css';

const Login = ({ setUser }) => {
  const { t } = useTranslation();
  const [form, setForm] = useState({ userName: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/login', form);
      const { token, user } = res.data;
      localStorage.setItem('rto_user', JSON.stringify(user));
      setUser(user);
      navigate('/dashboard');
    } catch (err) {
      setError('🚨 Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="container login-container">
      <h2>{t('login')}</h2>
      <form onSubmit={handleLogin} className="login-form">
        <label>
          Username:
          <input type="text" name="userName" value={form.userName} onChange={handleChange} required />
        </label>
        <br />
        <label>
          Password:
          <input type="password" name="password" value={form.password} onChange={handleChange} required />
        </label>
        <br />
        <button type="submit">Login</button>
      </form>
      {error && <p className="login-error">{error}</p>}
      <p>
        Don't have an account? <a href="/signup">Signup</a>
      </p>
    </div>
  );
};

export default Login;