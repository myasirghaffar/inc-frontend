import { SplitApiSettings } from "./SplitApiSetting";
import { API_END_POINTS } from "./ApiEndpoints";

export const api = SplitApiSettings.injectEndpoints({
  reducerPath: "api",
  refetchOnMountOrArgChange: true,
  endpoints: (builder) => ({
    /////////////////////////////<===MUTATIONS===>//////////////////////////////
    registerUser: builder.mutation({
      query: ({ data }) => ({
        url: API_END_POINTS.registerUser,
        method: "POST",
        body: data,
      }),
    }),

    loginUser: builder.mutation({
      query: ({ data }) => ({
        url: API_END_POINTS.loginUser,
        method: "POST",
        body: data,
      }),
    }),

    /////////////////////////////<===QUERIES===>////////////////////////////////

    getDiagnostics: builder.query({
      query: () => {
        return {
          url: `${API_END_POINTS.getDiagnostics}`,
          method: "GET",
        };
      },
    }),
    getSingleDiagnostics: builder.query({
      query: (id) => {
        return {
          url: `${API_END_POINTS.getSingleDiagnostics}/${id}`,
          method: "GET",
        };
      },
    }),

  }),

  overrideExisting: true,
});

export const {
  /////////////////////////////<===MUTATIONS===>//////////////////////////////
  useRegisterUserMutation,
  useLoginUserMutation,

  /////////////////////////////<===QUERIES===>////////////////////////////////
  useGetDiagnosticsQuery,
  useGetSingleDiagnosticsQuery,

} = api;
