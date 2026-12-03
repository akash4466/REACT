import { useReducer, useState } from 'react';
import { initialState, orderReducer } from '../orderReducer';

function OrderSlip() {
  const [state, dispatch] = useReducer(orderReducer, initialState);
  const [draftInput, setDraftInput] = useState(null);

  const totalAmount =
    state.thali * 80 + state.extraRoti * 8 + (state.sweet ? 20 : 0);

  const handleThaliInput = (e) => {
    const raw = e.target.value;
    if (raw === '') {
      setDraftInput('');
      return;
    }
    setDraftInput(null);
    dispatch({ type: 'set_thali', payload: Number(raw) });
  };

  return (
    <section className="card">
      <h1>Tiffin Order Slip</h1>
      <div className="btn-row">
        <button
          type="button"
          className="primary"
          onClick={() => {
            setDraftInput(null);
            dispatch({ type: 'add_thali' });
          }}
        >
          + Add Thali
        </button>
        <button
          type="button"
          onClick={() => {
            setDraftInput(null);
            dispatch({ type: 'remove_thali' });
          }}
        >
          - Remove Thali
        </button>
        <button type="button" onClick={() => dispatch({ type: 'add_roti' })}>
          +2 Extra Roti ({state.extraRoti}/8)
        </button>
        <button type="button" onClick={() => dispatch({ type: 'toggle_sweet' })}>
          {state.sweet ? 'Remove Sweet' : 'Add Sweet (+₹20)'}
        </button>
        <button
          type="button"
          className="danger"
          onClick={() => {
            setDraftInput(null);
            dispatch({ type: 'reset' });
          }}
        >
          Reset
        </button>
      </div>

      <div>
        <label htmlFor="thali-input">Number of thalis: </label>
        <input
          id="thali-input"
          type="number"
          value={draftInput !== null ? draftInput : state.thali}
          onChange={handleThaliInput}
        />
      </div>

      <div className="bill-box">
        <p>Thalis: {state.thali} × ₹80 = ₹{state.thali * 80}</p>
        <p>Extra Rotis: {state.extraRoti} × ₹8 = ₹{state.extraRoti * 8}</p>
        <p>Sweet: {state.sweet ? 'Yes (₹20)' : 'No (₹0)'}</p>
        <h3>Total Amount: ₹{totalAmount}</h3>
      </div>
    </section>
  );
}

export default OrderSlip;
