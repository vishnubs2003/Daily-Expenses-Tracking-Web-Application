# Daily Expenses (HTML/CSS/JS + MongoDB)

Single-page tracker to add, update, delete, and list daily expenses backed by MongoDB.

## Setup

1. Install Node.js 18+ and MongoDB.
2. Create an `.env` file with:
   - `MONGODB_URI=mongodb://localhost:27017/expenses_db` (or your URI)
   - `PORT=3000` (optional)
3. Install dependencies: `npm install`
4. Start the server: `npm start`
5. Open `http://localhost:3000` in your browser.

## Usage

1. Fill Description, Category, Amount, and Date, then press **Save**.
2. To edit, click **Edit**, change the fields, and press **Update** (or **Cancel** to abandon).
3. To delete, click **Delete**.
4. **Reset Data** clears all expenses from MongoDB.

## Notes

- API endpoints live under `/api/expenses` (GET, POST, PUT/:id, DELETE/:id, DELETE for reset).
- Data persists in MongoDB; the frontend calls the API via `fetch`.

