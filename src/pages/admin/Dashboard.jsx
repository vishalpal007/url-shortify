import React, { useState } from 'react'
import { useAdminGetAllUsersQuery, useAdminUpdateUserMutation, useLazyAdminGetUrlQuery } from '../../redux/api/adminApi'
import { toast } from 'react-toastify'

const Dashboard = () => {
    const { data } = useAdminGetAllUsersQuery()
    const [userUrl, { data: urls }] = useLazyAdminGetUrlQuery()
    const [updateUser] = useAdminUpdateUserMutation()

    console.log(data);

    return <>
        <div className='p-10'>
            <table className="table table-bordered table-striped mt-10 text-center">
                <thead>
                    <tr>
                        <th>Sr.No</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>View</th>
                        <th>Update</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data && data.map((item, i) => <tr key={item._id}>
                            <td>{i + 1}</td>
                            <td className='text-start'>{item.name}</td>
                            <td className='text-start'>{item.email}</td>
                            <td>
                                <button onClick={(e) => { userUrl(item._id), window.my_modal_3.showModal() }} className="btn btn-outline btn-info btn-sm font-semibold ">View Urls</button>
                            </td>

                            <td>
                                <div className="form-control ">
                                    <label className="label cursor-pointer">
                                        <span className="label-text">{item.active ? "Activate" : "Deactivate"}</span>
                                        <input
                                            onChange={e => {
                                                updateUser({ data: { active: e.target.checked }, id: item._id }, item.active ? toast.error("User Blocked") : toast.success("User Activate"))
                                            }}
                                            checked={item.active}
                                            type="checkbox" className="toggle" />
                                    </label>
                                </div>
                            </td>

                        </tr>)
                    }
                </tbody>
            </table>

            {/* Modal */}
            <dialog id="my_modal_3" className="modal">
                <form method="dialog" className="modal-box">
                    <h3 className="font-bold text-xl text-center mb-4 font-serif">User Urls</h3>
                    <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                    <div className='card'>
                        <div className="card-body ms-8">
                            {
                                urls && urls.map(item => <ul>
                                    <li className='alert alert-info whitespace text-sm'>{item.longUrl}</li>
                                </ul>)
                            }
                        </div>
                    </div>
                </form>
            </dialog>
            {/* Modal */}

        </div>
    </>
}

export default Dashboard