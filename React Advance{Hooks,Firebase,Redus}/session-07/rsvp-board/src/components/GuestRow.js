function GuestRow({ guest }) {
  return (
    <tr>
      <td>{guest.name}</td>
      <td>{guest.headcount}</td>
      <td>{guest.status}</td>
    </tr>
  );
}

export default GuestRow;
