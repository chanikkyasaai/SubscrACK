# SubscrACK - Personal Subscription Tracker

A modern, beautiful dashboard for tracking and managing your subscriptions built with React, TypeScript, and Tailwind CSS.

## Features

- 📊 Beautiful dashboard UI
- 📝 Track multiple subscriptions
- 💰 Monthly cost tracking
- 📅 Renewal date management
- 🎨 Modern, responsive design
- ⚡ Fast and lightweight

## Tech Stack

- **Vite** - Next-generation frontend tooling
- **React** - UI library
- **TypeScript** - Type safety
- **shadcn-ui** - Beautiful UI components
- **Tailwind CSS** - Utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js 18+ installed ([install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating))

### Installation

1. Clone the repository:
```bash
git clone <YOUR_GIT_URL>
cd subscrack-dash-vision
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:8080`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Structure

```
subscrack-dash-vision/
├── public/          # Static assets
├── src/
│   ├── components/  # React components
│   ├── hooks/       # Custom hooks
│   ├── pages/       # Page components
│   └── lib/         # Utility functions
├── index.html       # HTML entry point
└── vite.config.ts   # Vite configuration
```

## Backend API

This project integrates with Azure Functions for backend API operations. See the `../api/` directory for the API implementation.

## License

MIT
