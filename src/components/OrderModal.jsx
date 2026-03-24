import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";

import { addOrder } from "../store/slices/orderSlice";
import { updateStudentSpending } from "../store/slices/studentSlice";
import { incrementOrderCount } from "../store/slices/snackSlice";

const OrderModal = ({ snack, onClose }) => {
  const dispatch = useDispatch();

  const students = useSelector((state) => state.students.students);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const studentId = Number(data.studentId);
    const quantity = Number(data.quantity);

    const amount = snack.price * quantity;

    const order = {
      id: Date.now(),
      snackId: snack.id,
      studentId,
      quantity,
      amount,
    };

    // 🔥 Dispatch actions
    dispatch(addOrder(order));
    dispatch(updateStudentSpending({ studentId, amount }));
    dispatch(incrementOrderCount(snack.id));

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded w-80 space-y-4"
      >
        <h2 className="text-lg font-bold">Order {snack.name}</h2>

        {/* Student Select */}
        <div>
          <select
            {...register("studentId", { required: "Select a student" })}
            className="w-full border p-2"
          >
            <option value="">Select Student</option>
            {students.map((student) => (
              <option key={student.id} value={student.id}>
                {student.name}
              </option>
            ))}
          </select>
          {errors.studentId && (
            <p className="text-red-500 text-sm">
              {errors.studentId.message}
            </p>
          )}
        </div>

        {/* Quantity Input */}
        <div>
          <input
            type="number"
            placeholder="Quantity (1-5)"
            {...register("quantity", {
              required: "Quantity required",
              min: { value: 1, message: "Min 1" },
              max: { value: 5, message: "Max 5" },
            })}
            className="w-full border p-2"
          />
          {errors.quantity && (
            <p className="text-red-500 text-sm">
              {errors.quantity.message}
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-between">
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Place Order
          </button>

          <button
            type="button"
            onClick={onClose}
            className="bg-gray-300 px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default OrderModal;