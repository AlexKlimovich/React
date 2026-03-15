import { FilterPanelProps } from '../types/types';

export default function FilterPanel({
  filters,
  onChange,
  onReset,
}: FilterPanelProps) {
  return (
    <div className="filter-panel">
      <h3>🔍 Фильтры</h3>

      <div>
        <input
          value={filters.brand}
          onChange={(e) => onChange('brand', e.target.value)}
          placeholder="Поиск по бренду"
        />
      </div>

      <div>
        <input
          value={filters.model}
          onChange={(e) => onChange('model', e.target.value)}
          placeholder="Поиск по модели"
        />
      </div>
      <div>
        <label>Год выпуска</label>
        <input
          value={filters.yearFrom}
          type="number"
          onChange={(e) => onChange('yearFrom', e.target.value)}
          placeholder="От"
        />
        <input
          value={filters.yearTo}
          type="number"
          onChange={(e) => onChange('yearTo', e.target.value)}
          placeholder="До"
        />
      </div>
      <div>
        <label>Цена</label>
        <input
          value={filters.priceFrom}
          type="number"
          onChange={(e) => onChange('priceFrom', e.target.value)}
          placeholder="От"
        />
        <input
          value={filters.priceTo}
          type="number"
          onChange={(e) => onChange('priceTo', e.target.value)}
          placeholder="До"
        />
      </div>
      <div>
        <select
          value={filters.type}
          onChange={(e) => onChange('type', e.target.value)}
        >
          <option value="">Все типы</option>
          <option value="Седан">Седан</option>
          <option value="Внедорожник">Внедорожник</option>
          <option value="Хетчбэк">Хетчбэк</option>
          <option value="Купе">Купе</option>
        </select>
      </div>
      <button type="button" onClick={onReset}>
        Сбросить фильтры
      </button>
    </div>
  );
}
