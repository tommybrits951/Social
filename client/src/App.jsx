import { useState } from 'react'
import {Route, Routes} from 'react-router'
import Public from './layouts/Public'
import Private from './layouts/Private'
import Dashboard from './layouts/Dashboard'
import Register from './pages/Register'
import Login from './pages/Login'
function App() {


  return (
<Routes>
<Route element={<Private />} path='/'>
    <Route element={<Dashboard />} index />
</Route>
<Route element={<Public />} path='public'>
    <Route element={<Register />} path='register' />
    <Route element={<Login />} path='login' />
</Route>
</Routes>
  )
}

export default App
