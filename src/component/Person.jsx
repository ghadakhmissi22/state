import React, { Component } from 'react'
import profile from "../assets/profile.png";

export default class Person extends Component {
    //initialiser l'état avec les informations de la personne et le timer
    constructor(props) {
        super(props);
        this.state = {  
        //les informations de la personne
            fullname: "ghada ghada",
            bio: "informatics engineer",
            imgSrc: profile,
            profession: "developer",
            age: 30,
            timer: 0
        };
    }
//mettre a jour le timer chaque seconde
    componentDidMount() {
        this.timer = setInterval(() => {
            this.setState(prev => ({ timer: prev.timer + 1 }));
        }, 1000);
    }
//nettoyer l'intervalle lorsque le composant est démonté
    componentWillUnmount() {
        clearInterval(this.timer);
    }
//afficher les informations de la personne
    render() {
        return (
            <div className="person-card">
                <img src={this.state.imgSrc} alt="profile" />
                <div className="person-info">
                    <h2>{this.state.fullname}</h2>
                    <h3>{this.state.bio}</h3>
                    <div className="meta">
                      <span>{this.state.profession}</span>
                      <span>Age: {this.state.age}</span>
                      <span className="timer-badge">Timer: {this.state.timer}s</span>
                    </div>
                </div>
            </div>
        )
    }
}
