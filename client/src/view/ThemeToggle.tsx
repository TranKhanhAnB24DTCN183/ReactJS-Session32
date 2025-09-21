import { useSelector, useDispatch } from 'react-redux';

export default function ThemeToggle() {
  const darkMode = useSelector((state: any) => state.theme.darkMode);
  const dispatch = useDispatch();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: 'TOGGLE_THEME', payload: e.target.checked });
  };

  return (
    <div
      style={{
        textAlign: 'center',
        backgroundColor: darkMode ? '#222' : '#fff',
        color: darkMode ? '#fff' : '#000',
        height: '100vh'
      }}
    >
      <label>
        <input type="checkbox" checked={darkMode} onChange={handleChange} /> Dark Mode
      </label>
    </div>
  );
}
