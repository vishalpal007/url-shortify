import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const userApi = createApi({
    reducerPath: "userApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${import.meta.env.VITE_BASE_URL}/api/v1/user`,
        credentials: "include"
    }),
    tagTypes: ["url"],
    endpoints: (builder) => {
        return {
            getUrls: builder.query({
                query: () => {
                    return {
                        url: "/url",
                        method: "GET"
                    }
                },
                transformResponse: (data) => data.result,
                transformErrorResponse: (err, { response, request }) => {
                    if (response.status === 401) {
                        localStorage.removeItem("shortly")
                        return 401
                    }
                },
                providesTags: ["url"]
            }),
            addUrl: builder.mutation({
                query: urlData => {
                    return {
                        url: "/url-create",
                        method: "POST",
                        body: urlData
                    }
                },
                invalidatesTags: ["url"]
            }),
            deleteUrl: builder.mutation({
                query: urlId => {
                    return {
                        url: `/url-delete/${urlId}`,
                        method: "DELETE",
                    }
                },
                invalidatesTags: ["url"]
            }),

            updateUrl: builder.mutation({
                query: urlData => {
                    return {
                        url: `/url-update/${urlData._id}`,
                        method: "PUT",
                        body: urlData
                    }
                },
                invalidatesTags: ["url"]
            }),

        }
    }
})

export const { useGetUrlsQuery, useAddUrlMutation, useDeleteUrlMutation, useUpdateUrlMutation, useLazyGetUrlsQuery } = userApi
