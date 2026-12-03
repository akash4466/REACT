import { useFilter } from '../context/FilterContext';

const STATUSES = ['All', 'Confirmed', 'Declined', 'Pending'];

function FilterBar() {
  const { filter, setFilter } = useFilter();

  return (
    <div className="filter-bar">
      {STATUSES.map((status) => (
        <button
          key={status}
          type="button"
          className={filter === status ? 'active' : ''}
          onClick={() => setFilter(status)}
        >
          {status}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
