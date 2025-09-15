import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDeleteUrlMutation, useGetUrlsQuery, useLazyGetUrlsQuery } from '../../redux/api/userApi';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { useLogoutMutation } from '../../redux/api/authApi';

ChartJS.register(ArcElement, Tooltip, Legend);

const Profile = () => {
    const { user } = useSelector(state => state.auth)
    const [showUrl, setShowUrl] = useState(false)
    const { data, isError, error } = useGetUrlsQuery()
    const [deleteUrl] = useDeleteUrlMutation()
    const [logout] = useLogoutMutation()
    const [getUrl] = useLazyGetUrlsQuery()



    const toggleUrl = () => {
        setShowUrl(!showUrl)
    }


    const generateRandomColor = () => {
        const getRandomValue = () => Math.floor(Math.random() * 256);
        return `rgba(${getRandomValue()}, ${getRandomValue()}, ${getRandomValue()})`;
    };

    const generateRandomColorsArray = (count) => {
        return Array.from({ length: count }, () => generateRandomColor());
    };

    const chartColors = generateRandomColorsArray(data && data.length);

    const chart = {
        labels: data && data.map(item => item.label),
        datasets: [
            {
                label: '# of Votes',
                data: data && data.map(item => item.count),
                backgroundColor: chartColors,
                borderColor: chartColors,
                borderWidth: 1,
            },
        ],
    };



    useEffect(() => {
        if (isError && error === 401) {
            logout()
        }

    }, [isError])



    return (
        <>
            <div
                className="flex justify-center items-center"
                style={{
                    backgroundImage: 'url("https://img.freepik.com/free-photo/abstract-digital-grid-black-background_53876-97647.jpg")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    height: "100vh"
                }}
            >
                <div className="relative card w-full sm:w-96 h-96 p-8 flex justify-center items-center opacity-80">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold mb-4">Name: {user.name}</h1>
                        <div className="mb-4">
                            <span className="font-semibold">Email:</span> {user.email}
                        </div>
                        <div>
                            <span className="font-semibold">Role:</span> {user.role}
                        </div>
                    </div>
                    <button
                        className="absolute bottom-4 right-4 px-4 py-2 bg-blue-500 text-white rounded-full"
                        onClick={e => { toggleUrl(), getUrl() }}
                    >
                        Your URLs
                    </button>
                </div>
            </div>

            {data && data.length > 0 && showUrl && <>
                <div className='p-10'>
                    <div className='text-end'>
                        <button onClick={() => window.my_modal_3.showModal()} className="btn btn-secondary">Show Stats</button>
                    </div>

                    <table className="table table-bordered table-striped mt-10">
                        <thead>
                            <tr>
                                <th>Sr.No</th>
                                <th>Label</th>
                                <th>Long Url</th>
                                <th>Short Url</th>
                                <th>Count</th>
                                <th>Visit</th>
                                <th>Delete Urls</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((item, i) => (
                                <tr key={i}>
                                    <td>{i + 1}</td>
                                    <td>{item.label}</td>
                                    <td>{item.longUrl}</td>
                                    <td>{`https://shortify-bkzx.onrender.com/visit/${item.shortUrl}`}</td>
                                    <td>{item.count}</td>
                                    <td>
                                        <a
                                            className='btn btn-info text-white font-semibold'
                                            href={`https://shortify-bkzx.onrender.com/visit/${item.shortUrl}`}
                                            target='_blank' >
                                            visit
                                        </a>
                                    </td>
                                    <td>
                                        <button onClick={e => deleteUrl(item._id)} className="btn btn-warning text-white font-semibold">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </>}


            {/* Modal */}
            <dialog id="my_modal_3" className="modal">
                <form method="dialog" className="modal-box">
                    <h3 className="font-bold text-xl text-center mb-4 font-serif">User Stats</h3>
                    <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                    <div className='card'>
                        <div className="card-body ms-8">
                            <Doughnut data={chart} />
                        </div>
                    </div>
                </form>
            </dialog>
            {/* Modal */}

        </>
    );
};

export default Profile;
