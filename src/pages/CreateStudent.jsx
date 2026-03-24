import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { addStudent } from "../store/slices/studentSlice";

const CreateStudent = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // 🔥 Generate referral code
  const generateCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  };

  const onSubmit = (data) => {
    const newStudent = {
      id: Date.now(),
      name: data.name,
      referralCode: generateCode(),
      totalSpent: 0,
    };

    dispatch(addStudent(newStudent));

    // redirect to students page
    navigate("/students");
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Create Student</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 max-w-md"
      >
        {/* Name Input */}
        <div>
          <input
            type="text"
            placeholder="Enter student name"
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 3,
                message: "Minimum 3 characters",
              },
            })}
            className="w-full border p-2"
          />
          {errors.name && (
            <p className="text-red-500 text-sm">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Create Student
        </button>
      </form>
    </div>
  );
};

export default CreateStudent;