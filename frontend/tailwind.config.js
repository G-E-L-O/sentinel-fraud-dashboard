/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        border: "var(--border)",
        sidebar: "#f8fafc",
        "risk-high": "#ef4444",
        "risk-medium": "#f59e0b",
        "risk-low": "#10b981",
        "status-flagged": {
          bg: "#fef2f2",
          text: "#991b1b"
        },
        "status-approved": {
          bg: "#f0fdf4",
          text: "#166534"
        },
        "status-review": {
          bg: "#eff6ff",
          text: "#1e40af"
        }
      },
    },
  },
  plugins: [],
}
