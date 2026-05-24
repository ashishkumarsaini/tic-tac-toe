# Tic-Tac-Toe

A modern Tic-Tac-Toe game built with React, TypeScript, and Vite.

## 🚀 Tech Stack

- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) (built on Radix UI)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📁 Project Structure

### Pages

The application consists of the following main pages located in `src/pages/`:

- **Home Page** (`home-page.tsx`): The landing page of the application.
- **Play Page** (`play-page.tsx`): The main game board where players can play Tic-Tac-Toe.
- **Leaderboard Page** (`leaderboard-page.tsx`): Displays player rankings and scores.

### Components

The application uses several reusable components located in `src/components/`:

- **Site Header** (`site-header.tsx`): The main navigation and branding header.
- **Mark Badge** (`mark-badge.tsx`): A component to display player marks (X or O).

**UI Components (`src/components/ui/`)**:
- Badge (`badge.tsx`)
- Button (`button.tsx`)
- Card (`card.tsx`)
- Progress (`progress.tsx`)
- Table (`table.tsx`)

## 🛠️ Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository and navigate into the project directory:
   ```bash
   cd tic-tac-toe
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173` to view the application.

## 📜 Scripts

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Compiles TypeScript and builds the application for production.
- `npm run preview`: Bootstraps a local web server to serve the production build.
- `npm run lint`: Runs ESLint to check for code quality issues.
