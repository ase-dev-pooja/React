import React, { useState } from 'react';
// import Button from '@material-ui/core/Button';
import AddIcon from '@material-ui/icons/Add';

const Content = (props) => {
    const [note, setNote] = useState({
        id: '',
        title: '',
        content: ''
    })
    // const [arr,setArr]=useState([]);

    const InputEvent = (e) => {
        const { name, value } = e.target;
        setNote({ ...note, [name]: value });
    }
    const addNote = () => {
        props.passNote(note);
        setNote({
            id: '',
            title: '',
            content: ''
        })
    }
    return <>
        <div className='form'>
            <input type="text" value={note.title} name='title' placeholder="Title" onChange={InputEvent} autoComplete='off' />
            <textarea rows='3' wrap='soft' value={note.content} name='content' column='' placeholder='Write note here...' onChange={InputEvent} autoComplete='off'></textarea>
            <div className='buttons'>
                <button type='submit' className='btn' onClick={addNote}>
                    <AddIcon style={{ fontSize: '40px' }} />
                </button>
            </div>
        </div>
    </>
}

export default Content