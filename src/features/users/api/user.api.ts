import { baseApi } from "@/lib/api/base-api"

import type {
  CreateEmployeePayload,
  CreateUserPayload,
  UpdateUserPayload,
  UpdateUserStatusPayload,
  User,
  UserListResponse,
  UserQueryParams,
} from "../types/user.types"

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    /**
     * Create user
     */
    createUser: builder.mutation<User, CreateUserPayload>({
      query: (body) => ({
        url: "/users",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User"],
    }),

    /**
     * Create employee or manager using the staff-only backend contract.
     */
    createEmployee: builder.mutation<User, CreateEmployeePayload>({
      query: (body) => ({
        url: "/users/employees",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User"],
    }),

    /**
     * Get all users
     */
    getUsers: builder.query<UserListResponse, UserQueryParams | void>({
      query: (params) => ({
        url: "/users",
        params: params ?? undefined,
      }),
      providesTags: ["User"],
    }),

    /**
     * Get user by ID
     */
    getUser: builder.query<User, string>({
      query: (userId) => ({
        url: `/users/${userId}`,
      }),
      providesTags: ["User"],
    }),

    /**
     * Update user
     */
    updateUser: builder.mutation<
      User,
      {
        userId: string
        data: UpdateUserPayload
      }
    >({
      query: ({ userId, data }) => ({
        url: `/users/${userId}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),

    /**
     * Update user status
     */
    updateUserStatus: builder.mutation<
      User,
      {
        userId: string
        data: UpdateUserStatusPayload
      }
    >({
      query: ({ userId, data }) => ({
        url: `/users/${userId}/status`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),

    /**
     * Restore deleted user
     */
    restoreUser: builder.mutation<User, string>({
      query: (userId) => ({
        url: `/users/${userId}/restore`,
        method: "PATCH",
      }),
      invalidatesTags: ["User"],
    }),

    /**
     * Delete user
     */
    deleteUser: builder.mutation<void, string>({
      query: (userId) => ({
        url: `/users/${userId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),
    getUsersSummary: builder.query<Record<string, number | string>, void>({
      query: () => ({ url: "/users/summary", method: "GET" }),
      providesTags: [
        { type: "UserSummary" as const },
        { type: "User" as const, id: "LIST" },
      ],
    }),
    getEmployeesSummary: builder.query<Record<string, number | string>, void>({
      query: () => ({ url: "/users/employees/summary", method: "GET" }),
      providesTags: [
        { type: "EmployeeSummary" as const },
        { type: "User" as const, id: "LIST" },
      ],
    }),
  }),
})

export const {
  useCreateUserMutation,
  useCreateEmployeeMutation,
  useGetUsersQuery,
  useGetUserQuery,
  useUpdateUserMutation,
  useUpdateUserStatusMutation,
  useRestoreUserMutation,
  useDeleteUserMutation,
  useGetUsersSummaryQuery,
  useGetEmployeesSummaryQuery,
} = userApi
