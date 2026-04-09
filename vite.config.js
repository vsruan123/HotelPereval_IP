import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                main: path.resolve(import.meta.dirname, "index.html"),
                catalog: path.resolve(import.meta.dirname, "catalog.html"),
                hotel: path.resolve(import.meta.dirname, "hotel.html"),
                about: path.resolve(import.meta.dirname, "about.html"),
                contacts: path.resolve(import.meta.dirname, "contacts.html"),
            },
        },
    },
    server: {
        port: 5173,
        open: true,
    },
});
