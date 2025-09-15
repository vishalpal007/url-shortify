import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CiLogout } from "react-icons/ci";
import { FaRegUserCircle } from "react-icons/fa";
import { useLogoutMutation } from '../redux/api/authApi';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';



const UserNavbar = () => {
    const [logoutUser] = useLogoutMutation()
    const { user } = useSelector(state => state.auth)


    return (
        <div className="navbar bg-sky-300">
            <div className="flex-1">
                <Link to="/user" className="btn btn-ghost text-xl text-white">
                    Shortly
                </Link>
            </div>
            <div className="flex-none">
                <ul className="menu menu-horizontal">
                    <li>
                        <details>
                            <summary className="bg-base-100 btn btn-wide">
                                <h1 className="my-2">{user.name}</h1>
                            </summary>
                            <ul className="overflow-x-hidden">
                                <li>
                                    <Link to='/user/profile' className='bg-base-100 btn my-3'>
                                        <span className='my-2 flex gap-2'>
                                            <FaRegUserCircle size={20} />
                                            Profile
                                        </span>
                                    </Link>
                                </li>
                                <li>
                                    <button onClick={e => { logoutUser(), toast.error("Logout Success") }} className="bg-base-100 btn btn-wide">
                                        <span className='flex gap-2 mt-2'>
                                            <CiLogout size={20} />
                                            Logout
                                        </span>

                                    </button>
                                </li>
                            </ul>
                        </details>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default UserNavbar;
