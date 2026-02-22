// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// export const userApi = createApi({
//     reducerPath: "userApi",
//     baseQuery: fetchBaseQuery({
//         baseUrl: "https://jsonplaceholder.typicode.com/",
//     }),
//     tagTypes: ["Users"],
//     endpoints: (builder) => ({
//         getUsers: builder.query({
//             query: () => "users",
//             providesTags: ["Users"],
//         }),

//         createUser: builder.mutation({
//             query: (user) => ({
//                 url: "users",
//                 method: "POST",
//                 body: user,
//             }),
//             invalidatesTags: ["Users"],
//         }),

//         updateUser: builder.mutation({
//             query: (user) => ({
//                 url: `users/${user.id}`,
//                 method: "PUT",
//                 body: user,
//             }),
//             invalidatesTags: ["Users"],
//         }),

//         deleteUser: builder.mutation({
//             query: (id) => ({
//                 url: `users/${id}`,
//                 method: "DELETE",
//             }),
//             invalidatesTags: ["Users"],
//         }),
//     }),
// });

// export const {
//     useGetUsersQuery,
//     useCreateUserMutation,
//     useUpdateUserMutation,
//     useDeleteUserMutation,
// } = userApi;

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const userApi = createApi({
  reducerPath: "userApi",

  baseQuery: fetchBaseQuery({
  baseUrl: "/api/",
}),

  tagTypes: ["Users"],

  endpoints: (builder) => ({
    // ✅ GET USERS
    getUsers: builder.query({
      query: () => "users",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Users", id })),
              { type: "Users", id: "LIST" },
            ]
          : [{ type: "Users", id: "LIST" }],
    }),

    // ✅ CREATE USER
    createUser: builder.mutation({
      query: (user) => ({
        url: "users",
        method: "POST",
        body: user,
      }),
      invalidatesTags: [{ type: "Users", id: "LIST" }],
    }),

    // ✅ UPDATE USER
    updateUser: builder.mutation({
      query: (user) => ({
        url: `users/${user.id}`,
        method: "PUT",
        body: user,
      }),
      invalidatesTags: (result, error, arg) => [
        { type: "Users", id: arg.id },
      ],
    }),

    // ✅ DELETE USER
    deleteUser: builder.mutation({
      query: (id) => ({
        url: `users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "Users", id },
        { type: "Users", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = userApi;