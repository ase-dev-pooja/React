import React, { useState } from 'react'
import { useHistory, Switch, Route } from "react-router-dom";
import Product from './Product';

const MainPage = () => {

    const history = useHistory();
    const AddProd = () => {
        localStorage.setItem("editrecord", JSON.stringify({}))
        history.push('/form');
    }
    return (
        <>
            <div className='main'>
                <div className='add_pro'>
                    <button onClick={AddProd}>Add Product</button>
                </div>
                <div className='pro_list'>
                    <table>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Operation</th>
                        </tr>
                        <Product />
                    </table>
                </div>
            </div>
        </>
    );
}

export default MainPage;