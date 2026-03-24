// import { Outlet } from "react-router-dom";
// import { useEffect } from "react";
// import { useDispatch } from "react-redux";

// import { getStudents } from "./services/api";
// import { setStudents } from "./store/slices/studentSlice";

// function App() {
//   const dispatch = useDispatch();

//   useEffect(() => {
//     const fetchStudents = async () => {
//       const data = await getStudents();
//       dispatch(setStudents(data));
//     };

//     fetchStudents();
//   }, [dispatch]);

//   return (
//     <div>
//       <header>School Canteen</header>
//       <Outlet />
//       <footer>© Edzy</footer>
//     </div>
//   );
// }

// export default App;

import { Outlet, Link } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { getStudents } from "./services/api";
import { setStudents } from "./store/slices/studentSlice";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchStudents = async () => {
      const data = await getStudents();
      dispatch(setStudents(data));
    };

    fetchStudents();
  }, [dispatch]);

  return (
    <div>
      {/* 🔥 Header with Navigation */}
      <header className="flex justify-between items-center p-4 bg-gray-200">
        <h1 className="font-bold">School Canteen</h1>

        <nav className="flex gap-4">
          <Link to="/">Snacks</Link>
          <Link to="/students">Students</Link>
          <Link to="/create-student">Add Student</Link>
        </nav>
      </header>

      {/* Page Content */}
      <Outlet />

      {/* Footer */}
      <footer className="p-4 bg-gray-200 text-center">
        © Edzy
      </footer>
    </div>
  );
}

export default App;