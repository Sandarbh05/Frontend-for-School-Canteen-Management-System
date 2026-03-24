import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Snacks from "./pages/Snacks";
import Students from "./pages/Students";
import StudentDetail from "./pages/StudentDetail";
import CreateStudent from "./pages/CreateStudent";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Snacks /> }, // ✅ FIXED
      { path: "students", element: <Students /> },
      { path: "students/:id", element: <StudentDetail /> },
      { path: "create-student", element: <CreateStudent /> },
    ],
  },
]);

export default router;