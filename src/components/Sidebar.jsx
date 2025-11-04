import React from 'react'
import './Sidebar.css'

function Sidebar({ open, onClose, onQuestionClick }) {
  const quickQuestions = [
    "What is a variable?",
    "How do loops work?",
    "Explain functions",
    "What are arrays?",
    "How do I handle errors?"
  ]

  const topics = [
    { icon: "📝", name: "Variables", id: "variables" },
    { icon: "🔄", name: "Loops", id: "loops" },
    { icon: "⚙️", name: "Functions", id: "functions" },
    { icon: "🔀", name: "Conditionals", id: "conditionals" },
    { icon: "📋", name: "Arrays", id: "arrays" },
    { icon: "📦", name: "Objects", id: "objects" },
    { icon: "🏗️", name: "Classes", id: "classes" },
    { icon: "⚠️", name: "Error Handling", id: "error-handling" }
  ]

  return (
    <>
      {open && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Learning Topics</h2>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        
        <nav className="sidebar-nav">
          <div className="nav-section">
            <h3>Quick Questions</h3>
            <div className="quick-questions">
              {quickQuestions.map((question, idx) => (
                <button 
                  key={idx}
                  className="question-btn" 
                  onClick={() => {
                    onQuestionClick(question)
                    onClose()
                  }}
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          <div className="nav-section">
            <h3>Programming Topics</h3>
            <div className="topics-list">
              {topics.map((topic) => (
                <button 
                  key={topic.id}
                  className="topic-btn" 
                  onClick={() => {
                    onQuestionClick(`Tell me about ${topic.id}`)
                    onClose()
                  }}
                >
                  <span className="topic-icon">{topic.icon}</span>
                  <span>{topic.name}</span>
                </button>
              ))}
            </div>
          </div>
        </nav>
      </aside>
    </>
  )
}

export default Sidebar

