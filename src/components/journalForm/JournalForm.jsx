import { useEffect, useReducer, useRef } from 'react';
import Button from '../button/Button';
import styles from './JournalForm.module.css';
import { formReducer, INITIAL_STATE } from './JournalForm.state.js';
import Input from '../input/Input.jsx';
import { UserContext } from '../../context/user.context.js';

// const INITIAL_STATE = {
//     title: true,
//     text: true,
//     date: true,
// }

function JournalForm({ onSubmit }) {

    const [formState, dispatchForm] = useReducer(formReducer, INITIAL_STATE);

    const { isValid, isFormReadyToSubmit, values } = formState;

    const titleRef = useRef();
    const dateRef = useRef();
    const textRef = useRef();

    const focusError = (isValid) => {
        switch (true) {
            case !isValid.title:
                titleRef.current.focus();
                break;
            case !isValid.date:
                dateRef.current.focus();
                break;
            case !isValid.text:
                textRef.current.focus();
                break;

        }
    }

    // const [formValidState, setFormValidState] = useState(INITIAL_STATE);

    useEffect(() => {
        let timerId;
        if (!isValid.date || !isValid.text || !isValid.title) {
            focusError(isValid);
            timerId = setTimeout(() => {
                console.log('Очистка поведения');
                dispatchForm({ type: 'RESET_VALIDITY' });
                // setFormValidState(INITIAL_STATE);
            }, 2000)
        }
        return () => {
            clearTimeout(timerId);
        }

    }, [isValid])

    useEffect(() => {
        if (isFormReadyToSubmit) {
            console.log('очистка формы')
            onSubmit(values);
            dispatchForm({ type: 'CLEAR' });
        }

    }, [isFormReadyToSubmit, values, onSubmit])

    const addJournalItem = (e) => {
        e.preventDefault();
        dispatchForm({ type: 'SUBMIT' });
    }

    const onChange = (e) => {
        dispatchForm({ type: 'SET_VALUE', payload: { [e.target.name]: e.target.value } });
    }


    return (
        <UserContext.Consumer>
            {(context) => (
                <form className={styles['journal-form']} onSubmit={addJournalItem}>
                    {context.userId}
                    <div>
                        <Input type="text" name="title" isValid={isValid.title} ref={titleRef} onChange={onChange} value={values.title} appearence="title" />
                    </div>
                    <div className={styles['form-row']}>
                        <label htmlFor="date" className={styles['form-label']}>
                            <img src="/date.svg" alt="Иконка календаря" />
                            <span>Дата</span>
                        </label>
                        <Input type="date" id="date" name="date" isValid={isValid.date} ref={dateRef} onChange={onChange} value={values.date} />
                    </div>
                    <div className={styles['form-row']}>
                        <label htmlFor="tag" className={styles['form-label']}>
                            <img src="/dir.svg" alt="Иконка папки" />
                            <span>Метки</span>
                        </label>
                        <Input type="text" name="tag" isValid={isValid.text} onChange={onChange} value={values.tag} id="tag" />
                    </div>
                    <textarea name="text" ref={textRef} onChange={onChange} value={values.text} id="" cols="30" rows="10"></textarea>
                    <Button text="Сохранить" />
                </form>
            )}
        </UserContext.Consumer>
    )
}

export default JournalForm