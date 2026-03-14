import React from 'react';
import {BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Form from './Form';
import MainPage from './MainPage'; 

function App() {
  return (
    <Router>
      <Switch>
        <Route exact path='/' component={MainPage} />
        <Route path='/form' component={Form} />
      </Switch>
    </Router>
  );
}

export default App;
