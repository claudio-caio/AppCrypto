import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseUrl = process.env.REACT_APP_NEWSDATA_BASE_URL;
const apiKey = process.env.REACT_APP_NEWSDATA_API_KEY;

export const cryptoNewsApi = createApi({
  reducerPath: "cryptoNewsApi",
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getCryptoNews: builder.query({
      query: ({ newsCategory, count }) =>
        `/latest?apikey=${apiKey}&q=${newsCategory}&language=en&category=business`,
    }),
  }),
});

export const { useGetCryptoNewsQuery } = cryptoNewsApi;

