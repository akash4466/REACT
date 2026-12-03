import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

export const MENU_LOADING = 'MENU_LOADING';
export const MENU_LOADED = 'MENU_LOADED';
export const MENU_FAILED = 'MENU_FAILED';

export function fetchMenu() {
  return async (dispatch) => {
    dispatch({ type: MENU_LOADING });
    try {
      if (!db) {
        throw new Error('Firebase is not configured. Add credentials to .env.local.');
      }
      const snapshot = await getDocs(collection(db, 'canteenMenu'));
      const items = snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));
      dispatch({ type: MENU_LOADED, payload: items });
    } catch (error) {
      dispatch({
        type: MENU_FAILED,
        payload: error.message || 'Failed to load menu',
      });
    }
  };
}
