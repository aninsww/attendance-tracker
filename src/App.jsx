import Header from './components/header';
import Menu from './components/menu';
import Stats from './components/stats';
import List from './components/list';

function App() {
  return (
    <div className='app'>
      <Header />

      <div className='layout'>
        <Menu />

        <main className='content'>
          <h2>Главная</h2>
          <p>Добро пожаловать в Attendance Tracker!</p>

          <Stats />
          <List />
        </main>
      </div>
    </div>
  );
}

export default App;