import FilterBar from './FilterBar';
import GuestTable from './GuestTable';

function MainPanel() {
  return (
    <main className="panel">
      <h2>Guest List</h2>
      <FilterBar />
      <GuestTable />
    </main>
  );
}

export default MainPanel;
