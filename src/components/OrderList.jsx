import { useSelector } from "react-redux";
import OrderItem from "./OrderItem";

const OrderList = ({ studentId }) => {
  const orders = useSelector((state) => state.orders.orders);

  const studentOrders = orders.filter(
    (order) => order.studentId === studentId
  );

  if (studentOrders.length === 0) {
    return <p>No orders yet</p>;
  }

  return (
    <div className="space-y-2 mt-2">
      {studentOrders.map((order) => (
        <OrderItem key={order.id} order={order} />
      ))}
    </div>
  );
};

export default OrderList;