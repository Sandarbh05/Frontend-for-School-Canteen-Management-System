import { useSelector } from "react-redux";
import StudentCard from "./StudentCard";

const StudentList = () => {
  const students = useSelector((state) => state.students.students);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Students</h1>

      <div className="grid grid-cols-2 gap-4">
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
};

export default StudentList;