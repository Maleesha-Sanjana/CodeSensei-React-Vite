import { useState } from 'react'
import ChatInterface from './components/ChatInterface'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import knowledgeBaseData from './knowledge-base.json'
import './App.css'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [knowledgeBase] = useState(knowledgeBaseData)
  const [pendingQuestion, setPendingQuestion] = useState(null)

  return (
    <div className="app-container">
      <Header 
        onMenuClick={() => setSidebarOpen(true)}
      />
      
      <div className="main-content-wrapper">
        <Sidebar 
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onQuestionClick={(question) => {
            setPendingQuestion(question)
            setSidebarOpen(false)
          }}
        />
        
        <ChatInterface 
          knowledgeBase={knowledgeBase}
          pendingQuestion={pendingQuestion}
          onQuestionProcessed={() => setPendingQuestion(null)}
        />
      </div>
    </div>
  )
}

export default App

