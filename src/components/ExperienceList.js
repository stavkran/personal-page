import React from "react";
import PropTypes from "prop-types";
import { makeStyles } from "@material-ui/core/styles";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Typography from "@material-ui/core/Typography";
import Box from "@material-ui/core/Box";

const isHorizontal = window.innerWidth < 600;

function TabPanel(props) {
    const { children, value, index, ...other } = props;

    if (isHorizontal) {
        return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`full-width-tabpanel-${index}`}
            aria-labelledby={`full-width-tab-${index}`}
            {...other}
        >
            {value === index && (
            <Box p={3}>
                <Typography>{children}</Typography>
            </Box>
            )}
        </div>
        );
    } else {
        return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`vertical-tabpanel`}
            {...other}
        >
            {value === index && (
            <Box p={3}>
                <Typography>{children}</Typography>
            </Box>
            )}
        </div>
        );
    }
    }

    TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.any.isRequired,
    value: PropTypes.any.isRequired
    };

    function a11yProps(index) {
    if (isHorizontal) {
        return {
        id: `full-width-tab-${index}`,
        "aria-controls": `full-width-tabpanel-${index}`
        };
    } else {
        return {
        id: `vertical-tab-${index}`
        };
    }
    }

    const useStyles = makeStyles(theme => ({
    root: {
        flexGrow: 1,
        display: "flex",
        minHeight: 340,
        [theme.breakpoints.down("xs")]: {
            flexDirection: "column"
        }
    },
    tabs: {
        borderRight: "1px solid var(--lightest-navy)",
        flexShrink: 0,
        [theme.breakpoints.down("xs")]: {
            borderRight: "none",
            borderBottom: "1px solid var(--lightest-navy)"
        }
    }
    }));

    const ExperienceList = () => {
    const classes = useStyles();
    const [value, setValue] = React.useState(0);

    const experienceItems = {
        "VU S2 Group": {
            jobTitle: "Research Assistant @",
            duration: "NOV 2026 - PRESENT",
            desc: [
                "Work on Phoenix, a research project of the S2 Group at VU Amsterdam.",
                "Integrate the SAF Toolkit with SIIA and run experiments to evaluate the combined approach."
            ]
        },
        "VU Amsterdam": {
            jobTitle: "Teaching Assistant @",
            duration: "SEP 2026 - OCT 2026",
            desc: [
                "Ran the weekly tutorial sessions for the MSc course Digitalisation and Sustainability, guiding student teams through the sustainability trade-offs of digitalising a sector of their choice.",
                "Met with the professor every week to discuss team progress and stay aligned on feedback and grading.",
                "Graded individual and group assignments, writing feedback that helped students sharpen their analysis and scientific writing."
            ]
        },
        "Cognity": {
            jobTitle: "Software Engineer @",
            duration: "MAR 2024 - AUG 2025",
            desc: [
                "Managed and optimized legacy order management flows for a major telecom company, ensuring process integrity, scalability and alignment with evolving business requirements.",
                "Collaborated with the CRM team to design and enhance core microservice operations, contributing to process automation and workflow simplification.",
                "Investigated and resolved production incidents across high-volume telecom workflows, performing root-cause analysis across services and working with QA and operations to prevent recurrence."
            ]
        },
        "Cyber Noesis": {
            jobTitle: "Software Engineer @",
            duration: "APR 2023 - OCT 2023",
            desc: [
                "Designed and developed cybersecurity applications, including a Django platform for phishing simulations and risk assessments, with CI/CD pipelines and containerized Docker deployments.",
                "Improved system reliability by managing network and server configurations, troubleshooting defects and raising code quality.",
                "Authored technical documentation (user manuals, API references) and mentored new hires to support smooth onboarding."
            ]
        }
    };

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <div className={classes.root}>
        <Tabs
            orientation={!isHorizontal ? "vertical" : "null"}
            variant={isHorizontal ? "fullWidth" : "scrollable"}
            value={value}
            onChange={handleChange}
            className={classes.tabs}
            TabIndicatorProps={{ style: { backgroundColor: "var(--pink-bright)" } }}
        >
            {Object.keys(experienceItems).map((key, i) => (
            <Tab key={key} label={isHorizontal ? `0${i}.` : key} {...a11yProps(i)} />
            ))}
        </Tabs>
        {Object.keys(experienceItems).map((key, i) => (
            <TabPanel key={key} value={value} index={i}>
            <span className="joblist-job-title">
                {experienceItems[key]["jobTitle"] + " "}
            </span>
            <span className="joblist-job-company">{key}</span>
            <div className="joblist-duration">
                {experienceItems[key]["duration"]}
            </div>
            <ul className="job-description">
                {experienceItems[key]["desc"].map(function (descItem, i) {
                return <li key={i}>{descItem}</li>;
                })}
            </ul>
            </TabPanel>
        ))}
        </div>
    );
};

export default ExperienceList;
