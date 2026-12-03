function OrderRow({ order, dispatch }) {
  return (
    <tr className={order.delivered ? 'delivered-row' : ''}>
      <td>#{order.id}</td>
      <td>{order.customer}</td>
      <td>{order.area}</td>
      <td>{order.thalis}</td>
      <td>{order.delivered ? 'Delivered' : 'Pending'}</td>
      <td>
        <div className="btn-row" style={{ margin: 0 }}>
          <button type="button" onClick={() => dispatch({ type: 'mark_delivered', payload: order.id })}>Mark Delivered</button>
          <button type="button" className="danger" onClick={() => dispatch({ type: 'delete_order', payload: order.id })}>Delete</button>
        </div>
      </td>
    </tr>
  );
}
export default OrderRow;
