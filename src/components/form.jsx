import { useState } from 'react';

function Form({ onAdd }) {
  const [date, setDate] = useState('');
  const [type, setType] = useState('Опоздание');
  const [reason, setReason] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (!date || !reason.trim()) {
      alert('Заполните все поля');
      return;
    }

    onAdd({
      id: Date.now(),
      date,
      type,
      reason,
      status: 'Ожидает'
    });

    setDate('');
    setType('Опоздание');
    setReason('');
  }

  return (
    <div className="form-container">
      <h2>Добавить запись</h2>

      <form onSubmit={handleSubmit}>
        <label>Дата</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <label>Тип записи</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option>Опоздание</option>
          <option>Прогул</option>
          <option>Отпуск</option>
          <option>За свой счёт</option>
        </select>

        <label>Причина</label>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Укажите причину..."
        />

        <button type="submit">Создать запись</button>
      </form>
    </div>
  );
}

export default Form;