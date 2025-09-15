import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const adminApi = createApi({
    reducerPath: "adminApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${import.meta.env.VITE_BASE_URL}/api/v1/admin`,
        credentials: "include"
    }),
    tagTypes: ["admin"],
    endpoints: (builder) => {
        return {
            adminGetAllUsers: builder.query({
                query: () => {
                    return {
                        url: "/user",
                        method: "GET"
                    }
                },
                transformResponse: data => {
                    return data.result
                },
                providesTags: ["admin"]
            }),


            adminGetUrl: builder.query({
                query: (id) => {
                    return {
                        url: `/user/url/${id}`,
                        method: "GET"
                    }
                },
                transformResponse: data => {
                    return data.result
                },
                providesTags: ["admin"]
            }),




            adminUpdateUser: builder.mutation({
                query: (userData) => {
                    return {
                        url: `/user/${userData.id}`,
                        method: "PUT",
                        body: userData.data
                    }
                },
                invalidatesTags: ["admin"]
            })

        }
    }
})

export const { useAdminGetAllUsersQuery, useLazyAdminGetUrlQuery, useAdminUpdateUserMutation } = adminApi
