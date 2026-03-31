import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { 
  IoImagesOutline, IoCalendarOutline, 
  IoArrowBackOutline, IoArrowForwardOutline, IoChevronBackOutline,
  IoExpandOutline 
} from "react-icons/io5";
import './Gallery.css';

const FolderCover = ({ photos, title, count }) => {
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setImgIndex((prev) => (prev + 1) % photos.length);
    }, 7000); 
    return () => clearInterval(interval);
  }, [photos.length]);

  return (
    <div className="folder-cover" style={{ overflow: 'hidden' }}>
      <AnimatePresence mode="wait">
        <motion.img
          key={imgIndex}
          src={photos[imgIndex]}
          alt={title}
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.25 }}
          exit={{ opacity: 0 }}
          transition={{ 
            opacity: { duration: 0.5 }, 
            scale: { duration: 5, ease: "linear" }
           }} 
          style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover', 
                objectPosition: 'center 20%'
          }}
        />
      </AnimatePresence>
      <div className="folder-meta">
        <span className="photo-count"><IoImagesOutline /> {count} Photos</span>
      </div>
    </div>
  );
};

const GalleryPage = () => {
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const memoryFolders = [
    {
      id: 10,
      title: "International Women's Day Celebration - Sundays on Cycles",
      date: "Mar 2026",
      count: 8,
      photos: ["/Assets/Images/WomensDay1.jpeg", "/Assets/Images/WomensDay2.jpeg", "/Assets/Images/WomensDay3.jpeg", "/Assets/Images/WomensDay4.jpeg", "/Assets/Images/WomensDay5.jpeg", "/Assets/Images/WomensDay6.jpeg", "/Assets/Images/WomensDay7.jpeg"]
    },
    {
      id: 1,
      title: "Central Minister & LG Headed Fit India Sundays on Cycles",
      date: "Feb 2026",
      count: 4,
      photos: ["/Assets/Images/FitIndiaCycle2.jpeg", "/Assets/Images/FitIndiaCycle4.jpeg", "/Assets/Images/FitIndiaCycle1.jpeg", "/Assets/Images/FitIndiaCycle3.jpeg"]
    },
    {
      id: 2,
      title: "Directorate Activity Clippings",
      date: "Jan 2026",
      count: 15,
      photos: ["/Assets/Images/DirectorateActivity1.jpeg", "/Assets/Images/DirectorateActivity2.jpeg", "/Assets/Images/DirectorateActivity3.jpeg","/Assets/Images/DirectorateActivity4.jpeg", "/Assets/Images/DirectorateActivity5.jpeg",
           "/Assets/Images/DirectorateActivity7.jpeg", "/Assets/Images/DirectorateActivity8.jpeg", "/Assets/Images/DirectorateActivity9.jpeg", "/Assets/Images/DirectorateActivity11.jpeg",
           "/Assets/Images/DirectorateActivity13.jpeg", "/Assets/Images/DirectorateActivity14.jpeg", "/Assets/Images/DirectorateActivity15.jpeg"]
    },
    {
      id: 3,
      title: "Badminton Asia U17 & U15 Junior Championships 2025",
      date: "Oct 2025",
      count: 28,
      photos: ["/Assets/Images/Badminton1.jpeg", "/Assets/Images/Badminton2.jpeg", "/Assets/Images/Badminton3.jpeg","/Assets/Images/Badminton4.jpeg", "/Assets/Images/Badminton5.jpeg",
           "/Assets/Images/Badminton6.jpeg","/Assets/Images/Badminton7.jpeg", "/Assets/Images/Badminton8.jpeg", "/Assets/Images/Badminton9.jpeg","/Assets/Images/Badminton10.jpeg", 
           "/Assets/Images/Badminton11.jpeg", "/Assets/Images/Badminton12.jpeg","/Assets/Images/Badminton13.jpeg", "/Assets/Images/Badminton14.jpeg", "/Assets/Images/Badminton15.jpeg",
           "/Assets/Images/Badminton16.jpeg", "/Assets/Images/Badminton17.jpeg", "/Assets/Images/Badminton18.jpeg","/Assets/Images/Badminton19.jpeg", "/Assets/Images/Badminton20.jpeg", 
           "/Assets/Images/Badminton21.jpeg","/Assets/Images/Badminton22.jpeg", "/Assets/Images/Badminton23.jpeg", "/Assets/Images/Badminton24.jpeg","/Assets/Images/Badminton25.jpeg",
           "/Assets/Images/Badminton26.jpeg", "/Assets/Images/Badminton27.jpeg","/Assets/Images/Badminton28.jpeg"]
    },
    {
      id: 4,
      title: "ISF U15 World School Volleyball Championship 2025",
      date: "Dec 2025",
      count: 8,
      photos: ["/Assets/Images/Volleyball1.jpeg", "/Assets/Images/Volleyball2.jpeg", "/Assets/Images/Volleyball3.jpeg","/Assets/Images/Volleyball4.jpeg", "/Assets/Images/Volleyball5.jpeg"]
    },
    {
      id: 5,
      title: "National Sports Day Prize Distribution",
      date: "Sep 2025",
      count: 12,
      photos: ["/Assets/Images/NSDPic1.jpeg", "/Assets/Images/NSDPic2.jpeg", "/Assets/Images/NSDPic3.jpeg","/Assets/Images/NSDPic4.jpeg", "/Assets/Images/NSDPic5.jpeg",
           "/Assets/Images/NSDPic6.jpeg","/Assets/Images/NSDPic7.jpeg", "/Assets/Images/NSDPic8.jpeg", "/Assets/Images/NSDPic9.jpeg", "/Assets/Images/NSDPic10.jpeg",
           "/Assets/Images/NSDPic11.jpeg", "/Assets/Images/NSDPic12.jpeg"]
    },
    {
      id: 6,
      title: "Sasci Scheme",
      date: "Jan 2026",
      count: 3,
      photos: ["/Assets/Images/Sasci1.jpeg", "/Assets/Images/Sasci2.jpeg", "/Assets/Images/Sasci3.jpeg"]
    },
    {
      id: 7,
      title: "Fit India Sundays on Cycles - Karaikal",
      date: "Feb 2026",
      count: 11,
      photos: ["/Assets/Images/FitIndiaCycle10.jpeg", "/Assets/Images/FitIndiaCycle11.jpeg", "/Assets/Images/FitIndiaCycle12.jpeg",
        "/Assets/Images/FitIndiaCycle13.jpeg", "/Assets/Images/FitIndiaCycle14.jpeg", "/Assets/Images/FitIndiaCycle15.jpeg","/Assets/Images/FitIndiaCycle16.jpeg", "/Assets/Images/FitIndiaCycle17.jpeg", "/Assets/Images/FitIndiaCycle18.jpeg",
        "/Assets/Images/FitIndiaCycle19.jpeg", "/Assets/Images/FitIndiaCycle20.jpeg"]
    },
    {
      id: 8,
      title: "High Altitude Achievement",
      date: "Jan 2026",
      count: 6,
      photos: ["/Assets/Images/Mountain2.jpeg", "/Assets/Images/Mountain3.jpeg", "/Assets/Images/Mountain1.jpeg",
        "/Assets/Images/Mountain4.jpeg", "/Assets/Images/Mountain5.jpeg", "/Assets/Images/Mountain6.jpeg"],
      content: `
She is an professional mountaineer from Puducherry who has successfully summited Mount Elbrus (5,642 m), the highest peak in Europe continent, and Mount Kun (7,077 m), Kargil which is the second-highest peak ever climbed by a Tamilian—and I am the first Tamilian to summit it.

She has been trained in advanced rock and ice craft and recognized for my strong technical mountaineering skills. On Republic Day 2026, I was honoured with the Government of Puducherry Excellence Award in Adventure Sports.

Also she represented Puducherry as a Fit India Ambassador at the national cycling rally.`
    },
    {
      id: 9,
      title: "Fit India Sundays on Cycles - Puducherry",
      date: "Feb 2026",
      count: 5,
      photos: ["/Assets/Images/FitIndiaCycle5.jpeg",
           "/Assets/Images/FitIndiaCycle6.jpeg", "/Assets/Images/FitIndiaCycle7.jpeg", "/Assets/Images/FitIndiaCycle8.jpeg","/Assets/Images/cycle1.png","/Assets/Images/cycle2.png",
           "/Assets/Images/cycle3.png"]
    },
    {
      id: 11,
      title: "Inaugration of Thavalakuppam Mini Hall",
      date: "Feb 2026",
      count: 5,
      photos: ["/Assets/Images/inaug.png",
           "/Assets/Images/inaug1.png"]
    },

     {
      id: 12,
      title: "Website Launch by Hon'ble Minister for Sports & Youth Affairs Shri. A. Namassivayam",
      date: "Mar 2026",
      count: 5,
      photos: ["/Assets/Images/weblaunch-1.jpeg",
           "/Assets/Images/weblaunch-2.jpeg", "/Assets/Images/weblaunch-3.jpeg", "/Assets/Images/weblaunch-4.jpeg", "/Assets/Images/weblaunch-5.jpeg", 
           "/Assets/Images/weblaunch-6.jpeg", "/Assets/Images/weblaunch-7.jpeg","/Assets/Images/weblaunch-8.jpeg"]
           
    }
    
  ];

  const handleNextPhoto = useCallback((e) => {
    e?.stopPropagation();
    if (!selectedFolder) return; 
    setActivePhotoIndex((prev) => (prev + 1) % selectedFolder.photos.length);
  }, [selectedFolder]);

  const handlePrevPhoto = useCallback((e) => {
    e?.stopPropagation();
    if (!selectedFolder) return;
    setActivePhotoIndex((prev) => (prev - 1 + selectedFolder.photos.length) % selectedFolder.photos.length);
  }, [selectedFolder]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activePhotoIndex === null) return;
      if (e.key === 'ArrowRight') handleNextPhoto();
      if (e.key === 'ArrowLeft') handlePrevPhoto();
      if (e.key === 'Escape') setActivePhotoIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, handleNextPhoto, handlePrevPhoto]);

  return (
    <div className="gallery-page-wrapper">
      <section className="gallery-hero">
        <Container>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="gallery-badge mb-3">VISUAL ARCHIVE</Badge>
            <h1 className="gallery-main-title"><span>SPORTS MEMORIES</span></h1>
            <p className="gallery-subtitle">A professional archive of Puducherry's athletic spirit.</p>
          </motion.div>
        </Container>
      </section>

      <Container className="py-5">
        <Row className="g-4">
          {memoryFolders.map((folder) => (
            <Col lg={4} md={6} key={folder.id}>
              <motion.div 
                className="memory-folder-card"
                whileHover={{ y: -10 }}
                onClick={() => setSelectedFolder(folder)}
              >
                <div className="folder-stack">
                  <div className="stack-layer layer-3"></div>
                  <div className="stack-layer layer-2"></div>
                  <FolderCover photos={folder.photos} title={folder.title} count={folder.count} />
                </div>
                
                <div className="folder-info text-center mt-3">
                  <div className="title-badge-container mb-2">
                    <h3 className="folder-title-badge">{folder.title}</h3>
                  </div>
                  <div className="date-badge-container">
                    <span className="folder-date-badge">
                      <IoCalendarOutline /> {folder.date}
                    </span>
                  </div>
                </div>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* 1. FOLDER EXPANDED VIEW */}
      <AnimatePresence>
        {selectedFolder && (
          <motion.div 
            className="expanded-gallery-overlay"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
          >
            <div className="expanded-floating-nav">
               <button className="nav-pill-btn" onClick={() => setSelectedFolder(null)}>
                  <IoChevronBackOutline /> Close Archive
               </button>
               <div className="folder-name-tag">{selectedFolder.title}</div>
            </div>

            <Container className="expanded-content-area py-5">
                {/* BIO SECTION FOR ALBUMS WITH CONTENT */}
                {selectedFolder.content && (
                  <motion.div 
                    className="folder-description-box"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <p className="professional-bio-text">
                      {selectedFolder.content}
                    </p>
                  </motion.div>
                )}

               <div className="photo-masonry-grid">
                  {selectedFolder.photos.map((pic, idx) => (
                    <motion.div 
                      key={idx}
                      className="masonry-pic-item"
                      initial={{ opacity: 0, y: 30, rotate: 0 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                      onClick={() => setActivePhotoIndex(idx)}
                    >
                      <div className="polaroid-inner">
                        <div className="polaroid-tape"></div> 
                        <img src={pic} alt="Memory" />
                        <div className="polaroid-caption">
                           <span className="expand-badge">
                              <IoExpandOutline /> VIEW FULL
                           </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
               </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. FULL PHOTO VIEW */}
      <AnimatePresence>
        {activePhotoIndex !== null && selectedFolder && (
          <motion.div 
            className="photo-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhotoIndex(null)}
            style={{ cursor: 'zoom-out' }}
          >
            <button className="lb-close-fixed" onClick={() => setActivePhotoIndex(null)}>
              <IoChevronBackOutline /> <span>BACK</span>
            </button>
            
            <button className="lb-nav-btn lb-prev" onClick={handlePrevPhoto}>
              <IoArrowBackOutline />
            </button>

            <motion.div 
              className="lb-stage"
              key={activePhotoIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              style={{ cursor: 'default' }}
            >
              <img src={selectedFolder.photos[activePhotoIndex]} alt="Full view" className="img-fluid" />
              <div className="lb-counter-pill">
                {activePhotoIndex + 1} / {selectedFolder.photos.length}
              </div>
            </motion.div>

            <button className="lb-nav-btn lb-next" onClick={handleNextPhoto}>
              <IoArrowForwardOutline />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GalleryPage;