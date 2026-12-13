import { useState, useEffect } from 'react';
import Header from './components/header';
import Menu from './components/menu';
import Stats from './components/stats';
import List from './components/list';
import Form from './components/form';

function App() {
  const [records, setRecords] = useState(() => {
  const savedRecords = localStorage.getItem('records');
  return savedRecords ? JSON.parse(savedRecords) : [];
});

  function addRecord(record) {
    setRecords([...records, record]);
  }
  function deleteRecord(id) {
  const confirmDelete = window.confirm('Вы действительно хотите удалить запись?');

  if (confirmDelete) {
    setRecords(records.filter((record) => record.id !== id));
  }
}
function editRecord(id) {
  const record = records.find((item) => item.id === id);

  if (!record) return;

  const newReason = prompt('Измените причину: ', record.reason);

  if (newReason !== null && newReason.trim()) {
    setRecords(records.map((item) =>
      item.id === id
    ? {...item, reason: newReason.trim() }
    : item 
  ));
  }
}
function updateStatus(id, newStatus) {
  setRecords(records.map((record) =>
    record.id === id
      ? { ...record, status: newStatus }
      : record
  ));
}
  useEffect(() => {
    localStorage.setItem('records', JSON.stringify(records));
  }, [records]);
  return (
    <div className='app'>
      <Header />

      <div className='layout'>
        <Menu />

        <main className='content' id="home">
          <h2>Главная</h2>
          <p>Добро пожаловать в Attendance Tracker!</p>

          <Stats />
          <div id="records">
         <List
            records={records}
            onDelete={deleteRecord}
            onEdit={editRecord}
            onStatusChange={updateStatus}
          />
          </div>
          <div id="form">
          <Form onAdd={addRecord} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;