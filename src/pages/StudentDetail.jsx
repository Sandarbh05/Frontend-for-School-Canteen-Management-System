import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import OrderList from "../components/OrderList";

const StudentDetail = () => {
  const { id } = useParams();

  const students = useSelector((state) => state.students.students);

  const student = students.find((s) => s.id === Number(id));

  if (!student) return <p>Student not found</p>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">{student.name}</h1>

      <p>Referral Code: {student.referralCode}</p>
      <p>Total Spent: ₹{student.totalSpent}</p>

      <h2 className="mt-4 font-semibold">Orders</h2>

      <OrderList studentId={student.id} />
    </div>
  );
};

export default StudentDetail;