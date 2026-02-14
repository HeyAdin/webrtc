import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Sender } from './components/Sender'
import { Receiver } from './components/Reciever'
function App() {

  return <div>
    <BrowserRouter>
      <Routes>
        <Route path='/sender' element={<Sender />} />
        <Route path='reciever' element={<Receiver />} />
      </Routes>
    </BrowserRouter>
  </div>
}

export default App
