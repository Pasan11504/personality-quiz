import React, { useContext } from "react";
import { UserContext } from "./UserContext";
import { useNavigate } from "react-router-dom";

export default function Results({ element, artwork, resetQuiz }) {
  // reference the context for the "name".
  const { name } = useContext(UserContext);
  const navigate = useNavigate();

  function handleRetakeQuiz() {
    resetQuiz(); // Reset quiz state variables
    navigate("/");
  }

  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
        <strong>{name}</strong>, your element is: <strong>{element}</strong>
      </p>
      {artwork ? (
        <div className="artwork" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{artwork.title}</h2>
          <img 
            src={artwork.primaryImage} 
            alt={artwork.title} 
            style={{ 
              maxWidth: '100%', 
              height: 'auto', 
              borderRadius: '8px',
              marginBottom: '1rem',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
            }} 
          />
          <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>
            <strong>Artist:</strong> {artwork.artistDisplayName}
          </p>
          <p style={{ fontSize: '1rem', color: '#666' }}>
            <strong>Date:</strong> {artwork.objectDate}
          </p>
        </div>
      ) : (
        <p style={{ fontSize: '1.2rem', color: '#666' }}>No artwork found.</p>
      )}
      <button 
        onClick={handleRetakeQuiz} 
        style={{ 
          marginTop: '20px', 
          padding: '10px 20px', 
          fontSize: '1rem', 
          borderRadius: '5px', 
          backgroundColor: '#007bff', 
          color: 'white', 
          cursor: 'pointer', 
          border: 'none', 
          transition: 'background-color 0.3s'
        }}
      >
        Retake Quiz
      </button>
    </div>
  );
}
