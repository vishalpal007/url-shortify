import React, { useState } from 'react'
import Login from './Login'
import Register from './Register'

const Home = () => {
    const [showPage, setShowPage] = useState(true)

    const toggle = () => {
        setShowPage(!showPage)
    }

    return <>
        <div className='flex h-screen'>
            <div className='alert alert-primary vh-100 flex-grow-1 d-flex justify-content-center align-items-center'>

                {
                    showPage
                        ? <Login toggle={toggle} />
                        : <Register toggle={toggle} />
                }
            </div>

            <img className='img-fluid d-none d-lg-block' src="https://images.unsplash.com/photo-1526925539332-aa3b66e35444?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGRldmVsb3BlcnxlbnwwfHwwfHx8MA%3D%3D" alt="" />
        </div>
    </>
}

export default Home