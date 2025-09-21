import { useSelector } from 'react-redux';

export default function Profile() {
  const profile = useSelector((state: any) => state.profile);

  return (
    <div style={{ marginLeft: '500px', marginTop: '50px' }}>
      <h2></h2>
      {profile.user.map((u: any) => (
        <div key={u.id} style={{ marginBottom: '10px' }}>
          <p>ID: {u.id}</p>
          <p>Name: {u.name}</p>
          <p>Age: {u.age}</p>
          <p>Address: {u.address}</p>
        </div>
      ))}
    </div>
  );
}
