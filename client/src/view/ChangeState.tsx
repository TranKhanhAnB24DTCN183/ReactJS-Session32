import { useSelector, useDispatch } from 'react-redux';

export default function ChangeState() {
  const company = useSelector((state: any) => state.company.company); // ✅ dùng any
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>Company: {company}</h2>
      <button onClick={() => dispatch({ type: 'CHANGE_COMPANY' })}>Change state</button>
    </div>
  );
}
