import './App.css'
import Navbar from './Navbar/navbar'
import Banner from './Banner/Banner'
import Cointable from './Components/Cointable'
import { useState } from 'react'


function App() {

  const [currency,setCurrency] = useState('usd');
  return (
    <>
      <Navbar setCurrency={setCurrency}/>
      <Banner/>
      <Cointable currency={currency}/>
      
    </>
  )
}

export default App
