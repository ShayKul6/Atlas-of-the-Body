import { defineConfig } from "vite";

const strictPolicy = "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'none'";
const developmentPolicy = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' ws:; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'none'";

export default defineConfig({
  server: {
    headers: { "Content-Security-Policy": developmentPolicy },
  },
  preview: {
    headers: { "Content-Security-Policy": strictPolicy },
  },
});
