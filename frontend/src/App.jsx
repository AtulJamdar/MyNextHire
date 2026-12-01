import { useState } from 'react'
import { Login } from './pages/Login'
import { Stores } from './pages/Stores'


function App() {
  

  return (
    <>
        <Route path="/login" element={<Login />} />
<Route path="/stores" element={<Stores />} />
    </>
  )
}

export default App
