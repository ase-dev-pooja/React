import React from 'react'
import NoteAddIcon from '@material-ui/icons/NoteAdd';

const Header = () => {
    return <>
        <header>
            <NoteAddIcon className="logo" />
            <h1>Google Keep App</h1>
        </header>
    </>
}

export default Header