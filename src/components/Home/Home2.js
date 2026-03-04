import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/profile.png";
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
              I am a <b className="purple">Software Engineering</b> graduate from Universiti Tun Hussein Onn Malaysia with a <b>CGPA of 3.79</b>.
              <br />
              <br />
              I specialize in transforming complex ideas into reliable, scalable products, with a core focus on 
              <i>
                <b className="purple"> Mobile and Web Application Development. </b>
              </i>
              <br />
              <br />
              My technical expertise centers on 
              <i>
                <b className="purple"> Flutter, React Native, and .NET MAUI </b>
              </i>
              for mobile solutions, complemented by a strong backend foundation in 
              <i>
                <b className="purple"> Node.js, Express, Java, and ASP.NET Core MVC. </b>
              </i>
              <br />
              <br />
              Having successfully delivered technical solutions and optimized reports for clients like 
              <b className="purple"> Alliance Bank </b>and <b className="purple"> Affin Bank</b>, I am proficient in using 
              <i>
                <b className="purple"> SQL, Firebase, and Git </b>
              </i>
              to bridge robust backend logic with intuitive user experiences.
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