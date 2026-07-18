// Typed access to env vars in one place. The default lets the app run without
// a local `.env` file.
export const env = {
  API_BASE_URL:
    import.meta.env.VITE_API_BASE_URL ?? "https://pokeapi.co/api/v2",
} as const;
