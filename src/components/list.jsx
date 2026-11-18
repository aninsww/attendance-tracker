function List() {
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
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>18.11.2026</td>
            <td>Опоздание</td>
            <td>Транспорт</td>
            <td>Ожидает</td>
          </tr>

          <tr>
            <td>17.11.2026</td>
            <td>Отпуск</td>
            <td>Личные обстоятельства</td>
            <td>Одобрено</td>
          </tr>

          <tr>
            <td>16.11.2026</td>
            <td>Прогул</td>
            <td>Без причины</td>
            <td>Отклонено</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default List;