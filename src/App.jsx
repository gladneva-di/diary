import './App.css';
import Button from './components/button/Button';
import Body from './layouts/Body/Body';
import LeftPanel from './layouts/leftPanel/LeftPanel';
import JournalList from './components/journalList/JournalList';
import Header from './components/header/Header';
import JournalAddButton from './components/journalAddButton/journalAddButton';
import JournalForm from './components/journalForm/JournalForm';
import { useEffect, useState } from 'react';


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



function App() {

  const [items, setItems] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('data'));

    if (data) {
      setItems(data.map(item => ({
        ...item,
        date: new Date(item.date)
      })))
    }

  }, [])

  useEffect(() => {
    if (items.length) {
      console.log(items)
      localStorage.setItem('data', JSON.stringify(items))
    }
  }, [items])


  const addItem = item => {
    console.log(item.date);
    setItems(oldItems => [...oldItems, {
      text: item.text,
      title: item.title,
      date: new Date(item.date),
      id: oldItems.length > 0 ? Math.max(...oldItems.map(i => i.id)) + 1 : 1
    }])
  }

  return (
    <div className="app">
      <LeftPanel>
        <Header />
        <JournalAddButton />

        <JournalList items={items} />
      </LeftPanel>
      <Body>
        <JournalForm onSubmit={addItem} />
      </Body>
    </div>
  )
}

export default App
