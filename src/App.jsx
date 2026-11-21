import { useState } from 'react';
import Header from './components/header';
import Menu from './components/menu';
import Stats from './components/stats';
import List from './components/list';
import Form from './components/form';

function App() {
  const [records, setRecords] = useState([]);

  function addRecord(record) {
    setRecords([...records, record]);
  }
  return (
    <div className='app'>
      <Header />

      <div className='layout'>
        <Menu />

        <main className='content'>
          <h2>Главная</h2>
          <p>Добро пожаловать в Attendance Tracker!</p>

          <Stats />
          <List records={records}/>
          <Form onAdd={addRecord} />
        </main>
      </div>
    </div>
  );
}

export default App;