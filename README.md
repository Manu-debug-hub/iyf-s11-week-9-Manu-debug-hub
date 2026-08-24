// README additions: manual setup and tailwind instructions

# iyf-s11-week-9-Manu-debug-hub

> NOTE: before running the app locally, run these commands manually to add routing and Tailwind CSS support:
>
> npm install react-router-dom
> npm install -D tailwindcss postcss autoprefixer
> npx tailwindcss init -p
>
> Then add the Tailwind directives to src/index.css:
>
> @tailwind base;
> @tailwind components;
> @tailwind utilities;
>
> And update tailwind.config.js content globs (example):
>
> module.exports = {
>   content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
>   theme: { extend: {} },
>   plugins: [],
> }
