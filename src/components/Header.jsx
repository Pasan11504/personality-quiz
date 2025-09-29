import { Link } from 'react-router-dom';

function Header() {
  return (
    <header style={{ textAlign: 'center', padding: '2rem 0', backgroundColor: '#f0f0f0' }}>
      <h1 style={{ fontSize: '3rem', margin: '0', fontWeight: 'bold', color: '#333' }}>
        Which Element Are You?
      </h1>
      <p style={{ fontSize: '1.2rem', margin: '0.5rem 0 2rem 0', color: '#666' }}>
        (based on completely random things)
      </p>
      <nav>
        <Link 
          to="/" 
          style={{ 
            textDecoration: 'none', 
            color: '#333', 
            fontSize: '1.5rem', 
            margin: '0 2rem',
            fontWeight: '500'
          }}
        >
          Home
        </Link>
        <Link 
          to="/quiz" 
          style={{ 
            textDecoration: 'none', 
            color: '#333', 
            fontSize: '1.5rem', 
            margin: '0 2rem',
            fontWeight: '500'
          }}
        >
          Quiz
        </Link>
      </nav>
    </header>
  );
}

export default Header;
