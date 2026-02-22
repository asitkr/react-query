import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const userApi = createApi({
    reducerPath: "userApi",

    baseQuery: fetchBaseQuery({
        baseUrl: "https://jsonplaceholder.typicode.com/",
        prepareHeaders: (headers) => {
            const token = localStorage.getItem("token");

            if (token) {
                headers.set("Authorization", `Bearer ${token}`);
            }

            return headers;
        },
    }),

    tagTypes: ["Users"],

    endpoints: (builder) => ({
        // ✅ GET USERS
        getUsers: builder.query({
            query: () => "users",
            providesTags: ["Users"],
        }),

        // ✅ CREATE USER
        createUser: builder.mutation({
            query: (user) => ({
                url: "users",
                method: "POST",
                body: user,
            }),
            invalidatesTags: ["Users"],
        }),

        // ✅ UPDATE USER
        updateUser: builder.mutation({
            query: (user) => ({
                url: `users/${user.id}`,
                method: "PUT",
                body: user,
            }),
            invalidatesTags: ["Users"],
        }),

        // ✅ DELETE USER
        deleteUser: builder.mutation({
            query: (id) => ({
                url: `users/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Users"],
        }),
    }),
});

// ✅ Export Hooks
export const {
    useGetUsersQuery,
    useCreateUserMutation,
    useUpdateUserMutation,
    useDeleteUserMutation,
} = userApi;