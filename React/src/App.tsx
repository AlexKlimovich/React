import { useEffect, useState } from 'react';
import { Car, Filters } from './types/types';
import AddCarForm from './components/AddCarForm';
import CarTable from './components/CarTable';
import FilterPanel from './components/FilterPanel';
import reactLogo from './assets/react.svg';
import { saveToStorage, loadFromStorage } from './storage/storage';
import './App.css';

function App() {
  const emptyFilters = {
    brand: '',
    model: '',
    type: '',
    yearFrom: '',
    yearTo: '',
    priceFrom: '',
    priceTo: '',
  };
  const [cars, setCars] = useState<Car[]>(() =>
    loadFromStorage<Car[]>('massCars'),
  );
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  useEffect(() => saveToStorage<Car[]>(cars, 'massCars'), [cars]);
  function addCar(car: Omit<Car, 'id'>) {
    const newCar: Car = { ...car, id: Date.now() };
    setCars((prevCars) => [newCar, ...prevCars]);
    console.log(cars);
  }
  function deleteCar(id: number) {
    setCars((prevCars) => prevCars.filter((car) => car.id !== id));
  }

  const filteredCars = cars.filter((car) => {
    const brandMatch =
      filters.brand === '' ||
      car.brand.toLowerCase().includes(filters.brand.toLowerCase());

    const modelMatch =
      filters.model === '' ||
      car.model.toLowerCase().includes(filters.model.toLowerCase());

    const typeMatch = filters.type === '' || car.type === filters.type;
    const yearFromMatch =
      filters.yearFrom === '' || car.year >= Number(filters.yearFrom);

    const yearToMatch =
      filters.yearTo === '' || car.year <= Number(filters.yearTo);

    const priceFromMatch =
      filters.priceFrom === '' || car.price >= Number(filters.priceFrom);

    const priceToMatch =
      filters.priceTo === '' || car.price <= Number(filters.priceTo);

    return (
      brandMatch &&
      modelMatch &&
      typeMatch &&
      yearFromMatch &&
      yearToMatch &&
      priceFromMatch &&
      priceToMatch
    );
  });

  function updateFilter(field: keyof Filters, value: string) {
    setFilters((prev) => ({ ...prev, [field]: value }));
  }

  return (
    <div>
      <h1>🚗 Car Manager</h1>

      <div className="layout">
        <div className="sidebar">
          <AddCarForm onAdd={addCar} />
          <FilterPanel
            filters={filters}
            onChange={updateFilter}
            onReset={() => setFilters(emptyFilters)}
          />
        </div>

        <CarTable
          // cars={cars}
          cars={filteredCars}
          // totalCount={cars.length}
          onDelete={deleteCar}
        />
      </div>
    </div>
  );
}

export default App;
