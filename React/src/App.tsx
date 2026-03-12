import { useEffect, useState } from 'react';
import { Car } from './types/types';
import AddCarForm from './components/AddCarForm';
import CarTable from './components/CarTable';
import reactLogo from './assets/react.svg';
import { saveToStorage, loadFromStorage } from './storage/storage';
import './App.css';

function App() {
  const [cars, setCars] = useState<Car[]>(loadFromStorage<Car[]>('massCars'));
  useEffect(() => saveToStorage<Car[]>(cars, 'massCars'), [cars]);
  function addCar(car: Omit<Car, 'id'>) {
    const newCar: Car = { ...car, id: Date.now() };
    setCars((prevCars) => [newCar, ...prevCars]);
    console.log(cars);
  }
  function deleteCar(id: number) {
    setCars((prevCars) => prevCars.filter((car) => car.id !== id));
  }

  return (
    <div>
      <h1>🚗 Car Manager</h1>

      <div className="layout">
        <div className="sidebar">
          <AddCarForm onAdd={addCar} />
          {/* <FilterPanel
            filters={filters}
            onChange={updateFilter}
            onReset={() => setFilters(emptyFilters)}
          /> */}
        </div>

        <CarTable
          cars={cars}
          // cars={filteredCars}
          // totalCount={cars.length}
          onDelete={deleteCar}
        />
      </div>
    </div>
  );
}

export default App;
