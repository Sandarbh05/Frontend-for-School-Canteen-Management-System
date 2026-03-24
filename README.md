# School Canteen Frontend

## Overview

This is a frontend project built as part of the Edzy screening task.
The idea was to create a simple canteen system where students can view snacks, place orders, and track how much they’ve spent.

I focused mainly on keeping the structure clean and making sure the data flow works properly across components.

---

## Features

* View available snacks with price and order count
* Place an order using a modal
* View all students with their total spending
* Check individual student details and their order history
* Create a new student with basic validation

---

## Tech Stack

* React (Vite)
* Redux Toolkit
* React Router
* React Hook Form
* Tailwind CSS

---

## Project Structure

```
src/
 ├── components/
 ├── pages/
 ├── store/
 ├── services/
 ├── router.jsx
 ├── App.jsx
 ├── main.jsx
```

---

## How it works

* Orders are stored globally using Redux
* When an order is placed:

  * it gets added to the orders list
  * the student’s total spending is updated
  * the snack’s order count increases
* The student detail page simply filters orders based on student ID

---

## Setup

Clone the repo and install dependencies:

```bash
npm install
npm run dev
```

---

## Notes / Assumptions

* Backend is mocked using local data
* No authentication is included since it wasn’t required
* Data is not persisted (resets on refresh)

---

## What I would improve

If I had more time, I would:

* Add proper loading and error states
* Persist data (localStorage or backend)
* Improve UI consistency and responsiveness
* Add filtering or search for students/snacks

---

## Final thoughts

This project helped me focus on structuring components properly and managing shared state efficiently.

— Sandarbh Vansh
