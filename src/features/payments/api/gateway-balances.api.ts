import { baseApi } from "@/lib/api/base-api"
import type {
  GatewayBalance,
  GatewayBalanceDetails,
} from "../types/gateway-balance.types"

export const gatewayBalancesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getGatewayBalances: builder.query<GatewayBalance[], void>({
      query: () => ({
        url: "/payments/gateways/balances",
        method: "GET",
      }),
      providesTags: [{ type: "GatewayBalance", id: "LIST" }],
    }),
    getGatewayBalanceDetails: builder.query<GatewayBalanceDetails, string>({
      query: (gatewayId) => ({
        url: `/payments/gateways/${gatewayId}/balance`,
        method: "GET",
      }),
      providesTags: (_result, _error, gatewayId) => [
        { type: "GatewayBalance", id: gatewayId },
      ],
    }),
    refreshGatewayBalance: builder.mutation<GatewayBalanceDetails, string>({
      query: (gatewayId) => ({
        url: `/payments/gateways/${gatewayId}/balance/refresh`,
        method: "POST",
      }),
      invalidatesTags: (_result, _error, gatewayId) => [
        { type: "GatewayBalance", id: gatewayId },
        { type: "GatewayBalance", id: "LIST" },
      ],
    }),
  }),
  overrideExisting: false,
})

export const {
  useGetGatewayBalancesQuery,
  useGetGatewayBalanceDetailsQuery,
  useRefreshGatewayBalanceMutation,
} = gatewayBalancesApi
