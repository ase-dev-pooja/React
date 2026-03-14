import React, { useEffect, useState } from 'react';
import { useHistory } from "react-router-dom";

const Form = () => {

    const [prod, setProd] = useState({
        name: '',
        price: '',
        quantity: '',
        isEdit: false
    });
    const InputEvent = (e) => {
        const { name, value } = e.target;
        setProd({ ...prod, [name]: value });
    }
    useEffect(() => {
        const editProduct = JSON.parse(localStorage.getItem('editrecord'))
        if (editProduct.isEdit === true) {
            setProd(editProduct)
        }
    }, [])
    const history = useHistory();
    const SaveProd = async (e) => {
        e.preventDefault();
        const data = JSON.parse(localStorage.getItem("product"))

        data.unshift({
            id: (data[0]?.id || 0) + 1,
            name: prod.name,
            price: prod.price,
            quantity: prod.quantity,
            isEdit: false
        })
        localStorage.setItem("product", JSON.stringify(data))
        setTimeout(() => {
            history.push('/');

        }, 500);
    }
    const UpdateProd = (e) => {
        const data = JSON.parse(localStorage.getItem("product"))
        const updated = data.map(item => item.id === prod.id ? prod : item)
        localStorage.setItem("product", JSON.stringify(updated))
        setTimeout(() => {
            history.push('/');
        }, 500);
    }
    return (
        <div className='form'>
            <h3>{prod.isEdit ? 'Edit Product' : 'Add Product'}</h3>
            <input type='text' autoComplete='off' name='name' value={prod.name} onChange={InputEvent} placeholder='name' id='for-name'></input>
            <input type='text' autoComplete='off' name='price' value={prod.price} onChange={InputEvent} placeholder='price' id='for-price'></input>
            <input type='text' autoComplete='off' name='quantity' value={prod.quantity} onChange={InputEvent} placeholder='quantity' id='for-quantity'></input>
            {prod.isEdit ?
                <button id='save' onClick={(e) => UpdateProd(e)}>Save</button>
                :
                <button id='save' onClick={(e) => SaveProd(e)}>Add</button>
            }
        </div>
    );
}

export default Form;