


import './App.css';

function App() {
  const openResume = () => {
    window.open("https://drive.google.com/file/d/1BAcXt3ojwJAk8aBbqoOiVusP1rNKbJXO/view?usp=sharing", "_blank");
  };

  return (
    <div className="center-container">
      <button onClick={openResume}>Resume</button>
    </div>
  );
}

export default App;

