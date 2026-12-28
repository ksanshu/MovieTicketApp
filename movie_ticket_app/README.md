# 🎬 Movie Ticket Booking App (MVP)

A frontend movie ticket booking prototype built to solve **The Last-Seat Problem**—preventing double-booking by holding a selected seat with a countdown timer before payment.

## ✨ What It Does

- 🎟️ Displays movie details (`SALAAR: Part 2`, `7:00 PM` show) and seat `E5`
- 🔒 Implements a 3-state seat flow: **Available → Locked → Booked**
- ⏱️ Runs a **15-second hold countdown** (for quick testing; easy to change to `300` seconds for a 5-minute hold)
- 🔁 Automatically releases the seat back to **Available** if the timer hits `00:00` or the user clicks **Cancel**
- ✅ Marks the seat **Booked** and hides checkout actions once **Pay Now** is clicked

## 🚦 Seat States

| State | Color | Behavior |
| :--- | :--- | :--- |
| **Available** | Green (`#2e7d32`) | Ready to select and hold |
| **Locked** | Orange (`#ed6c02`) | Held while the countdown timer runs |
| **Booked** | Red (`#c62828`) | Confirmed; cannot be selected again |

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| Structure | HTML5 |
| Styling | CSS3 (Flexbox centered dark theme) |
| Logic | Vanilla JavaScript (DOM manipulation & `setInterval` timer) |

## 📁 Project Structure

- `index.html` — Page layout, legend, seat `E5`, and checkout controls
- `style.css` — Cinema dark theme, seat state colors, and centered layout
- `app.js` — State management, countdown timer, and booking/cancel handlers
- `README.md` — Project overview and roadmap

## 🚀 Roadmap

- [ ] Expand seat `E5` into a dynamic **5×6 theater seat grid** using a JavaScript array
- [ ] Add a **2-user toggle** (`Rahul` vs. `Priya`) to simulate concurrent seat locking
- [ ] Persist seat states and lock expiry timestamps with `localStorage`
- [ ] Connect the frontend to a **FastAPI + SQLite** backend for real multi-user booking

## 👨‍💻 Author

**Anshu Kumar** — [GitHub @ksanshu](https://github.com/ksanshu)