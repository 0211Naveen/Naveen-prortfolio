// import React from 'react';
// import ProjectBox from './ProjectBox';
// // import NewsletterImage from '../images/NewsletterImage.png';
// // import RogfreeImage from '../images/RogfreeImage.png';
// // import TindogImage from '../images/TindogImage.png';
// import Antique from '../images/ecom.png';
// import MessageappImage from '../images/MessageappImage.png';


// const Projects = () => {
//   return (
//     <div>
//       <h1 className='projectHeading'>My <b>Projects</b></h1>
//       <div className='project'>
//         {/* <ProjectBox projectPhoto={WigglesImage} projectName="Wiggles" />
//         <ProjectBox projectPhoto={NewsletterImage} projectName="Newsletter" />
//         <ProjectBox projectPhoto={RogfreeImage} projectName="RogFree" /> */}
//         <ProjectBox projectPhoto={Antique} projectName="Antique" /> 
//         <ProjectBox projectPhoto={MessageappImage} projectName="Message" />
//       </div>

//     </div>
//   )
// }

// export default Projects



import React from 'react';
import ProjectBox from './ProjectBox';

import Antique from '../images/ecom.png';
import MessageappImage from '../images/MessageappImage.png';

const Projects = () => {

  const projects = [
    {
      id: 1,
      projectPhoto: Antique,
      projectName: "Multi-vendor Store",
      category: "E-commerce",
      description:
        "A full-stack multi-vendor e-commerce application with separate Admin, Vendor, and User panels.",
      features: [
        "Product management across vendor catalogs",
        "Order processing from checkout through status updates",
        "User authentication and role-based access control"
      ],
      technologies: ["React.js", "Node.js", "Express", "MongoDB", "JWT", "PayU"]
    },
    {
      id: 2,
      projectPhoto: MessageappImage,
      projectName: "Restaurant Table Booking",
      category: "Hospitality",
      description:
        "A role-based restaurant management system with Admin, Chef, Waiter, and Cashier modules.",
      features: [
        "Table booking and floor management",
        "Order management and food preparation tracking",
        "Billing and payment management"
      ],
      technologies: ["MERN", "RBAC", "MongoDB"]
    },
    {
      id: 3,
      projectPhoto: null,
      projectName: "Event Management",
      category: "Events",
      description:
        "An event management platform where users book events and vendors manage listings and booking requests.",
      features: [
        "Vendor listings and incoming booking requests",
        "Admin management of users",
        "Event categories and booking management"
      ],
      technologies: ["React.js", "Node.js", "Express", "MongoDB"]
    },
    {
      id: 4,
      projectPhoto: null,
      projectName: "Online Lottery Booking",
      category: "Bookings",
      description:
        "A lottery booking system with ticket booking, automated winner selection, and result viewing.",
      features: [
        "Ticket booking for users",
        "Admin management of users and bookings",
        "Draw management and result viewing"
      ],
      technologies: ["React.js", "Node.js", "MongoDB", ]
    }
  ];

  return (
    <div>
      <h1 className="projectHeading">
       <b> My Projects</b>
      </h1>

      <div className="project">
        {projects.map((project) => (
          <ProjectBox
            key={project.id}
            // projectPhoto={project.projectPhoto}
            projectName={project.projectName}
            category={project.category}
            description={project.description}
            features={project.features}
            technologies={project.technologies}
            
          />
          
        ))}
      </div>

      
    </div>
  );
};

export default Projects;
