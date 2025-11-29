import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function Home() {
  return (
    <div className="page home">
      <h1>Welcome to LoveWise</h1>
      <p>Your personal relationship advisor. Get advice, tips, and guidance!</p>
      <Link to="/advice" className="btn">Get Advice</Link>
    </div>
  );
}

function Advice() {
  const [question, setQuestion] = React.useState("");
  const [answer, setAnswer] = React.useState("");

  const handleAdvice = () => {
    // Simple static advice logic
    const advices = [
      "Communication is key.",
      "Listen more than you speak.",
      "Give space and respect boundaries.",
      "Honesty builds trust.",
      "Small gestures matter."
    ];
    const randomAdvice = advices[Math.floor(Math.random() * advices.length)];
    setAnswer(randomAdvice);
  };

  return (
    <div className="page advice">
      <h1>Ask Your Question</h1>
      <textarea
        placeholder="Write your relationship question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      ></textarea>
      <button onClick={handleAdvice} className="btn">Get Advice</button>
      {answer && <p className="answer">{answer}</p>}
    </div>
  );
}

function Tips() {
  const tips = [
    "Always communicate openly.",
    "Respect each other's space.",
    "Celebrate small moments together.",
    "Never go to bed angry.",
    "Show appreciation daily."
  ];

  return (
    <div className="page tips">
      <h1>Relationship Tips</h1>
      <ul>
        {tips.map((tip, idx) => (
          <li key={idx}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}

function Contact() {
  return (
    <div className="page contact">
      <h1>Contact Us</h1>
      <form>
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" required></textarea>
        <button type="submit" className="btn">Send Message</button>
      </form>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <header>
        <div className="logo">LoveWise</div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/advice">Advice</Link>
          <Link to="/tips">Tips</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/advice" element={<Advice />} />
        <Route path="/tips" element={<Tips />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer>
        <p>&copy; {new Date().getFullYear()} LoveWise. All rights reserved.</p>
      </footer>
    </Router>
  );
}
