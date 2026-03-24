import { useNavigate } from "react-router-dom";

const StudentCard = ({ student }) => {
  const navigate = useNavigate();

  return (
    <div className="p-4 border rounded">
      <h2 className="text-lg font-semibold">{student.name}</h2>

      <p>Referral: {student.referralCode}</p>
      <p>Total Spent: ₹{student.totalSpent}</p>

      <button
        onClick={() => navigate(`/students/${student.id}`)}
        className="bg-blue-500 text-white px-3 py-1 mt-2 rounded"
      >
        View Details
      </button>
    </div>
  );
};

export default StudentCard;