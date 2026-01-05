import React from "react";
import { Col, Row } from "react-bootstrap";
import { SiHtml5 } from "react-icons/si";
import { SiCss3  } from "react-icons/si";
import { SiBootstrap } from "react-icons/si";
import { SiGithub } from "react-icons/si";
import Javascript from "../../Assets/TechIcons/Javascript.svg";
import ReactIcon from "../../Assets/TechIcons/React.svg";
import php from "../../Assets/TechIcons/php.svg";
import Python from "../../Assets/TechIcons/Python.svg";
import Git from "../../Assets/TechIcons/Git.svg";
import Sass from "../../Assets/TechIcons/Sass.svg";
import Docker from "../../Assets/TechIcons/Docker.svg";
import SQL from "../../Assets/TechIcons/SQL.svg";
import Tailwind from "../../Assets/TechIcons/Tailwind.svg";

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      
      <Col xs={4} md={2} className="tech-icons">
        <img src={Javascript} alt="javascript" />
        <div className="tech-icons-text">Javascript</div>
      </Col>
      
      <Col xs={4} md={2} className="tech-icons">
        <img src={ReactIcon} alt="react" />
        <div className="tech-icons-text">React.Js</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Sass} alt="Sass" className="size-7" />
        <div className="tech-icons-text">Sass</div>
      </Col>
      
      <Col xs={4} md={2} className="tech-icons">
        <SiHtml5 fontSize="24px" color="#E34F26" />
        <div className="tech-icons-text">Html</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Git} alt="git" />
        <div className="tech-icons-text">Git</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiCss3 fontSize="24px" color="#E34F26" />
        <div className="tech-icons-text">Css</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiBootstrap fontSize="24px" color="#563d7c" />
        <div className="tech-icons-text">Bootstrap</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <img src={Docker} alt="docker" />
        <div className="tech-icons-text">Docker</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons">
        <SiGithub fontSize="24px" color="#211F1" />
        <div className="tech-icons-text">Github</div>
      </Col>

      
      <Col xs={4} md={2} className="tech-icons">
        <img src={Python} alt="Python" />
        <div className="tech-icons-text">Python</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <img src={Tailwind} alt="tailwind" />
        <div className="tech-icons-text">Tailwind CSS</div>
      </Col>


      <Col xs={4} md={2} className="tech-icons">
        <img src={php} alt="php" className="tech-icon-images" />
        {/* <div className="tech-icons-text size-"><FaPhp /></div> */}
        <div className="tech-icons-text">PHP</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons">
        <img src={SQL} alt="sql" className="tech-icon-images" />
        <div className="tech-icons-text">SQL</div>
      </Col>
    </Row>
  );
}

export default Techstack;
