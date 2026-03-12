// import { useState } from 'react';
import { PropsCarTable } from '../types/types';

export default function CarTable({ cars, onDelete }: PropsCarTable) {
  return (
    <div className="card">
      <table>
        <thead>
          <tr>
            <th>Марка</th>
            <th>Модель</th>
            <th>Год</th>
            <th>Цена</th>
            <th>Кузов</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car) => (
            <tr>
              <td>{car.brand}</td>
              <td>{car.model}</td>
              <td>{car.year}</td>
              <td>{car.price}</td>
              <td>{car.type}</td>
              <td>
                <button onClick={() => onDelete(car.id)}>Удалить</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
