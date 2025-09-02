import './App.css';
import Button from './components/button/Button';
import Body from './layouts/Body/Body';
import LeftPanel from './layouts/leftPanel/LeftPanel';
import JournalList from './components/journalList/JournalList';
import Header from './components/header/Header';
import JournalAddButton from './components/journalAddButton/journalAddButton';
import JournalForm from './components/journalForm/JournalForm';
import { useLocalStorage } from './hooks/use-localstorage.hook';
import { UserContext } from './context/user.context';


const INITIAL_DATA = [
  // {
  //   id: 1,
  //   title: "Поход в годы",
  //   date: new Date(),
  //   text: "Горные походы открывают удивительные природные ландшафты, испытывают туристов физически и морально, дают возможность почувствовать себя первопроходцем."
  // },
  // {
  //   id: 2,
  //   title: "Поход в годы 2",
  //   date: new Date(),
  //   text: "Горные походы открывают 2"
  // }

]

function mapItems(items) {
  if (!items) {
    return [];
  }
  return items.map(i => ({
    ...i,
    date: new Date(i.date)
  }));
}

function App() {

  const [items, setItems] = useLocalStorage('data');

  const addItem = item => {
    console.log(item.date);
        console.log(items.length);

    setItems([...mapItems(items), {
      text: item.text,
      title: item.title,
      date: new Date(item.date),
      id: items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1
    }]);
  };

  return (
    <UserContext.Provider value={{userId: items.length}}>
      <div className="app">
        <LeftPanel>
          <Header />
          <JournalAddButton />

          <JournalList items={mapItems(items)} />
        </LeftPanel>
        <Body>
          <JournalForm onSubmit={addItem} />
        </Body>
      </div>
    </UserContext.Provider>
  )
}

export default App
