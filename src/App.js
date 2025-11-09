import './App.css';
import React, { Component } from 'react'
import Person from './component/Person.jsx';

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {  
      show: false,
    };
  }

  handleClick = () => {
    this.setState(prev => ({ show: !prev.show }));
  }

  render() {
    return (
      <div className="App">
        <h1>React state checkpoint</h1>
        <button id="btn" onClick={this.handleClick}>save</button>
        {this.state.show && <Person />}
      </div>
    )
  }
}

