import React from "react";
import aboutacmchapter from "../assets/aboutacmchapter.jpg";
import abouttulaslogo from "../assets/abouttulaslogo.png";
import "./About.css";
import Contact from "./Contact";
import Opportunity from '../components/Opportunity';
import Benefit from "../components/Benifits";
import Events from "./Events";


const About = () => {
  const opportunityData = [
    {
      title: "Hackathons & Project Incubation",
      subtitle: "Step into a space where ideas meet execution.",
      description: `At our ACM hackathons, you’ll brainstorm bold solutions, team up with diverse thinkers, and build working prototypes — all in a race against the clock. These aren’t just competitions — they’re experiences designed to challenge your skills, push your creativity, and turn abstract concepts into real, usable tech.`,
    },
    {
      title: "Skill-Building Workshops",
      subtitle:
        "Our workshops go beyond teaching — they ignite transformation.",
      description: `Learn to think like a developer, collaborate seamlessly in dynamic teams, and apply your skills to solve real-world challenges.`,
    },
    {
      title: "Internship & Referral Opportunities",
      description: `Tap into a powerful tech network that opens doors to exclusive internship leads, research assistantships, and even referral pathways — connecting you directly with professionals, recruiters, and innovators across the ACM ecosystem.`,
    },
    {
      title: "Connect with Professionals & Researchers",
      description: `Get direct access to top-tier researchers, developers, and industry mentors who are shaping the future of tech. Participate in exclusive live sessions, expert Q&As, and 1:1 mentorship opportunities designed to give you real-world insights.`,
    },
  ];

  const benefitData = [
    {
      title: "Global Recognition",
      description:
        "Be part of the world’s largest computing society and add value to your resume.",
    },
    {
      title: "Learning Resources",
      description:
        "Access ACM digital library, research papers, webinars and tech talks.",
    },
    {
      title: "Career Growth",
      description:
        "Hackathons & coding competitions, team challenges, and recruiter visibility.",
    },
    {
      title: "Networking Opportunities",
      description:
        "Connect with industry experts, peers, and gain access to internships and conferences.",
    },
    {
      title: "Community & Fun",
      description:
        "Be part of an active tech family that learns, collaborates, and grows together.",
    },
  ];

  return (
    <div>
      <div id="about">
        <div className="left-box">
          <h1>WHAT IS ACM?</h1>
          <p>
            The Association for Computing Machinery (ACM) is the world's largest
            community of computing professionals and learners, founded in 1947.
            More than just an organization, ACM is a global engine for
            innovation, research, and ethical computing.
          </p>
        </div>

        <div className="right-box">
          <div className="image-row">
            <img src={aboutacmchapter} alt="ACM Chapter" />
            <img src={abouttulaslogo} alt="Tula's Logo" />
          </div>
        </div>
      </div>
      <div id="opportunities">
        <h1
          style={{
            color: "#00ffff",
            marginBottom: "40px",
            textDecoration: "underline",
          }}
        >
          Opportunities at ACM
        </h1>

        <div className="opportunity-grid">
          {opportunityData.map((opportunity, index) => (
            <Opportunity
              key={index}
              title={opportunity.title}
              subtitle={opportunity.subtitle}
              description={opportunity.description}
            />
          ))}
        </div>
      </div>

      <div id="benefits">
        <h1>Benefits of Becoming an ACM Member</h1>
        <div className="benefit-grid">
          {benefitData.map((benefit, index) => (
            <Benefit
              key={index}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>
      </div>
      <div id="events">
          <Events/>
      </div>
    </div>
  );
};

export default About;
