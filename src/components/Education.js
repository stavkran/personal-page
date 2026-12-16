import React from "react";
import "../styles/Education.css";
import FadeInSection from "./FadeInSection";

class Education extends React.Component {
    render() {
        const educationList = [
            {
                degree: "MSc Computer Science",
                institution: "University of Amsterdam (joint with VU)",
                period: "SEPT 2025 – AUG 2027",
                link: "https://www.uva.nl/en",
                image: "/personal-page/assets/uva_logo.png",
                details: [
                    "Track: Computer Systems and Infrastructure",
                    "Coursework: Programming Large-Scale Parallel Systems, Distributed Systems, Multi-core Processor Systems, Advanced Operating Systems",
                ],
            },
            {
                degree: "BSc Digital Systems",
                institution: "University of Piraeus",
                period: "SEPT 2019 – FEB 2025",
                link: "https://www.ds.unipi.gr/",
                image: "/personal-page/assets/unipi_logo.png",
                details: [
                    "Major: Software and Data Systems",
                    "Thesis: Analysis of Road Network Data and Hotspot Discovery (Grade: 10/10)",
                ],
            }
        ];

        return (
            <div id="education">
                <FadeInSection>
                    <div className="section-header">
                        <span className="section-title">/ education</span>
                    </div>
                    <div className="education-grid">
                        {educationList.map((edu, index) => (
                            <div className="education-card" key={index}>
                                <div className="education-card-header">
                                    <img
                                        className="education-image"
                                        src={edu.image}
                                        alt={edu.institution}
                                    />
                                    <div>
                                        <h3>{edu.degree}</h3>
                                        <p className="education-institution">
                                            <a href={edu.link} target="_blank" rel="noopener noreferrer">
                                                {edu.institution}
                                            </a>
                                        </p>
                                        <p className="education-period">{edu.period}</p>
                                    </div>
                                </div>
                                <ul className="education-details">
                                    {edu.details.map((detail, i) => (
                                        <li key={i}>{detail}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </FadeInSection>
            </div>
        );
    }
}

export default Education;
