import { useEffect, useState } from 'react';
import Button from '../button/Button';
import styles from './JournalForm.module.css';
import cn from 'classnames';

const INITIAL_STATE = {
    title: true,
    text: true,
    date: true,
}

function JournalForm({ onSubmit }) {

    const [formValidState, setFormValidState] = useState(INITIAL_STATE);

    useEffect(() => {
        let timerId;
        if (!formValidState.date || !formValidState.text || !formValidState.title) {
            timerId = setTimeout(() => {
                console.log('Очистка поведения');
                setFormValidState(INITIAL_STATE);
            }, 2000)
        }
        return () => {
            clearTimeout(timerId);
        }

    }, [formValidState])

    const addJournalItem = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const formProps = Object.fromEntries(formData);
        let isFomValid = true;
        if (!formProps.title?.trim().length) {
            setFormValidState(state => ({ ...state, title: false }));
            isFomValid = false;
        } else {
            setFormValidState(state => ({ ...state, title: true }));
        }
        if (!formProps.text?.trim().length) {
            setFormValidState(state => ({ ...state, text: false }));
            isFomValid = false;
        } else {
            setFormValidState(state => ({ ...state, text: true }));
        }
        if (!formProps.date) {
            console.log(typeof formProps.date);
            setFormValidState(state => ({ ...state, date: false }));
            isFomValid = false;
        } else {
            console.log(typeof formProps.date);
            setFormValidState(state => ({ ...state, date: true }));
        }
        if (!isFomValid) {
            return;
        }

        onSubmit(formProps);
    }


    return (
        <form className={styles['journal-form']} onSubmit={addJournalItem}>
            <div>
                <input type="text" name="title" className={cn(styles['input-title'], {
                    [styles['invalid']]: !formValidState.title
                })} />
            </div>
            <div className={styles['form-row']}>
                <label htmlFor="date" className={styles['form-label']}>
                    <img src="/date.svg" alt="Иконка календаря" />
                    <span>Дата</span>
                </label>
                <input type="date" id="date" name="date" className={cn(styles['input'], {
                    [styles['invalid']]: !formValidState.date
                })} />
            </div>
            <div className={styles['form-row']}>
                <label htmlFor="tag" className={styles['form-label']}>
                    <img src="/dir.svg" alt="Иконка папки" />
                    <span>Метки</span>
                </label>
                <input type="text" name="tag" id="tag" className={styles['input']} />
            </div>
            <textarea name="text" id="" cols="30" rows="10" className={cn(styles['input'], {
                [styles['invalid']]: !formValidState.text
            })}></textarea>
            <Button text="Сохранить" />
        </form>
    )
}

export default JournalForm