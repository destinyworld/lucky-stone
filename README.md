README.md
This project is a modern web application built with the Vite + React + TypeScript stack, featuring high-quality UI components powered by shadcn/ui. The application is designed to help users discover their "Lucky Stone" or ideal gemstones based on specific inputs.

✨ Features
Gemstone Discovery: Personalized recommendations for lucky stones.

Modern UI: Built with shadcn/ui and Tailwind CSS for a sleek, responsive experience.

Fast Performance: Leverages Vite for near-instant hot module replacement (HMR).

Type Safety: Fully written in TypeScript for robust and maintainable code.

🚀 Getting Started
Prerequisites
Ensure you have Bun installed on your machine for the best experience, as the project includes a bun.lock file. Alternatively, you can use npm or yarn.

Installation
Clone the repository:

Bash
git clone https://github.com/destinyworld/lucky-stone.git
cd lucky-stone
Install dependencies:

Bash
bun install
# or
npm install
Start the development server:

Bash
bun run dev
# or
npm run dev
🛠️ Tech Stack
Framework: React

Build Tool: Vite

Language: TypeScript

Styling: Tailwind CSS

UI Components: shadcn/ui

Runtime/Package Manager: Bun

📂 Project Structure
src/components/: Reusable UI components (including the GemstoneResult component).

src/pages/: Main application views and routing logic.

public/: Static assets such as images and favicons.

tailwind.config.ts: Custom theme and styling configurations.

📜 Available Scripts
dev: Runs the app in development mode.

build: Builds the app for production to the dist folder.

lint: Runs ESLint to check for code quality issues.

preview: Locally previews the production build.
