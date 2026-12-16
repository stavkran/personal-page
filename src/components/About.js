import React from "react";
import "../styles/About.css";
import FadeInSection from "./FadeInSection";

class About extends React.Component {
    constructor() {
        super();
        this.state = {
            expanded: true,
            activeKey: "1"
        };
        this.handleSelect = this.handleSelect.bind(this);
    }
    handleSelect(eventKey) {
        this.setState({
            activeKey: eventKey
    });
    }
    render() {
        const one = (
        <p>
            I'm a software engineer with a focus on distributed systems and backend development. I studied Digital Systems at the <a href="https://www.ds.unipi.gr/" target="_blank" rel="noopener noreferrer">University of Piraeus</a>, where my thesis analysed road network data for hotspot discovery, and then spent two years building backend and enterprise software, from cybersecurity platforms at Cyber Noesis to high-volume telecom order flows at Cognity.
            <br/><br/>
            Now I'm pursuing an MSc in Computer Science at the <a href="https://www.uva.nl/en" target="_blank" rel="noopener noreferrer">University of Amsterdam</a> and <a href="https://vu.nl/en" target="_blank" rel="noopener noreferrer">VU</a>, focusing on distributed systems, parallel computing and operating systems. I'm a co-author of OpenDT, a self-calibrating digital twin for datacenter performance and sustainability, published at ICPE 2026.
        </p>
    );
    const desc_items = [one];

    const tech_stack = [
        "Java",
        "Spring Boot",
        "Python",
        "Django",
        "C / C++",
        "JavaScript",
        "React.js",
        "SQL",
        "MongoDB",
        "Docker",
        "Kubernetes",
        "Jenkins",
    ];

    const tech_items = tech_stack.map(stack => <li>{stack}</li>);

    return (
        <div id="about">
        <FadeInSection>
            <div className="section-header ">
            <span className="section-title">/ about-me</span>
            </div>
            <div className="about-content">
            <div className="about-description">
                {[one]}
                {"Some technologies I've been working with:"}
                <ul className="tech-stack">
                {tech_stack.map(function (tech_item, i) {
                    return (
                    <FadeInSection delay={`${i + 1}00ms`} key={tech_item}>
                        <li>{tech_item}</li>
                    </FadeInSection>
                    );
                })}
                </ul>
            </div>
            <div className="about-image">
                <img src={"/personal-page/assets/me.png"} alt="Stavriana Kraniti"/>
            </div>
            </div>
        </FadeInSection>
        </div>
    );
    }
}

export default About;
