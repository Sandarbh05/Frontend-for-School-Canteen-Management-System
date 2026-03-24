// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { setSnacks } from "../store/slices/snackSlice";
// import { getSnacks } from "../services/api";
// import SnackCard from "./SnackCard";

// const SnackList = () => {
//   const dispatch = useDispatch();
//   const snacks = useSelector((state) => state.snacks.snacks);

//   useEffect(() => {
//     const fetchData = async () => {
//       const data = await getSnacks();
//       dispatch(setSnacks(data));
//     };
//     fetchData();
//   }, [dispatch]);

//   return (
//     <div className="grid grid-cols-2 gap-4">
//       {snacks.map((snack) => (
//         <SnackCard key={snack.id} snack={snack} />
//       ))}
//     </div>
//   );
// };

// export default SnackList;

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { setSnacks } from "../store/slices/snackSlice";
import { getSnacks } from "../services/api";

import SnackCard from "./SnackCard";
import OrderModal from "./OrderModal";

const SnackList = () => {
  const dispatch = useDispatch();
  const snacks = useSelector((state) => state.snacks.snacks);

  const [selectedSnack, setSelectedSnack] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getSnacks();
      dispatch(setSnacks(data));
    };
    fetchData();
  }, [dispatch]);

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Snacks</h1>

      <div className="grid grid-cols-2 gap-4">
        {snacks.map((snack) => (
          <SnackCard
            key={snack.id}
            snack={snack}
            onOrder={() => setSelectedSnack(snack)}
          />
        ))}
      </div>

      {/* Modal */}
      {selectedSnack && (
        <OrderModal
          snack={selectedSnack}
          onClose={() => setSelectedSnack(null)}
        />
      )}
    </div>
  );
};

export default SnackList;