import { useState } from 'react';

export default function Question3() {
  const [showWarning, setShowWarning] = useState(false);

  function handleDelete() {
    setShowWarning(true);
  }

  function handleProceed() {
    setShowWarning(false);
  }

  return (
    <div>
      {showWarning && (
        <div data-testid="alert" id="alert">
          <h2>Are you sure?</h2>
          <p>These changes can't be reverted!</p>
          <button onClick={handleProceed}>Proceed</button>
        </div>
      )}

      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}