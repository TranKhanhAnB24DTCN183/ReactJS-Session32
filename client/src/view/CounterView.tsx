import { useSelector, useDispatch } from 'react-redux';

export default function CounterView() {
  const count = useSelector((state: any) => state.counter.value);
  const dispatch = useDispatch();

  const handleRandom = () => {
    const randomNumber = Math.floor(Math.random() * 100);
    dispatch({ type: 'RANDOM', payload: randomNumber });
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <p>Count: {count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
      <button onClick={handleRandom}>Random</button>
    </div>
  );
}
