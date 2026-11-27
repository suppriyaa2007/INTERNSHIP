import { useState } from 'react';
import Button from './UI/button';

export function Count() {
  const [count, setCount] = useState(0);
  const [showCount, setShowCount] = useState(true);

  const handleIncrease = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  const handleShowCount = () => {
    setShowCount((prevShow) => !prevShow);
  };

  return (
    <section className="counter-section">
      {showCount && <p className="count-value">Count: {count}</p>}
      <div className="counter-buttons">
        <Button type="button" variant="black" onClick={handleIncrease}>
          Increase
        </Button>
        <Button type="button" variant="red" onClick={handleReset}>
          Reset
        </Button>
        <Button type="button" variant="simple" onClick={handleShowCount}>
          Show Count
        </Button>
      </div>
    </section>
  );
}

export default Count;
