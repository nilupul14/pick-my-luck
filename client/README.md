# දවසේ සීට්ටුව

Admin dashboard for managing client lucky-number picks. The app provides five fixed sheets, and each sheet contains a full `00-99` number grid.

## Features

- Five fixed sheets/pages.
- Each sheet shows a full `00-99` grid.
- Admin can enter a client name and pick up to five numbers for that client.
- A client cannot be saved without a name.
- Already saved numbers on the same sheet stay marked and cannot be selected again.
- Admin can edit or delete each saved client entry.
- Editing a client loads their name and numbers back into the form.
- Deleting a client frees their selected numbers on that sheet.
- Mobile responsive layout.
- Built with React functional components, hooks, Vite, Tailwind CSS, and Lucide icons.

## Tech Stack

- React
- Vite
- Tailwind CSS
- Lucide React
- ESLint

## Project Structure

```text
src/
  App.jsx
  App.css
  index.css
  main.jsx
  components/
    NumberGrid.jsx
    NumberCell.jsx
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

Preview the production build:

```bash
npm run preview
```

## Usage

1. Select a sheet from buttons `1` to `5`.
2. Enter the client's name.
3. Select one to five numbers from the grid.
4. Click `Add` to save the client pick.
5. Use the edit icon to update a saved client.
6. Use the delete icon to remove a saved client.

Saved numbers are locked on the same sheet, so another client cannot pick the same number again.

## Notes

- Data is currently stored in React state only.
- Refreshing the browser will reset all entries.
- A backend or browser storage can be added later if saved records need to persist.
