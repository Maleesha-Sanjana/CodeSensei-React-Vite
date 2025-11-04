import { useState, useEffect, useRef } from 'react'
import { searchKnowledgeBase, formatResponse, isITQuery } from '../utils/knowledgeBase'
import './ChatInterface.css'

function ChatInterface({ knowledgeBase, pendingQuestion, onQuestionProcessed }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: "Hello! I'm CodeSensei, your programming learning assistant. I can help you understand programming concepts like variables, loops, functions, and more. What would you like to learn about today?"
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (pendingQuestion) {
      handleSendMessage(pendingQuestion)
      onQuestionProcessed()
    }
  }, [pendingQuestion])

  const handleSendMessage = async (messageText = null) => {
    const textToSend = messageText || inputValue.trim()
    if (!textToSend) return

    if (!messageText) {
      setInputValue('')
    }

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: textToSend
    }

    setMessages(prev => [...prev, userMessage])
    setIsTyping(true)

    await new Promise(resolve => setTimeout(resolve, 500))

    const greeting = textToSend.toLowerCase().trim()
    const greetings = ['hi', 'hello', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening', 'howdy']
    
    if (greetings.some(g => greeting === g || greeting.startsWith(g + ' '))) {
      const greetingResponses = [
        "Hello! 👋 I'm CodeSensei, your programming learning assistant. How can I help you today?",
        "Hi there! 👋 What programming concept would you like to learn about?",
        "Hey! 👋 I'm here to help you understand programming. What would you like to know?",
        "Hello! 👋 Ready to learn some programming? Ask me anything about coding concepts!"
      ]
      const randomResponse = greetingResponses[Math.floor(Math.random() * greetingResponses.length)]
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        type: 'assistant',
        content: randomResponse
      }])
      setIsTyping(false)
      return
    }

    if (!isITQuery(textToSend)) {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        type: 'assistant',
        content: "I can help with IT topics: programming, web, databases, networking, operating systems, cloud/DevOps, and cybersecurity. Please ask an IT-related question."
      }])
      setIsTyping(false)
      return
    }

    const results = searchKnowledgeBase(textToSend, knowledgeBase)

    if (results.length === 0) {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        type: 'assistant',
        content: "I'm not sure I understand that question. Could you try asking about programming concepts like variables, loops, functions, arrays, or objects? I'm here to help you learn programming fundamentals!"
      }])
      setIsTyping(false)
      return
    }

    const bestMatch = results[0]
    const response = formatResponse(bestMatch)
    
    setMessages(prev => [...prev, {
      id: Date.now() + 1,
      type: 'assistant',
      content: response
    }])
    setIsTyping(false)
  }

  const handleSend = () => {
    handleSendMessage();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <main className="main-content">
      <div className="chat-container">
        <div className="messages" id="messages">
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.type}-message`}>
              <div className="message-avatar">
                {message.type === 'user' ? '👤' : '🤖'}
              </div>
              <div className="message-content">
                {message.type === 'assistant' ? (
                  <div dangerouslySetInnerHTML={{ 
                    __html: message.content.replace(/\n/g, '<br/>').replace(/## (.*?)<br\/>/g, '<h2>$1</h2>').replace(/### (.*?)<br\/>/g, '<h3>$1</h3>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
                  }} />
                ) : (
                  <p>{message.content}</p>
                )}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="message assistant-message">
              <div className="message-avatar">🤖</div>
              <div className="message-content">
                <div className="typing-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="input-area">
        <form className="input-form" onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}>
          <div className="input-container">
            <input
              type="text"
              id="messageInput"
              placeholder="Ask me about programming concepts..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isTyping}
              autoComplete="off"
            />
            <button type="submit" className="send-btn" disabled={isTyping || !inputValue.trim()}>
              ➤
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}

export default ChatInterface

