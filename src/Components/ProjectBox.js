// import React from 'react';
// import { FaGithub } from "react-icons/fa";
// import { CgFileDocument } from "react-icons/cg";

// const ProjectBox = ({ projectPhoto, projectName }) => {
//   const desc = {
//     AntiqueDesc: "Developed a full-stack Antique Product Selling Website with an integrated Admin Panel for efficient product and order management. The project is built using the MERN stack — MongoDB, Express, React, and Node.js — and deployed on Vercel for seamless hosting and scalability.Integrated Cloudinary for secure image storage and management, and used Git & GitHub for version control and collaboration.",
//     AntiqueGithub: "https://github.com/0211Naveen/E-com.git",
//     AntiqueWebsite: "https://e-com-olive-rho.vercel.app/",

//     MessageDesc: "Message App is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) application that allows users to send and store messages in real time. It demonstrates secure backend integration with MongoDB Atlas, smooth frontend-to-backend communication using REST APIs, and modern deployment workflows using Vercel.",
//     MessageGithub: "https://github.com/0211Naveen/message-app.git",
//     MessageWebsite: "https://message-app-client-wine.vercel.app/",
//   };

//   let show = '';
//   if (desc[projectName + 'Github'] === "") {
//     show = "none";
//   }

//   return (
//     <div className='projectBox'>
//       <img className='projectPhoto' src={projectPhoto} alt="Project display" />
//       <div>
//         <br />
//         <h3>{projectName}</h3>
//         <br />
//         {desc[projectName + 'Desc']}
//         <br />

//         <a
//           style={{ display: show }}
//           href={desc[projectName + 'Github']}
//           target='_blank'
//           rel='noreferrer noopener'
//         >
//           <button className='projectbtn'><FaGithub /> Github</button>
//         </a>

//         <a
//           href={desc[projectName + 'Website']}
//           target='_blank'
//           rel='noreferrer noopener'
//         >
//           <button className='projectbtn'><CgFileDocument /> Demo</button>
//         </a>
//       </div>
//     </div>
//   );
// };

// export default ProjectBox;

import React from "react";
import { FaGithub } from "react-icons/fa";
import { CgFileDocument } from "react-icons/cg";

const ProjectBox = ({
  projectPhoto,
  projectName,
  category,
  description,
  features,
  technologies,
}) => {
  const projectLinks = {
    "Multi-vendor Store": {
      github: "",
      website: "",
    },
    "Restaurant Table Booking": {
      github: "",
      website: "",
    },
    "Event Management": {
      github: "",
      website: "",
    },
    "Online Lottery Booking": {
      github: "",
      website: "",
    },

    Antique: {
      github: "https://github.com/0211Naveen/E-com.git",
      website: "https://e-com-olive-rho.vercel.app/",
    },
    Message: {
      github: "https://github.com/0211Naveen/message-app.git",
      website: "https://message-app-client-wine.vercel.app/",
    },
  };

  const links = projectLinks[projectName] || {};

  return (
    <div className="projectBox">
      {projectPhoto && (
        <img className="projectPhoto" src={projectPhoto} alt={projectName} />
      )}

      <div>
        <br />

        {category && <small>{category}</small>}

        <h3>{projectName}</h3>

        <br />

        {description && <p>{description}</p>}

        {features && (
          <ul>
            {features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        )}

        {/* {technologies && (
          <div className="projectTechnologies">
            {technologies.map((tech, index) => (
              <span key={index}>{tech}</span>
            ))}
          </div>
        )} */}

        <div className="projectTechnologies">
          <h4>Technologies Used</h4>

          <div className="technologyTags">
            {technologies?.map((tech, index) => (
              <span className="technologyTag" key={index}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        <br />

        {links.github && (
          <a href={links.github} target="_blank" rel="noreferrer noopener">
            <button className="projectbtn">
              <FaGithub /> Github
            </button>
          </a>
        )}

        {links.website && (
          <a href={links.website} target="_blank" rel="noreferrer noopener">
            <button className="projectbtn">
              <CgFileDocument /> Demo
            </button>
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectBox;
