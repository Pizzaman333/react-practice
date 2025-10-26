import React, { useState, useEffect, useRef } from 'react';
import styles from './CountdownTimer.module.scss';

const CountdownTimer = ({ initialMinutes = 0.1 }) => {
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);
  const [isAvailable, setIsAvailable] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState({ msg: '', type: '' }); 

  const intervalRef = useRef(null);
  const confirmButtonRef = useRef(null);

  // countdown
  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setIsAvailable(false);
          showToast('Time’s up! You can’t buy this item anymore.', 'error');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, []);

  // modal
  useEffect(() => {
    if (showModal && confirmButtonRef.current) {
      confirmButtonRef.current.focus();
    }
  }, [showModal]);

  // toast message
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: '', type: '' }), 3500);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const openModal = () => isAvailable && setShowModal(true);
  const closeModal = () => setShowModal(false);

  const confirmPurchase = () => {
    showToast('Purchase confirmed – thank you!', 'success');
    closeModal();
    setIsAvailable(false);
    clearInterval(intervalRef.current);
  };

  return (
    <>
      {/* toast */}
      {toast.msg && (
        <div className={`${styles.toast} ${styles[toast.type]}`}>
          {toast.msg}
        </div>
      )}

      {/* main thing */}
      <div className={styles.container}>
        <h2 className={styles.title}>Limited Time Offer!</h2>

        <div className={styles.timer}>Time left: {formatTime(timeLeft)}</div>

        <button
          className={`${styles.buyButton} ${!isAvailable ? styles.disabled : ''}`}
          onClick={openModal}
          disabled={!isAvailable}
        >
          Buy Now
        </button>

        {!isAvailable && (
          <p className={styles.expiredMsg}>
            This item is no longer available.
          </p>
        )}
      </div>

      {/* confirmation */}
      {showModal && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>Confirm Purchase</h3>
            <p className={styles.modalText}>
              Buy this item for <strong>$99.99</strong>?
            </p>
            <div className={styles.modalActions}>
              <button
                ref={confirmButtonRef}
                className={styles.confirmButton}
                onClick={confirmPurchase}
              >
                Yes, Buy It!
              </button>
              <button className={styles.cancelButton} onClick={closeModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CountdownTimer;