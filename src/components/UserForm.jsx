import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from './UserContext';

export default function UserForm() {
  const [inputName, setInputName] = useState('');
  const { setName } = useContext(UserContext);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setName(inputName);  // Set the name in context
    navigate('/quiz');  // Navigate to quiz page using React Router
  }

  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: '0 auto' }} aria-label="User Name Form">
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', fontSize: '1.2rem' }}>
            Enter your name to get started:
          </label>
          <input
            type="text"
            id="name"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            placeholder="Your name here..."
            required
            aria-required="true"
            aria-label="Name Input"
            style={{
              width: '100%',
              padding: '0.75rem',
              fontSize: '1rem',
              border: '2px solid #ddd',
              borderRadius: '4px',
              outline: 'none',
              transition: 'border-color 0.3s'
            }}
          />
        </div>
        <button
          type="submit"
          disabled={!inputName.trim()}
          aria-disabled={!inputName.trim()}
          style={{
            backgroundColor: inputName.trim() ? '#007bff' : '#ccc',
            color: 'white',
            padding: '0.75rem 2rem',
            fontSize: '1.1rem',
            border: 'none',
            borderRadius: '4px',
            cursor: inputName.trim() ? 'pointer' : 'not-allowed',
            transition: 'background-color 0.3s'
          }}
        >
          Start Quiz
        </button>
      </form>
    </div>
  );
}
