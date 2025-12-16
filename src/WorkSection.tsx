import './css/WorkSection.css';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import prImg1 from './assets/Project 1.png';
import prImg2 from './assets/Project 2.png';
import prImg3 from './assets/Project 3.png';

const WorkSection = () => {
  const [selectedWork, setSelectedWork] = useState<any>(null);

  const project = {
    title: "These are my projects",
    description: "",
    techStack: [],
    works: [
      {
        image: prImg1,
        title: "Kelionių Laikas",
        description: "Platform for creating, selling and administering trips.",
        tech: ["Pure HTML, CSS", "Node.js", "Express", "MongoDB"]
      },
      {
        image: prImg2,
        title: "Gospel Transformation",
        description: "Website for creating Blogs, sending Newsletters and receiving Support.",
        tech: ["Webflow", "MailChimp", "Zapper"]
      },
      {
        image: prImg3,
        title: "Heat Pump Manager",
        description: "Management system for registering and tracking heat pumps, featuring automated warranty reminders and defect reporting.",
        tech: ["NODE.JS", "EXPRESS", "MYSSQL"]
      }
    ]
  };
  const handleImageLoad = () => {
    // This triggers a "Resize" event, forcing Locomotive to recalculate page height
    window.dispatchEvent(new Event('resize')); 
  };

  return (
    <section className="work-section" id="work-section" data-scroll-section >
      <div className="container" >
        
        {/* LEFT SECTION (The Sticky Part) */}
        <div className="left-section-placeholder">
          <div 
            className="left-section" 
            data-scroll
            data-scroll-sticky 
            data-scroll-target="#work-right-section"
          >
            <div>
              <h2 className="project-title">{project.title}</h2>
              <p className="project-desc">{project.description}</p>
              
              <div className="tech-stack">
                {project.techStack.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CENTER - Divider */}
        <div className="divider-section">
          <div className="divider-line"></div>
          <span className="divider-text">Scroll</span>
        </div>

        {/* RIGHT SECTION (The Scrolling Part) */}
        {/* This ID matches the data-scroll-target above */}
        <div id="work-right-section" className="right-section">
          <div className="content-wrapper">
            {project.works.map((work, index) => (
              <div key={index} className="image-card" data-scroll data-scroll-speed="2" onClick={() => setSelectedWork(work)} style={{ cursor: 'pointer' }}>
                <div className="browser-header">
                  <div className="dot dot-red"></div>
                  <div className="dot dot-yellow"></div>
                  <div className="dot dot-green"></div>
                </div>
                <img 
                  src={work.image} 
                  alt={`Project ${index}`} 
                  className="project-img"
                  onLoad={handleImageLoad}
                />
              </div>
            ))}

             <div className="image-card placeholder-card">
               <div className="more-shots-text">More to come..</div>
             </div>
          </div>
        </div>
      </div>
      {
        selectedWork && createPortal(
          <div className="modal-overlay" onClick={() => setSelectedWork(null)}>

            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setSelectedWork(null)} className="modal-close-btn">×</button>
              <img src={selectedWork.image} alt={selectedWork.title} className="modal-image" />
              <h2 className="modal-title">{selectedWork.title}</h2>
              <p className="modal-description">{selectedWork.description}</p>
              <div className="modal-tech-stack">
                {selectedWork.tech.map((t: string, i: number) => (
                  <span key={i} className="modal-tech-tag">{t}</span>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )
      }
    </section>
  );
};

export default WorkSection;