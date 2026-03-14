import React, { useEffect, useState } from 'react';
import UpdateIcon from '@material-ui/icons/Update';
import DeleteIcon from '@material-ui/icons/Delete';
import { useHistory } from "react-router-dom";

const Product = () => {
    const history = useHistory();
    const [product, setProd] = useState(JSON.parse(localStorage.getItem("product")));
    useEffect(() => {
        if (!product) {
            const init = []
            localStorage.setItem("product", JSON.stringify(init))
        }
        else {
            setProd(JSON.parse(localStorage.getItem("product")))
        }
    }, [])
    const UpdateProd = (item) => {
        const flag = { ...item.isEdit = true }
        localStorage.setItem("editrecord", JSON.stringify(item))
        history.push('/form');
    }
    const DeleteProd = (id) => {
        const updated = product.filter(item => item.id != id)
        localStorage.setItem("product", JSON.stringify(updated))
        const newData = JSON.parse(localStorage.getItem("product"))
        setProd(newData)
    }
    return (
        product ?
            product.map((item, index) => {
                return (
                    <tr className='product' key={index}>
                        <td id='id'>{item.id}</td>
                        <td id='name'>{item.name}</td>
                        <td id='price'>{item.price}</td>
                        <td id='quantity'>{item.quantity}</td>
                        <td id='operation'>
                            <button id='update' onClick={() => UpdateProd(item)}><UpdateIcon /></button>
                            <button id='delete' onClick={() => DeleteProd(item.id)}><DeleteIcon /></button>
                        </td>
                    </tr>)
            }) : ''
    );
}

export default Product;