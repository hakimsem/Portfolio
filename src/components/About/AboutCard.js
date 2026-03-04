import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Mohamad Hakim bin Arsahak</span>{" "}
            from <span className="purple">Johor, Malaysia</span>.
            <br />
            I’m currently searching for a position as a{" "}
            <span className="purple">Software Engineer</span> at{" "}
            <span className="purple">Kuala Lumpur, Selangor </span>or <span className="purple">Johor Bahru</span>.
            <br />I hold a Bachelor's Degree in{" "}
            <span className="purple">Computer Science</span> from{" "}
            <span className="purple">Universiti Tun Hussein Onn Malaysia</span>.
            <br />
            <br />
            Outside of coding, I love engaging in activities that keep me
            active and inspired:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games 🎮
            </li>
            <li className="about-activity">
              <ImPointRight /> Playing Sports ⚽🥏
            </li>
            <li className="about-activity">
              <ImPointRight /> Reading Books 📚
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)", fontStyle: "italic" }}>
            "Growth begins outside your comfort zone"{" "}
          </p>
          <footer className="blockquote-footer">Hakim</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
