import React from 'react';
import Achievements from '../components/Achievements';
import Contact from './Contact';
import './Resource.css'; // ✅ Make sure to import the CSS

const Resource = () => {
  const members = [
    { name: "Abhishek Maurya", post: "Chair Person", link: "https://www.linkedin.com/in/abhishek-maurya2204/", role: "AI, ML & IoT Solutions" },
    { name: "Gaurav Shukla", post: "Vice-Chair", link: "https://www.linkedin.com/in/gaurav-shukla-aa61b62b8/", role: "Entrepreneurship & Startup Innovation" },
    { name: "Avleen Singh", post: "Membership Chair", link: "https://www.linkedin.com/in/avleen-singh-3608a6346/", role: "Cybersecurity & Networking" },
    { name: "Chetan Pandey", post: "Secretary", link: "https://www.linkedin.com/in/negimox/", role: "Web Development & Engineering" },
    { name: "Dhruv Dogra", post: "Treasurer", link: "https://www.linkedin.com/in/dhruv-dogra-dex/", role: "Entrepreneurship & Business Development" },
    { name: "Dhruv Sharma", post: "Designer Head", link: "https://www.linkedin.com/in/dhruv-s-119004230/", role: "Visual Design & UI/UX Innovation" },
    { name: "Shudhanshu Kumar", post: "Co-Designer", link: "https://www.linkedin.com/in/sudhanshu-kumar-772561289/", role: "Lens-Crafted Creative Designer" },
    { name: "Akash Kumar", post: "Webmaster", link: "https://www.linkedin.com/in/akash-kumar-44b020292/", role: "Data Visualization & Storytelling" },
    { name: "Riwaz Karki", post: "Social Media Manager", link: "https://www.linkedin.com/in/akash-kumar-44b020292/", role: "AI Research & Development" },
    { name: "Devanshu Purohit", post: "Tech Lead", link: "https://www.linkedin.com/in/devanshu-purohit-867075338/", role: "AI & Machine Learning Research" },
    { name: "Vaihav Chauhan", post: "Co-Tech Lead", link: "https://www.linkedin.com/in/vaibhav-chauhan-21ab241bb", role: "Full Stack Developer" },
    { name: "Prithvi Raj", post: "PR & Outreach", link: "https://www.linkedin.com/in/v-pritivi-raj-goud-b41b2b243/", role: "Script & Content Writing" },
    { name: "Aman Singh", post: "PR & Outreach", link: "https://www.linkedin.com/in/aman-singh-a9b589357/", role: "Mobile App Development" },
    { name: "Devashish Anand", post: "Event Head", link: "https://www.linkedin.com/in/devashish-anand", role: "Data Analytics & Insights" },
    { name: "Kartik Bisht", post: "Co-Event Head", link: "https://www.linkedin.com/in/kartik-bisht-232523336/", role: "Blockchain & Web3 Solutions" },
  ];

  return (
    <div className="resource-wrapper">
      <div className="main-heading">
        <h2>THE CORE THAT MAKES IT HAPPEN</h2>
      </div>

      <div className="two-column-box">
        <div className="left-text-box">
          <p>
            Meet the ACM Team – a diverse group of innovators and leaders,<br />
            each contributing with their unique role and specialization.
          </p>
        </div>

        <div className="right-card-box">
          {members.map((member, index) => (
            <Achievements
              key={index}
              name={member.name}
              post={member.post}
              link={member.link}
              role={member.role}
            />
          ))}
        </div>
      </div>

      <div id="contact" style={{ minHeight: '100vh', paddingTop: '100px' }}>
  <Contact />
</div>

    </div>
  );
};

export default Resource;
