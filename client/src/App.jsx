import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Home, Profiles, EditProfile, CreateProfile } from './pages';
import Layout from './components/Layout';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<Home/>}/>
          <Route path='create-profile' element={<CreateProfile/>}/>
          <Route path='edit-profile' element={<EditProfile/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App