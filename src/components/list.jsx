function List({ records, onDelete, onEdit, onStatusChange }) {
  return (
    <div className="records">
      <h2>Последние записи</h2>

      <table>
        <thead>
          <tr>
            <th>Дата</th>
            <th>Тип</th>
            <th>Причина</th>
            <th>Статус</th>
            <th>Действия</th>
          </tr>
        </thead>

        <tbody>
          {records.map((record) => (
            <tr key={record.id}>
              <td>{record.date}</td>
              <td>{record.type}</td>
              <td>{record.reason}</td>
              <td>
                <select
                  value={record.status}
                  onChange={(event) => onStatusChange(record.id, event.target.value)}
                >
                  <option value="Ожидает">Ожидает</option>
                  <option value="Одобрено">Одобрено</option>
                  <option value="Отклонено">Отклонено</option>
                </select>
              </td>
              <td>
                <button onClick={() => onDelete(record.id)}>
                  Удалить
                </button>
                <button onClick={() => onEdit(record.id)}>
                  Изменить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default List;