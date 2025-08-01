import CardButton from '../cardButton/CardButton';
import './JournalAddButton.css';


function JournalAddButton() {

    return (
        <CardButton className='journal-add'>
            <img src="/plus.svg" alt="plus"/>
           <span>Новое воспоминание</span>
        </CardButton>
    )
}

export default JournalAddButton