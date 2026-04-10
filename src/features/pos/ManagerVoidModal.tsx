import { useState } from 'react';
import styles from './pos.module.css';
import { X, Lock, Warning, Trash } from '@phosphor-icons/react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  itemName: string;
}

const VOID_REASONS = [
  'Wrong Order / Entry Error',
  'Kitchen Mistake / Quality Issue',
  'Customer Changed Mind',
  'Out of Stock',
  'Other / Spill / Waste'
];

export const ManagerVoidModal = ({ isOpen, onClose, onConfirm, itemName }: Props) => {
  const [pin, setPin] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [error, setError] = useState('');
  const [selectedReason, setSelectedReason] = useState('');

  const handleVerifyPin = () => {
    if (pin === '8888') {
      setIsAuthorized(true);
      setError('');
    } else {
      setError('Incorrect Manager PIN. Access Denied.');
      setPin('');
    }
  };

  const handleFinalVoid = () => {
    if (selectedReason) {
      onConfirm(selectedReason);
      resetAndClose();
    }
  };

  const resetAndClose = () => {
    setPin('');
    setIsAuthorized(false);
    setError('');
    setSelectedReason('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={resetAndClose} style={{ zIndex: 1200 }}>
      <div className={styles.voidModal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.voidHeader}>
          <div className={styles.voidIconWrapper}>
            <Warning size={24} weight="fill" color="#ef4444" />
          </div>
          <div className={styles.voidHeaderText}>
            <h3>Manager Void Authorization</h3>
            <p>Item: {itemName}</p>
          </div>
          <button className={styles.closeBtn} onClick={resetAndClose}>
            <X size={20} />
          </button>
        </div>

        <div className={styles.voidBody}>
          {!isAuthorized ? (
            <div className={styles.pinSection}>
              <div className={styles.lockIcon}>
                <Lock size={48} weight="duotone" />
              </div>
              <p>Please enter Manager PIN to authorize this void.</p>
              <input
                type="password"
                className={`${styles.pinInput} ${error ? styles.pinError : ''}`}
                placeholder="••••"
                value={pin}
                maxLength={4}
                onChange={(e) => {
                  setPin(e.target.value);
                  if (error) setError('');
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleVerifyPin()}
                autoFocus
              />
              {error && <div className={styles.errorMsg}>{error}</div>}
              <button className={styles.verifyBtn} onClick={handleVerifyPin}>
                Verify PIN
              </button>
            </div>
          ) : (
            <div className={styles.reasonSection}>
              <p className={styles.reasonHint}>Select a reason for voiding this item:</p>
              <div className={styles.reasonGrid}>
                {VOID_REASONS.map((reason) => (
                  <button
                    key={reason}
                    className={`${styles.reasonBtn} ${selectedReason === reason ? styles.activeReason : ''}`}
                    onClick={() => setSelectedReason(reason)}
                  >
                    {reason}
                  </button>
                ))}
              </div>
              <button
                className={styles.finalVoidBtn}
                disabled={!selectedReason}
                onClick={handleFinalVoid}
              >
                <Trash size={18} weight="bold" />
                Confirm Void & Log Waste
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
