import { useState } from 'react';

export default function Question4() {
  const [isActive, setIsActive] = useState(false);

  function handleToggleStyle() {
    setIsActive(true);
  }

  return (
    <div>
      <p className={isActive ? 'active' : ''}>Style me!</p>
      <button onClick={handleToggleStyle}>Toggle style</button>
    </div>
  );
}