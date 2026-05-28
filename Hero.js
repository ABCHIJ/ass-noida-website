@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --font-sans: 'Segoe UI', 'Inter', system-ui, sans-serif;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: #FBF7F0;
  color: #141414;
  -webkit-font-smoothing: antialiased;
}

/* Thin gold/red top accent used across the site */
.brand-rule {
  height: 4px;
  background: linear-gradient(90deg, #B21F24 0%, #C9A227 50%, #B21F24 100%);
}

/* Decorative section heading underline */
.heading-underline::after {
  content: "";
  display: block;
  width: 64px;
  height: 3px;
  margin-top: 10px;
  background: linear-gradient(90deg, #B21F24, #C9A227);
  border-radius: 999px;
}
.heading-underline.center::after { margin-left: auto; margin-right: auto; }
