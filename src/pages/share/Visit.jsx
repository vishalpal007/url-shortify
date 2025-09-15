import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useGetPublicUrlQuery } from '../../redux/api/urlApi'

const Visit = () => {
    const { id } = useParams()
    const { data, isLoading, isSuccess } = useGetPublicUrlQuery(id)

    useEffect(() => {
        if (isSuccess) {
            window.location.href = data
        }
    }, [isSuccess])

    return <>
    </>
}

export default Visit