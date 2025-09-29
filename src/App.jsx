import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { UserProvider } from './components/UserContext'
import Header from './components/Header'
import UserForm from './components/UserForm'
import Question from './components/Question'
import Results from './components/Results'
import './App.css'

const questions = [
  {
    question: "What's your favorite color?",
    options: ["Red 🔴", "Blue 🔵", "Green 🟢", "Yellow 🟡"],
  },
];

const keywords = {
  Fire: "fire",
  Water: "water",
  Earth: "earth",
  Air: "air",
};

const elements = {
  "Red 🔴": "Fire",
  "Blue 🔵": "Water",
  "Green 🟢": "Earth",
  "Yellow 🟡": "Air",
  // Continue mapping all your possible options to a keyword
};

function App() {
  const [answers, setAnswers] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userName, setUserName] = useState('');
  const [element, setElement] = useState('');
  const [artwork, setArtwork] = useState(null);

  function handleAnswer(answer) {
    setAnswers([...answers, answer]);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  }

  function handleUserFormSubmit(name) {
    setUserName(name);
  }

  function determineElement(answers) {
    const counts = {};
    answers.forEach(function(answer) {
      const element = elements[answer];
      counts[element] = (counts[element] || 0) + 1;
    });
    return Object.keys(counts).reduce(function(a, b) {
      return counts[a] > counts[b] ? a : b
    });
  }

  function resetQuiz() {
    setAnswers([]);
    setCurrentQuestionIndex(0);
    setElement('');
    setArtwork(null);
  }

  // fetchImage - Met Museum API integration
  async function fetchArtwork(keyword) {
    try {
      console.log('Fetching artwork for:', keyword);
      
      // Search for objects related to the keyword
      const searchResponse = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/search?q=${keyword}&hasImages=true`);
      const searchData = await searchResponse.json();
      
      if (searchData.objectIDs && searchData.objectIDs.length > 0) {
        // Get a random object from the first 10 results
        const randomIndex = Math.floor(Math.random() * Math.min(10, searchData.objectIDs.length));
        const objectID = searchData.objectIDs[randomIndex];
        
        // Fetch detailed information about the object
        const objectResponse = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}`);
        const objectData = await objectResponse.json();
        
        // Only set artwork if it has a primary image
        if (objectData.primaryImage) {
          setArtwork({
            title: objectData.title || 'Untitled',
            primaryImage: objectData.primaryImage,
            artistDisplayName: objectData.artistDisplayName || 'Unknown Artist',
            objectDate: objectData.objectDate || 'Date Unknown'
          });
        } else {
          setArtwork(null);
        }
      } else {
        setArtwork(null);
      }
    } catch (error) {
      console.error('Error fetching artwork:', error);
      setArtwork(null);
    }
  }

  // useEffect to handle quiz completion
  useEffect(
    function () {
      if (currentQuestionIndex === questions.length) {
        const selectedElement = determineElement(answers);
        setElement(selectedElement);
        fetchArtwork(keywords[selectedElement]);
      }
    },
    [currentQuestionIndex]
  );

  const progressPercentage = Math.round((currentQuestionIndex / questions.length) * 100);

  return (
    <Router>
      <UserProvider value={{ name: userName, setName: setUserName }}>
        <div>
          <Header />
          <div style={{ width: '100%', backgroundColor: '#e0e0e0', height: '10px', marginBottom: '20px' }}>
            <div
              style={{
                width: `${progressPercentage}%`,
                backgroundColor: '#007bff',
                height: '100%',
                transition: 'width 0.3s ease-in-out',
              }}
            ></div>
          </div>
          <Routes>
            <Route path="/" element={<UserForm onSubmit={handleUserFormSubmit} />} />
            <Route
              path="/quiz"
              element={
                currentQuestionIndex < questions.length ? (
                  <Question 
                    question={questions[currentQuestionIndex].question} 
                    options={questions[currentQuestionIndex].options} 
                    onAnswer={handleAnswer} 
                  />
                ) : (
                  <Results element={element} artwork={artwork} resetQuiz={resetQuiz} />
                )
              }
            />
          </Routes>
        </div>
      </UserProvider>
    </Router>
  );
}

export default App
