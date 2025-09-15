import React from 'react'
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import Home from './pages/share/Home'
import Protected from './pages/share/Protected'
import UserNavbar from './component/UserNavbar'
import Account from './pages/user/Account'
import Profile from './pages/user/Profile'
import Visit from './pages/share/Visit'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import AdminProtected from './pages/share/AdminProtected'
import AdminNavbar from './component/AdminNavbar'
import Dashboard from './pages/admin/Dashboard'

const App = () => {
  return <>
    <BrowserRouter>
      <ToastContainer
        position='bottom-left'
      />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/visit/:id' element={<Visit />} />


        <Route path='/user' element={<><Protected compo={<><UserNavbar /><Outlet /></>} /></>} >
          <Route index element={<Account />} />
          <Route path='profile' element={<Profile />} />
        </Route>

        {/* <Route path='/admin' element={<><AdminProtected compo={<><AdminNavbar /><Outlet /></>} /></>}> */}
        <Route path='/admin' element={<><AdminProtected compo={<><AdminNavbar /><Outlet /></>} /></>}>
          <Route index element={<Dashboard />} />
        </Route>

        <Route path='*' element={<h1>Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  </>
}

export default App