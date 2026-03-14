import React from 'react';
import ReactDom from "react-dom";
import App from './App'
import Time from './Time'
import Clock from './Clock'
import './index.css';

ReactDom.render(<Clock />, document.getElementById('root'));
// ReactDom.render(<h1>Hello, How are you??</h1>,document.getElementById('root'));

// ReactDom.render(
// <ul>
//   <li>Apple</li>
//   <li>Banana</li>
//   <li>Orange</li>
// </ul>,
// document.getElementById("root"));

// const element = <h1>I like to do coding!!!</h1>;
// ReactDom.render(element,document.getElementById('root'));

// const myTab=(
// <table>
//   <tr>
//     <th>Fname</th>
//     <th>Lname</th>
//     <th>Age</th>
//   </tr>
//   <tr>
//     <td>Pooja</td>
//     <td>Baldha</td>
//     <td>21</td>
//   </tr>
//   <tr>
//     <td>Princy</td>
//     <td>Patel</td>
//     <td>40</td>
//   </tr>
// </table>
// );
// ReactDom.render(myTab,document.getElementById("root"));

// const place=<h1>Manali is {2*5} times batter than Saputara.</h1>;
// ReactDom.render(place,document.getElementById('root'));

// function Myapp() {
//   return (
//     <ul>
//       <li>Apple</li>
//       <li>Banana</li>
//       <li>Orange</li>
//     </ul>
//   );
// }
// ReactDom.render(<Myapp/>,document.getElementById("root"));

// function Myapp() {
//   return (
//     <div>
//       <h1>List of fruits:</h1>
//       <p>Paragraph about fruits...</p>
//       <ul>
//         <li>Apple</li>
//         <li>Banana</li>
//         <li>Orange</li>
//       </ul>
//     </div>
//   );
// }
// ReactDom.render(<Myapp />, document.getElementById("root"));

// import Myapp from "./components/Myapp";
// ReactDom.render(<Myapp />, document.getElementById("root"));
