import React from "react";

import "../styles/Intro.css";
import Typist from "react-typist";
import "react-typist/dist/Typist.css";
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import FadeInSection from "./FadeInSection";

class Intro extends React.Component {
    constructor() {
        super();
        this.state = {
            expanded: true,
            activeKey: "1",
            visible: true
        };
        this.handleSelect = this.handleSelect.bind(this);
    }
    handleSelect(eventKey) {
        this.setState({
        activeKey: eventKey
    });
    }
    render() {
        return (
            <div id="intro">
                <Typist avgTypingDelay={50}>
                    <span className="intro-title">
                    {"hi, it's "}
                    <span className="intro-name">{"Stavriana"}</span>
                    {"."}
                    </span>
                </Typist>
                <FadeInSection>
                    <div className="intro-subtitle">Good seeing you here.</div>
                    <div className="intro-desc">
                        I'm a Software Engineer and MSc Computer Science student @<a href="https://www.uva.nl/en" target="_blank" rel="noopener noreferrer">University of Amsterdam</a> (joint degree with VU), on the Computer Systems and Infrastructure track. I focus on distributed systems and backend development, and I'm currently a Research Assistant on the Phoenix project at <a href="https://vu.nl/en" target="_blank" rel="noopener noreferrer">Vrije Universiteit Amsterdam</a>.
                    </div>
                    <a
                        href="mailto:stavkraniti01@gmail.com"
                        className="intro-contact"
                    >
                        <SendRoundedIcon></SendRoundedIcon>
                        {"  " + "Contact me"}
                    </a>
                </FadeInSection>
            </div>
        );
    }
}

export default Intro;
