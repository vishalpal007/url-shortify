import React, { useEffect, useState } from 'react'
import { BsStars, BsClipboard } from "react-icons/bs";
import { useAddUrlMutation, useGetUrlsQuery } from '../../redux/api/userApi';
import { useLogoutMutation } from '../../redux/api/authApi';


const Account = () => {
    const [addUrl] = useAddUrlMutation()
    const [urlData, setUrlData] = useState({})
    const { data, isError, error, refetch } = useGetUrlsQuery()
    const [copied, setCopied] = useState(false);
    const [logout] = useLogoutMutation()
    const [showNewUrl, setShowNewUrl] = useState(false);



    const handleChange = e => {
        const { name, value } = e.target
        setUrlData({ ...urlData, [name]: value })
        setCopied(false)
    }

    const handleCopy = (url) => {
        navigator.clipboard.writeText(url);
        setCopied(true);
    };


    useEffect(() => {
        if (isError && error === 401) {
            logout()
        }

    }, [isError])


    const handleAddUrl = async () => {
        await addUrl(urlData);
        setShowNewUrl(true);
        refetch()
    };


    useEffect(() => {
        if (showNewUrl) {
            const timerId = setTimeout(() => {
                setShowNewUrl(false);
            }, 60000)
            return () => clearTimeout(timerId);
        }
    }, [showNewUrl]);




    return <>
        <div>
            <h1 className='text-6xl text-center mt-4  font-bold'>Make every <span className='text-blue-500'>connection</span> count</h1>
            <h1 className='text-center mt-4 text-2xl font-extralight'>Create short links, QR Codes, and Link-in-bio pages. Share them anywhere. <br />
                Track what’s working, and what’s not. All inside the <span className='font-bold'>Shortly Connections Platform.</span></h1>
        </div>


        <div className='flex justify-center mt-14'>
            <div className="card w-[85%] bg-base-100 shadow-xl p-6">
                <h1 className='font-bold text-3xl mb-4'>Make short link</h1>

                <label className="form-control w-full  border-none">
                    <div className="label">
                        <span className="label-text text-xl font-semibold">Label For Url</span>
                    </div>
                    <input
                        onChange={handleChange}
                        name="label"
                        type="text"
                        placeholder="Example : Instagram"
                        className="input input-bordered w-full"
                    />
                </label>

                <label className="form-control w-full  border-none">
                    <div className="label">
                        <span className="label-text text-xl font-semibold">Paste a long URL</span>
                    </div>
                    <input
                        onChange={handleChange}
                        name="longUrl"
                        type="text"
                        placeholder="Example : http://super-long-link.com/shorten-it"
                        className="input input-bordered w-full"
                    />
                </label>

                <div className='flex flex-col sm:grid sm:grid-cols-2'>
                    <label className="form-control  border-none">
                        <div className="label">
                            <span className="label-text text-xl font-semibold">Domain</span>
                        </div>
                        <input disabled type="text" placeholder="short.ly" className="input input-bordered " />
                    </label>

                    <label className="form-control w-full  border-none">
                        <div className="label">
                            <span className="label-text text-xl font-semibold">Enter a custom link</span>
                        </div>
                        <input
                            onChange={handleChange}
                            name='shortUrl'
                            type="text"
                            placeholder="example: favorite-link"
                            className="input input-bordered "
                        />
                    </label>
                </div>

                <div className='mt-8'>
                    <div role="alert" className="alert bg-sky-400">
                        <BsStars className='text-white ' size={25} />
                        <span className='text-white text-lg'>End your link with words that will make it unique.</span>
                    </div>
                </div>

                <button onClick={handleAddUrl} className="btn bg-blue-500 max-w-xs text-white text-xl">Get Your Link</button>

                <div>
                    {showNewUrl && data && data.length > 0 && (
                        <div className="flex items-center gap-3 p-4 border border-blue-500 rounded-lg mt-3">
                            <h1 className="font-semibold">{`https://shortify-bkzx.onrender.com/visit/${data[data.length - 1].shortUrl}`}</h1>
                            <button
                                onClick={() => handleCopy(`https://shortify-bkzx.onrender.com/visit/${data[data.length - 1].shortUrl}`)}
                                className="text-blue-500 cursor-pointer focus:outline-none flex gap-1"
                            >
                                <BsClipboard size={20} />
                                {copied ? 'Copied!' : 'Copy to Clipboard'}
                            </button>
                        </div>
                    )}
                </div>




            </div>
        </div>

    </>
}

export default Account