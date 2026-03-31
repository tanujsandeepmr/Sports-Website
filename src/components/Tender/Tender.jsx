import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion"; 
import "./Tenders.css";

// ✅ Sample tender data
    const tenders = [
        {
            id: 1,
            title: "Executive Engineer, Special Buildings Division-II, PWD, Puducherry",
            description: "Notice inviting e-tenders (No. 22/PW/SBD-II/2025-26) for civil and electrical projects in the Puducherry region, including the construction of a compound wall for the Saradambal Nagar Swimming Pool, a Volleyball court at Kodathur, and school infrastructure improvements.",
            startDate: "2026-02-23",
            endDate: "2026-03-02",
            file: "Assets/Tenderspdffile/Tender 1.pdf",
        },
        {
            id: 2,
            title: "Executive Engineer, Special Buildings Division-II, PWD, Puducherry",
            description: "Construction of Synthetic Tennis Court (Asphalt base - 8 Layer) at Indira Nagar (IAS Officers Quarters), Gorimedu, Puducherry (Second Call).",
            startDate: "-",
            endDate: "-",
            file: "Assets/Tenderspdffile/Tender 2.pdf",
        },
        {
            id: 3,
            title: "Construction of Synthetic Tennis Court at Indira Nagar, Puducherry",
            description: "Notice inviting e-tenders (No. 84/PW/SBD-II/2025-26) for the construction of an 8-layer Synthetic Acrylic floor surface Tennis Court with an asphalt base at the IAS Officers Quarters, Indira Nagar (Gorimedu). The project has an estimated cost of ₹38.83 Lakhs and a stipulated completion period of 4 months.",
            startDate: "-",
            endDate: "2026-02-09",
            file: "Assets/Tenderspdffile/Tender 3.pdf",
        },
    ];

const Tenders = () => {
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const tendersPerPage = 10;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // ✅ HELPER: Safely format dates for the table
    const renderDate = (dateStr) => {
        if (!dateStr || dateStr === "-") return "-";
        
        const dateObj = new Date(dateStr);
        if (isNaN(dateObj.getTime())) return "-";

        return dateObj.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    // ✅ Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, duration: 0.5 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    // ✅ Filter function - Updated to handle "-" values safely
    const filteredTenders = useMemo(() => {
        return tenders.filter((tender) => {
            if (!fromDate && !toDate) return true;
            
            // Skip items with no valid date when filtering
            if (tender.startDate === "-") return false;

            const itemDate = new Date(tender.startDate);
            const from = fromDate ? new Date(fromDate) : null;
            const to = toDate ? new Date(toDate) : null;

            return (!from || itemDate >= from) && (!to || itemDate <= to);
        });
    }, [fromDate, toDate]);

    // ✅ Pagination Logic
    const indexOfLastTender = currentPage * tendersPerPage;
    const indexOfFirstTender = indexOfLastTender - tendersPerPage;
    const currentTenders = filteredTenders.slice(indexOfFirstTender, indexOfLastTender);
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
                            <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
                        </div>
                        <div className="filter-field">
                            <label>To</label>
                            <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} />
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
                                <motion.tr key={tender.id} variants={itemVariants}>
                                    <td>{indexOfFirstTender + index + 1}</td>
                                    <td style={{fontWeight: '700'}}>{tender.title}</td>
                                    <td>{tender.description}</td>
                                    {/* ✅ Using the safe render function here */}
                                    <td>{renderDate(tender.startDate)}</td>
                                    <td>{renderDate(tender.endDate)}</td>
                                    <td>
                                        <button className="view-btn" onClick={() => handleView(tender.file)}>
                                            View
                                        </button>
                                    </td>
                                </motion.tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" style={{ textAlign: "center", color: "#888", padding: "40px" }}>
                                    No tenders found matching your criteria.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="pagination">
                        <button className="pagination-btn" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                            &laquo; Previous
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => (
                            <button key={i + 1} className={`pagination-btn ${currentPage === i + 1 ? "active" : ""}`} onClick={() => handlePageChange(i + 1)}>
                                {i + 1}
                            </button>
                        ))}
                        <button className="pagination-btn" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                            Next &raquo;
                        </button>
                    </div>
                )}
            </motion.div>
        </motion.div>
    );
};

export default Tenders;