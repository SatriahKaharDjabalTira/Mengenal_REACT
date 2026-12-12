import { CATEGORIES, PRIORITIES, STATUS_FILTERS } from "../constants";

export default function FilterBar({ value, onChange }) {
  return (
    <div className="filter-bar">
      <input
        className="search"
        placeholder="🔍 Cari pekerjaan..."
        value={value.search}
        onChange={(e) => onChange({ search: e.target.value })}
        aria-label="Cari tugas"
      />

      <div className="filter-row">
        <div className="segmented" role="group" aria-label="Filter status">
          {STATUS_FILTERS.map((item) => (
            <button
              key={item.value}
              type="button"
              className={value.status === item.value ? "active" : ""}
              onClick={() => onChange({ status: item.value })}
            >
              {item.label}
            </button>
          ))}
        </div>

        <select
          value={value.category}
          onChange={(e) => onChange({ category: e.target.value })}
          aria-label="Filter kategori"
        >
          <option value="all">Semua kategori</option>
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={value.priority}
          onChange={(e) => onChange({ priority: e.target.value })}
          aria-label="Filter prioritas"
        >
          <option value="all">Semua prioritas</option>
          {PRIORITIES.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
