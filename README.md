# Drug Development Portfolio Dashboard

A Next.js dashboard for managing drug development programs, allowing portfolio managers to browse programs, filter by development phase and therapeutic area, and drill into program details including milestones and study enrollment.

## Features

- Browse all drug development programs
- Filter programs by development phase and therapeutic area
- View program details including milestones and study enrollment
- Edit program metadata (name and description)
- Synthetic data for demonstration purposes

## Tech Stack

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- React

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Data

The application uses synthetic data generated at runtime. No real patient data or PII is included.

## Build

To build the project:
```bash
npm run build
```

## Project Structure

- `src/app/` - Next.js app router pages
- `src/components/` - React components
- `src/data/` - Synthetic data generation
- `src/types/` - TypeScript type definitions