const SnackCard = ({ snack, onOrder }) => {
  return (

    <div className="p-4 border rounded">
      <h2>{snack.name}</h2>
      <p>₹{snack.price}</p>
      <p>Orders: {snack.ordersCount}</p>

      <button onClick={onOrder} className="bg-blue-500 text-white px-2 py-1 mt-2 rounded">
        Order
      </button>
    </div>
  );
};

export default SnackCard;