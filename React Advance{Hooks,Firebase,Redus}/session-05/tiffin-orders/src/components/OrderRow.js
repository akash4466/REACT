import { useState } from 'react';

function OrderRow({ order, dispatch }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftArea, setDraftArea] = useState(order.area);
  const [draftThalis, setDraftThalis] = useState(order.thalis);

  const handleStartEdit = () => {
    setDraftArea(order.area);
    setDraftThalis(order.thalis);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!draftArea.trim()) return;
    dispatch({
      type: 'edit_order',
      payload: {
        id: order.id,
        area: draftArea.trim(),
        thalis: Number(draftThalis),
      },
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  return (
    <tr className={order.delivered ? 'delivered-row' : ''}>
      <td>#{order.id}</td>
      <td>{order.customer}</td>
      <td>
        {isEditing ? (
          <input
            type="text"
            aria-label="Edit area"
            value={draftArea}
            onChange={(e) => setDraftArea(e.target.value)}
          />
        ) : (
          order.area
        )}
      </td>
      <td>
        {isEditing ? (
          <input
            type="number"
            min="1"
            aria-label="Edit thalis"
            value={draftThalis}
            onChange={(e) => setDraftThalis(e.target.value)}
          />
        ) : (
          order.thalis
        )}
      </td>
      <td>{order.delivered ? 'Delivered' : 'Pending'}</td>
      <td>
        <div className="btn-row" style={{ margin: 0 }}>
          {isEditing ? (
            <>
              <button type="button" className="primary" onClick={handleSave}>
                Save
              </button>
              <button type="button" onClick={handleCancel}>
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() =>
                  dispatch({ type: 'mark_delivered', payload: order.id })
                }
              >
                {order.delivered ? 'Mark Pending' : 'Mark Delivered'}
              </button>
              <button type="button" onClick={handleStartEdit}>
                Edit
              </button>
              <button
                type="button"
                className="danger"
                onClick={() =>
                  dispatch({ type: 'delete_order', payload: order.id })
                }
              >
                Delete
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}

export default OrderRow;
