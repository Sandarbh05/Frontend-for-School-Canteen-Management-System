import { useSelector } from "react-redux";

const OrderItem = ({ order }) => {
  const snacks = useSelector((state) => state.snacks.snacks);

  const snack = snacks.find((s) => s.id === order.snackId);

  return (
    <div className="p-3 border rounded">
      <p><strong>Snack:</strong> {snack?.name}</p>
      <p>Quantity: {order.quantity}</p>
      <p>Amount: ₹{order.amount}</p>
    </div>
  );
};

export default OrderItem;