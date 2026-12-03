import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from '../firebase';
import {
  FEES_ADDED,
  FEES_FAILED,
  FEES_LOADED,
  FEES_LOADING,
  FEES_REMOVED,
  FEES_SAVING,
  FEES_UPDATED,
} from './feesReducer';

export function loadFees(uid) {
  return async (dispatch) => {
    dispatch({ type: FEES_LOADING });
    try {
      if (!db) {
        throw new Error('Firebase is not configured. Add credentials to .env.local.');
      }
      const q = query(collection(db, 'fees'), where('ownerId', '==', uid));
      const snapshot = await getDocs(q);
      const records = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      dispatch({ type: FEES_LOADED, payload: records });
    } catch (err) {
      dispatch({
        type: FEES_FAILED,
        payload: err.message || 'Could not load fee records',
      });
    }
  };
}

export function addFee(record) {
  return async (dispatch) => {
    dispatch({ type: FEES_SAVING });
    try {
      if (!db) {
        throw new Error('Firebase is not configured. Add credentials to .env.local.');
      }
      const payload = {
        studentName: record.studentName,
        className: record.className,
        month: record.month,
        amount: Number(record.amount),
        status: 'Pending',
        ownerId: record.ownerId,
      };
      const docRef = await addDoc(collection(db, 'fees'), payload);
      dispatch({
        type: FEES_ADDED,
        payload: { id: docRef.id, ...payload },
      });
    } catch (err) {
      dispatch({
        type: FEES_FAILED,
        payload: err.message || 'Could not save fee record',
      });
    }
  };
}

export function markPaid(id) {
  return async (dispatch) => {
    try {
      if (!db) {
        throw new Error('Firebase is not configured. Add credentials to .env.local.');
      }
      await updateDoc(doc(db, 'fees', id), { status: 'Paid' });
      dispatch({
        type: FEES_UPDATED,
        payload: { id, changes: { status: 'Paid' } },
      });
    } catch (err) {
      dispatch({
        type: FEES_FAILED,
        payload: err.message || 'Could not update fee record',
      });
    }
  };
}

export function deleteFee(id) {
  return async (dispatch) => {
    try {
      if (!db) {
        throw new Error('Firebase is not configured. Add credentials to .env.local.');
      }
      await deleteDoc(doc(db, 'fees', id));
      dispatch({ type: FEES_REMOVED, payload: id });
    } catch (err) {
      dispatch({
        type: FEES_FAILED,
        payload: err.message || 'Could not delete fee record',
      });
    }
  };
}
