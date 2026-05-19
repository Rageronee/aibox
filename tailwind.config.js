/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
      extend: {
          "colors": {
              "primary-container": "#0255fd",
              "on-surface": "#131b2e",
              "outline": "#737688",
              "on-tertiary-fixed": "#191c1e",
              "error-container": "#ffdad6",
              "tertiary": "#4d5052",
              "outline-variant": "#c3c5d9",
              "surface-tint": "#004de9",
              "on-tertiary-fixed-variant": "#444749",
              "on-primary-fixed": "#001550",
              "primary-fixed-dim": "#b6c4ff",
              "on-error-container": "#93000a",
              "on-secondary-container": "#653c00",
              "tertiary-container": "#65686a",
              "surface-container-low": "#f2f3ff",
              "surface-bright": "#faf8ff",
              "surface-container-high": "#e2e7ff",
              "tertiary-fixed-dim": "#c4c7c9",
              "secondary-container": "#fd9d0b",
              "secondary-fixed-dim": "#ffb869",
              "background": "#faf8ff",
              "on-secondary-fixed": "#2b1700",
              "inverse-primary": "#b6c4ff",
              "on-error": "#ffffff",
              "on-background": "#131b2e",
              "on-primary-container": "#e2e5ff",
              "inverse-surface": "#283044",
              "surface-variant": "#dae2fd",
              "on-tertiary-container": "#e5e7e9",
              "on-secondary": "#ffffff",
              "surface-dim": "#d2d9f4",
              "on-primary-fixed-variant": "#003ab3",
              "surface-container": "#eaedff",
              "surface": "#faf8ff",
              "secondary-fixed": "#ffddbb",
              "primary-fixed": "#dce1ff",
              "primary": "#0041c7",
              "on-tertiary": "#ffffff",
              "surface-container-highest": "#dae2fd",
              "on-primary": "#ffffff",
              "secondary": "#885200",
              "surface-container-lowest": "#ffffff",
              "on-secondary-fixed-variant": "#673d00",
              "tertiary-fixed": "#e0e3e5",
              "on-surface-variant": "#434656",
              "inverse-on-surface": "#eef0ff",
              "error": "#ba1a1a"
          },
          "borderRadius": {
              "DEFAULT": "1rem",
              "lg": "2rem",
              "xl": "3rem",
              "full": "9999px"
          },
          "spacing": {
              "margin-desktop": "64px",
              "stack-lg": "48px",
              "stack-md": "24px",
              "container-max": "1280px",
              "stack-sm": "12px",
              "gutter": "24px",
              "margin-mobile": "20px",
              "base": "8px"
          },
          "fontFamily": {
              "label-sm": ["Inter"],
              "body-md": ["Inter"],
              "body-lg": ["Inter"],
              "headline-md": ["Plus Jakarta Sans"],
              "display-lg-mobile": ["Plus Jakarta Sans"],
              "display-lg": ["Plus Jakarta Sans"]
          },
          "fontSize": {
              "label-sm": ["13px", { "lineHeight": "1", "letterSpacing": "0.05em", "fontWeight": "600" }],
              "body-md": ["16px", { "lineHeight": "1.5", "fontWeight": "400" }],
              "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
              "headline-md": ["24px", { "lineHeight": "1.3", "fontWeight": "600" }],
              "display-lg-mobile": ["36px", { "lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700" }],
              "display-lg": ["48px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700" }]
          }
      }
  },
  plugins: [],
}
