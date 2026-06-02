
import { Suspense, lazy } from 'react'
import { LangProvider } from './context/LangContext'
import Masthead from './components/Masthead'
import Ticker from './components/Ticker'
import ReportEngine from './components/ReportEngine'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import './styles/globals.css'

function App() {
  return (
    <LangProvider>
      <Masthead />
      <Ticker />
      <main>
        <HomePage />
        <ReportEngine />
      </main>
      <Footer />
    </LangProvider>
  )
}

export default App
