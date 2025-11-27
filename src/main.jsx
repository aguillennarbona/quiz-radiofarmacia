import React from 'react'
import { createRoot } from 'react-dom/client'
import QuizRadiofarmacia from './QuizRadiofarmacia.jsx'

function App(){ 
  return <QuizRadiofarmacia />
}

createRoot(document.getElementById('root')).render(<App />)
