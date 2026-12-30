import type { ChangeEvent } from "react";
import { CATEGORIES, DAYS } from "../types/FitnessClass";
import type { ClassFilterValues } from "../utils/classes";

interface ClassFiltersProps {
  filters: ClassFilterValues;
  onChange: (filters: ClassFilterValues) => void;
}

export default function ClassFilters({ filters, onChange }: ClassFiltersProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    onChange({ ...filters, [event.target.name]: event.target.value });
  }

  return (
    <search className="row g-3 mb-4">
      <div className="col-12 col-md-6">
        <label htmlFor="search" className="form-label">
          Class or instructor
        </label>
        <input
          id="search"
          name="search"
          type="search"
          className="form-control"
          value={filters.search}
          onChange={handleChange}
        />
      </div>
      <div className="col-6 col-md-3">
        <label htmlFor="category" className="form-label">
          Category
        </label>
        <select
          id="category"
          name="category"
          className="form-select"
          value={filters.category}
          onChange={handleChange}
        >
          <option value="">All</option>
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </div>
      <div className="col-6 col-md-3">
        <label htmlFor="day" className="form-label">
          Day
        </label>
        <select
          id="day"
          name="day"
          className="form-select"
          value={filters.day}
          onChange={handleChange}
        >
          <option value="">Any day</option>
          {DAYS.map((day) => (
            <option key={day}>{day}</option>
          ))}
        </select>
      </div>
    </search>
  );
}
