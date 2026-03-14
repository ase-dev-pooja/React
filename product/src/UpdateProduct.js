import React, { useState } from 'react';
import { useHistory } from "react-router-dom";

const UpdateProduct = () => {
    const history = useHistory();
    const [editProduct, setProd] = useState(JSON.parse(localStorage.getItem('editrecord')))
    const InputEvent = (e) => {
        const { name, value } = e.target;
        setProd({ ...editProduct, [name]: value });
    }
    const UpdateProd = (e) => {
        const data = JSON.parse(localStorage.getItem("product"))
        const updated = data.map(item => item.id === editProduct.id ? editProduct : item)
        localStorage.setItem("product", JSON.stringify(updated))
        setTimeout(() => {
            history.push('/');
        }, 500);
    }
    return (
        <div className='form'>
            <h3>Update Product</h3>
            <input type='text' autoComplete='off' value={editProduct.name} onChange={InputEvent} placeholder='name' name='name' id='for-name'></input>
            <input type='text' autoComplete='off' value={editProduct.price} onChange={InputEvent} placeholder='price' id='for-price' name='price'></input>
            <input type='text' autoComplete='off' value={editProduct.quantity} onChange={InputEvent} placeholder='quantity' id='for-quantity' name='quantity'></input>
            <button id='save' onClick={(e) => { UpdateProd(e) }}>Update</button>
        </div>
    );
}

export default UpdateProduct;