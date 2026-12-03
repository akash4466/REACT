import { useFilter } from '../context/FilterContext';

export default function FilterBar() {
  const { filter, setFilter } = useFilter();
  return (
    <div className="filter-bar">
      {['All', 'Confirmed', 'Declined', 'Pending'].map((status) => (
        <button key={status} type="button" className={filter === status ? 'active' : ''} onClick={() => setFilter(status)}>
          {status}
        </button>
      ))}
    </div>
  );
}
