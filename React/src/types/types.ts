export interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  type: string;
}

export interface Form {
  brand: string;
  model: string;
  year: string;
  price: string;
  type: string;
}

// export interface Form extends Omit<Car, 'id'> {}

export interface Props {
  onAdd: (car: Omit<Car, 'id'>) => void;
}

export interface PropsCarTable {
  cars: Car[];
  onDelete: (id: number) => void;
}

export interface Filters {
  brand: string;
  model: string;
  type: string;
  yearFrom: string;
  yearTo: string;
  priceFrom: string;
  priceTo: string;
}

export interface FilterPanelProps {
  filters: Filters;
  onChange: (field: keyof Filters, value: string) => void;
  onReset: () => void;
}
