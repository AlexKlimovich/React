import { useState } from 'react';
import { Props, Form } from '../types/types';

const emptyForm: Form = {
  brand: '',
  model: '',
  year: '',
  price: '',
  type: '',
};

export default function AddCarForm({ onAdd }: Props) {
  const [form, setForm] = useState<Form>(emptyForm);
  function handleSubmit() {
    onAdd({
      brand: form.brand,
      model: form.model,
      year: Number(form.year),
      price: Number(form.price),
      type: form.type,
    });
  }
  function handleOnChange(label: keyof Form, value: string) {
    console.log(1);
    setForm({ ...form, [label]: value });
  }

  return (
    <div>
      <form>
        <div>
          <label>Марка</label>
          <input
            onChange={(e) => handleOnChange('brand', e.target.value)}
          ></input>
        </div>
        <div>
          <label>Модель</label>
          <input
            onChange={(e) => handleOnChange('model', e.target.value)}
          ></input>
        </div>
        <div>
          <label>Год</label>
          <input
            onChange={(e) => handleOnChange('year', e.target.value)}
          ></input>
        </div>
        <div>
          <label>Цена</label>
          <input
            onChange={(e) => handleOnChange('price', e.target.value)}
          ></input>
        </div>
        <div>
          <label>Кузов</label>
          <input
            onChange={(e) => handleOnChange('type', e.target.value)}
          ></input>
        </div>
        <button onClick={handleSubmit}>Добавить</button>
      </form>
    </div>
  );
}
