import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const urlApi = createApi({
    reducerPath: "urlApi",
    baseQuery: fetchBaseQuery({ baseUrl: `${import.meta.env.VITE_BASE_URL}/api/v1/url`, credentials: "include" }),
    tagTypes: ["url"],
    endpoints: (builder) => {
        return {
            getPublicUrl: builder.query({
                query: (id) => {
                    return {
                        url: `/${id}`,
                        method: "GET",
                    }
                },
                transformResponse: (data) => {
                    return data.result
                },
                // providesTags: ["url"]
            }),

        }
    }
})

export const { useGetPublicUrlQuery } = urlApi
