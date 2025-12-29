import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                blue: {
                    900: '#0B1F3A',
                    700: '#114A9F',
                    100: '#EAF2FF',
                },
                red: {
                    600: '#D32F2F',
                    400: '#EF5350',
                },
                gray: {
                    900: '#111827',
                    100: '#F3F4F6',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
};

export default config;
