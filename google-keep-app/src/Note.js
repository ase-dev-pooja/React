import React from 'react';
import DeleteIcon from '@material-ui/icons/Delete';

const Note = (props) => {
    const deleteNode = () => {
        props.deleteItem(props.id);
    }
    return <>
        <div className="note">
            <h3 style={{ margin: 0 }}>{props.title}</h3>
            <p>{props.content}</p>
            <span>
                <button className='btnDelete' onClick={deleteNode}>
                    <DeleteIcon className='deleteIcon' />
                </button>
            </span>
        </div>
    </>
}

export default Note