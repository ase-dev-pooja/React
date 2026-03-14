import React from 'react';
import { Route, Switch } from 'react-router-dom';
import About from './About';
import Contact from './Contact';
import Error from './Error'
import Home from './Home';
import Menu from './Menu';
import Search from './Search';

function App() {
  return (
    <>
      <Menu />
      <Switch>
        <Route exact path='/' component={Home} />
        <Route exact path='/home' component={Home} />
        <Route path='/contact' component={Contact} />
        <Route exact path='/search' component={Search} />
        <Route exact path='/about' component={About} />
        <Route component={Error} />
      </Switch>
    </>
  );
}

export default App;
