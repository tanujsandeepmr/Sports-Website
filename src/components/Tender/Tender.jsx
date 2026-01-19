import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion"; // ✅ Import motion
import "./Tenders.css";

    // ✅ Sample tender data
    const tenders = [
        {
            id: 1,
            title: "Architect cum Interior Designer Appointment",
            description: "Appointment of Architect cum Interior Designer for Establishment of Ministry Office at Jawaharlal Nehru Stadium, New Delhi Sports Authority Of India.",
            startDate: "2025-11-06",
            endDate: "2025-11-04",
            file: "Assets/Tenderspdffile/tender1.pdf",
        },
        {
            id: 2,
            title: "Procurement Of ACL Recovery Device",
            description: "Procurement Of Action (ACL Recovery Assessment Device) through Proprietary Article Certificate (PAC) Sports Authority Of India.",
            startDate: "2025-11-08",
            endDate: "2025-11-07",
            file: "#",
        },
        {
            id: 3,
            title: "Procurement Of Thermography Robot",
            description: "Procurement Of Thermography Robot Through Proprietary Article Certificate (PAC) Sports Authority Of India.",
            startDate: "2025-11-08",
            endDate: "2025-11-07",
            file: "#",
        },
        {
            id: 4,
            title: "E-Bidding Canteen & Catering Services",
            description: "E-Bidding Canteen & Catering Services Sports Authority Of India.",
            startDate: "2025-11-10",
            endDate: "2025-11-08",
            file: "#",
        },
        {
            id: 5,
            title: "Consultants For Engineering Wing",
            description: "Tender Document For Hiring Of Consultants For Engineering Wing Sports Authority Of India.",
            startDate: "2025-11-12",
            endDate: "2025-11-12",
            file: "#",
        },
        {
            id: 6,
            title: "Consultants For Sports Projects",
            description: "Tender Document For Hiring Of Consultants Sports Authority Of India.",
            startDate: "2025-11-05",
            endDate: "2025-11-05",
            file: "#",
        },
        {
            id: 7,
            title: "Maintenance Contract For Swimming Pool",
            description: "Annual Maintenance Contract For Swimming Pool And Filtration Plant Sports Authority Of India.",
            startDate: "2025-11-08",
            endDate: "2025-11-08",
            file: "#",
        },
        {
            id: 8,
            title: "Renovation Works at Sakshi Malik Hall",
            description: "Tender Document For Repairing/Renovation Works At Sakshi Malik Hall, NCOE Sonepat Sports Authority Of India.",
            startDate: "2025-11-07",
            endDate: "2025-11-06",
            file: "#",
        },
        {
            id: 9,
            title: "Procurement of Non Consumable Sports Equipment",
            description: "Tender Document for Procurement of non consumable sports equipment of para fencing and para athletics Sports Authority Of India.",
            startDate: "2025-11-06",
            endDate: "2025-11-06",
            file: "#",
        },
        {
            id: 10,
            title: "Procurement of 3D Motion Capture System",
            description: "Tender Document for Procurement of 3D Motion Capture System Sports Authority Of India.",
            startDate: "2025-11-13",
            endDate: "2025-11-13",
            file: "#",
        },
        {
            id: 11,
            title: "Sports Equipment Supply Tender",
            description: "Tender Document For Supply Of Sports Equipment For National Centers.",
            startDate: "2025-11-15",
            endDate: "2025-11-20",
            file: "#",
        },
        {
            id: 12,
            title: "Construction Of New Stadium",
            description: "Tender Document For Construction Of New Indoor Stadium Sports Authority Of India.",
            startDate: "2025-11-17",
            endDate: "2025-11-25",
            file: "#",
        },
    ];
const Tenders = () => {
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const tendersPerPage = 10;

    // ✅ Effect for Scroll to Top
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // ✅ Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { 
                staggerChildren: 0.1, 
                duration: 0.5 
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };


    // ✅ Filter function
    const filteredTenders = useMemo(() => {
        return tenders.filter((tender) => {
            if (!fromDate && !toDate) return true;
            const start = new Date(tender.startDate);
            const from = fromDate ? new Date(fromDate) : null;
            const to = toDate ? new Date(toDate) : null;
            return (!from || start >= from) && (!to || start <= to);
        });
    }, [fromDate, toDate]);


    // ✅ Pagination Logic
    const indexOfLastTender = currentPage * tendersPerPage;
    const indexOfFirstTender = indexOfLastTender - tendersPerPage;
    const currentTenders = filteredTenders.slice(
        indexOfFirstTender,
        indexOfLastTender
    );

    const totalPages = Math.ceil(filteredTenders.length / tendersPerPage);

    const handlePageChange = (page) => {
        if (page < 1 || page > totalPages) return;
        setCurrentPage(page);
    };

    const handleView = (file) => {
        if(file === "#") {
            alert("File not available yet.");
            return;
        }
        window.open(file, "_blank");
    };

    return (
        <motion.div 
            className="ncc-page"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* Filter Section */}
            <motion.section variants={itemVariants} className="tenders-filter-wrapper">
                <div className="tenders-filter-container">
                    <div className="filter-title">Filter Past Tenders</div>

                    <div className="filter-content">
                        <div className="filter-field">
                            <label>From</label>
                            <input
                                type="date"
                                value={fromDate}
                                onChange={(e) => setFromDate(e.target.value)}
                            />
                        </div>

                        <div className="filter-field">
                            <label>To</label>
                            <input
                                type="date"
                                value={toDate}
                                onChange={(e) => setToDate(e.target.value)}
                            />
                        </div>

                        <button className="apply-filter-btn" onClick={() => setCurrentPage(1)}>
                            Apply Filters
                        </button>
                    </div>
                </div>
            </motion.section>

            {/* Table Section */}
            <motion.div variants={itemVariants} className="tenders-table-container">
                <h3 className="tenders-heading">Current Tenders</h3>
                <table className="tenders-table">
                    <thead>
                        <tr>
                            <th>S.No.</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Opening Date</th>
                            <th>Closing Date</th>
                            <th>File</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentTenders.length > 0 ? (
                            currentTenders.map((tender, index) => (
                                <motion.tr 
                                    key={tender.id}
                                    variants={itemVariants}
                                >
                                    <td>{indexOfFirstTender + index + 1}</td>
                                    <td style={{fontWeight: '700'}}>{tender.title}</td>
                                    <td>{tender.description}</td>
                                    <td>
                                        {new Date(tender.startDate).toLocaleDateString("en-GB", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    </td>
                                    <td>
                                        {new Date(tender.endDate).toLocaleDateString("en-GB", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    </td>
                                    <td>
                                        <button
                                            className="view-btn"
                                            onClick={() => handleView(tender.file)}
                                        >
                                            View
                                        </button>
                                    </td>
                                </motion.tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" style={{ textAlign: "center", color: "#888" }}>
                                    No tenders found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
                {/* Pagination Section */}
                {filteredTenders.length > tendersPerPage && (
                    <div className="pagination">
                        <button
                            className="pagination-btn"
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                        >
                            &laquo; Previous
                        </button>

                        {Array.from({ length: totalPages }, (_, index) => (
                            <button
                                key={index + 1}
                                className={`pagination-btn ${currentPage === index + 1 ? "active" : ""}`}
                                onClick={() => handlePageChange(index + 1)}
                            >
                                {index + 1}
                            </button>
                        ))}

                        <button
                            className="pagination-btn"
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                        >
                            Next &raquo;
                        </button>
                    </div>
                )}
            </motion.div>
        </motion.div>
    );
};

export default Tenders;