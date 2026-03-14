import React from 'react';
import ReactDOM from 'react-dom';
import { app, sub, mul, div, add } from './App';

ReactDOM.render(
  <>
    <ul>
      <li><h3>{`Addition of 20 & 30 is ${add(20, 30)}`}</h3></li>
      <li><h3>{`Substraction of 50 & 30 is ${sub(50, 30)}`}</h3></li>
      <li><h3>{`Multiplication of 2 & 30 is ${mul(2, 30)}`}</h3></li>
      <li><h3>{`Division of 60 & 30 is ${div(60, 30)}`}</h3></li>
    </ul>
  </>,
  document.getElementById('root')
);