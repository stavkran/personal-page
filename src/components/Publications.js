import React from "react";
import "../styles/Publications.css";
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import FadeInSection from "./FadeInSection";

class Publications extends React.Component {
    render() {
        const publications = [
            {
                title: "OpenDT: Exploring Datacenter Performance and Sustainability with a Self-Calibrating Digital Twin",
                authors: ["Radu Nicolae", "Jules van der Toorn", "Stavriana Kraniti", "Houcen Liu", "Alexandru Iosup"],
                venue: "Companion of the 17th ACM/SPEC International Conference on Performance Engineering (ICPE 2026), Florence, Italy",
                date: "MAY 2026",
                links: [
                    { label: "DOI", href: "https://doi.org/10.1145/3777911.3800634" },
                    { label: "arXiv", href: "https://arxiv.org/abs/2604.11445" },
                ],
            },
        ];

        return (
            <div id="publications">
                <FadeInSection>
                    <div className="section-header">
                        <span className="section-title">/ publications</span>
                    </div>
                    {publications.map((pub, index) => (
                        <div className="publication-card" key={index}>
                            <div className="publication-icon">
                                <ArticleOutlinedIcon style={{ fontSize: 35 }}></ArticleOutlinedIcon>
                            </div>
                            <div className="publication-body">
                                <div className="publication-date">{pub.date}</div>
                                <div className="publication-title">{pub.title}</div>
                                <div className="publication-authors">
                                    {pub.authors.map((author, i) => (
                                        <span key={author}>
                                            {author === "Stavriana Kraniti" ? <b>{author}</b> : author}
                                            {i < pub.authors.length - 1 && ", "}
                                        </span>
                                    ))}
                                </div>
                                <div className="publication-venue">{pub.venue}</div>
                                <div className="publication-links">
                                    {pub.links.map(link => (
                                        <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                                            {link.label}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </FadeInSection>
            </div>
        );
    }
}

export default Publications;
