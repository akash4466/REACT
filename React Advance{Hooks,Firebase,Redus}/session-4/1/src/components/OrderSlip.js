import { useReducer } from 'react';
import { initialState, orderReducer } from '../orderReducer';

function OrderSlip() {
  const [state, dispatch] = useReducer(orderReducer, initialState);
  return (
    <section className="card">
      <h1>Tiffin Order Slip</h1>
      <div className="btn-row">
        <button type="button" className="primary" onClick={() => dispatch({ type: 'add_thali' })}>+ Add Thali</button>
        <button type="button" onClick={() => dispatch({ type: 'remove_thali' })}>- Remove Thali</button>
        <button type="button" className="danger" onClick={() => dispatch({ type: 'reset' })}>Reset</button>
      </div>
      <div className="bill-box">
        <p>Thalis: <strong>{state.thali}</strong></p>
        <h3>Amount (₹80/thali): ₹{state.thali * 80}</h3>
      </div>
    </section>
  );
}
export default OrderSlip;
