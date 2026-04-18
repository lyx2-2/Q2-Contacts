# Contacts Explorer

A responsive contacts browsing application built with `React + TypeScript + Tailwind CSS + TanStack Table + React Query`, powered by data from `https://jsonplaceholder.typicode.com/users`.

## Highlights

- A sortable table layout for quickly scanning contacts on desktop
- A mobile-friendly card layout that adapts automatically on smaller screens
- Search across name, email, phone, company, and city
- City-based filtering for faster browsing
- A detail panel that surfaces contact, address, company, and website information

## Run Locally

1. Enter the project directory:

```bash
cd q2-contacts-app
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Production Build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## What I Would Improve With More Time

1. Add route-based contact detail views with URL state, so each contact can be linked directly and navigation feels more natural.
2. Expand filtering and pagination options, such as grouping by company or alphabet, to keep the browsing experience efficient as the dataset grows.
3. Add automated tests and accessibility improvements, including keyboard navigation, screen reader support, and focused component coverage, to improve reliability and usability.
