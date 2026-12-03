import { useReducer, useState } from 'react';
import { initialState, orderReducer } from '../orderReducer';

const THALI_PRICE = 80;
const ROTI_PRICE = 8;
const SWEET_PRICE = 20;

function OrderSlip() {
  const [state, dispatch] = useReducer(orderReducer, initialState);
  const [draftInput, setDraftInput] = useState(null);

  const totalAmount =
    state.thali * THALI_PRICE +
    state.extraRoti * ROTI_PRICE +
    (state.sweet ? SWEET_PRICE : 0);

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
      <h2>Single Tiffin Order Slip</h2>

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
        <button
          type="button"
          onClick={() => dispatch({ type: 'add_roti' })}
        >
          +2 Extra Roti ({state.extraRoti}/8)
        </button>
        <button
          type="button"
          onClick={() => dispatch({ type: 'toggle_sweet' })}
        >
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
        <label htmlFor="thali-count-input">Number of thalis: </label>
        <input
          id="thali-count-input"
          type="number"
          value={draftInput !== null ? draftInput : state.thali}
          onChange={handleThaliInput}
        />
      </div>

      <div className="bill-box">
        <p>
          Thalis: <strong>{state.thali}</strong> × ₹{THALI_PRICE} = ₹
          {state.thali * THALI_PRICE}
        </p>
        <p>
          Extra Rotis: <strong>{state.extraRoti}</strong> × ₹{ROTI_PRICE} = ₹
          {state.extraRoti * ROTI_PRICE}
        </p>
        <p>
          Sweet: <strong>{state.sweet ? 'Yes (₹20)' : 'No (₹0)'}</strong>
        </p>
        <h3>Total Bill: ₹{totalAmount}</h3>
      </div>
    </section>
  );
}

export default OrderSlip;
