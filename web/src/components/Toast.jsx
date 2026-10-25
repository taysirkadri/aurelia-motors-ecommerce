import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearToast } from '../store/slices/uiSlice';

const Toast = () => {
  const dispatch = useDispatch();
  const message = useSelector((state) => state.ui.toast);

  useEffect(() => {
    if (!message) return undefined;
    const timer = setTimeout(() => {
      dispatch(clearToast());
    }, 2800);
    return () => clearTimeout(timer);
  }, [message, dispatch]);

  if (!message) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      {message}
    </div>
  );
};

export default Toast;
