import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.png";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
  <h1 style={{ fontSize: "2.6em" }}>
    LET ME <span className="purple"> INTRODUCE </span> MYSELF
  </h1>

  <p className="home-about-body">
    I am a <b className="purple">first-year undergraduate student</b> in
    <b className="purple"> Mathematics and Computer Science</b> at
    <b className="purple"> Avignon University</b>. I have a strong interest in
    <b className="purple"> algorithms and problem-solving</b>, as I enjoy
    analyzing problems and designing efficient and logical solutions.
    <br />
    <br />
    Alongside my academic studies, I am learning
    <b className="purple"> web and mobile development</b>. I have experience
    working with technologies such as
    <i>
      <b className="purple">
        {" "}
        PHP, Python, JavaScript, SQL, and React.js{" "}
      </b>
    </i>
    , and I enjoy building modern and functional web applications.
    <br />
    <br />
    I am a motivated and curious student, always eager to learn new concepts
    in computer science and improve my technical skills.
    <br />
    <br />
    My main interests include developing
    <i>
      <b className="purple">
        {" "}
        Web Applications and Mobile-Friendly Interfaces{" "}
      </b>
    </i>
    , as well as strengthening my foundations in algorithms and software
    development.
    <br />
    <br />
    Whenever possible, I enjoy working with
    <b className="purple"> JavaScript </b> and modern frameworks like{" "}
    <i>
      <b className="purple">React.js</b>.
    </i>
  </p>
</Col>

          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
