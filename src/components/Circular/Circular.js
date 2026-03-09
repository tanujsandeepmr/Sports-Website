import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion"; 
import "./Circular.css";

const circularData = [
    { id: 1, title: "AICS SELECTION TRIALS CIRCULAR", description: "Official notification regarding the upcoming All India Civil Service Tournament 2025-26.", date: "2026-01-19", category: "Circular", file: "Assets/Circularpdffile/AICS SELECTION TRIALS CIRCULAR.pdf" },
    { id: 2, title: "KIBG 2026 BEACH VB ST CIRCULAR", description: "Circular regarding the Qualification Of Puducherry Women Beach Volleyball for Khelo India Beach Games 2026.", date: "2025-12-17", category: "Circular", file: "Assets/Circularpdffile/KIBG 2026 BEACH VB ST CIRCULARS.pdf" },
    { id: 3, title: "Engagement of PCA as Coach", description: "Important notice regarding the Engagement of Past Champion Athelete as a Coach Temporarily for 11 Months.", date: "2025-12-31", category: "Notification", file: "Assets/Circularpdffile/Engagement of PCA as Coach (1).pdf" },
    { id: 4, title: "DYSA - Notification", description: "Notification for the Job Vacancies in the DYSA Under Khelo India State Centre of Excellance under SAI Scheme.", startDate: "2025-11-25", category: "Notification", file: "Assets/Circularpdffile/notification-dsya.pdf" },
    { id: 5, title: "Consultants For Engineering Wing", description: "Tender Document For Hiring Of Consultants For Engineering Wing Sports Authority Of India.", startDate: "2025-11-12", category: "Event", file: "#" },
    { id: 6, title: "Consultants For Sports Projects", description: "Tender Document For Hiring Of Consultants Sports Authority Of India.", startDate: "2025-11-05", category: "Tender", file: "#" },
    { id: 7, title: "Maintenance Contract For Swimming Pool", description: "Annual Maintenance Contract For Swimming Pool And Filtration Plant Sports Authority Of India.", startDate: "2025-11-08", category: "Tender", file: "#" },
    { id: 8, title: "Renovation Works at Sakshi Malik Hall", description: "Tender Document For Repairing/Renovation Works At Sakshi Malik Hall, NCOE Sonepat Sports Authority Of India.", startDate: "2025-11-07", category: "Notice", file: "#" },
    { id: 9, title: "Procurement of Non Consumable Sports Equipment", description: "Tender Document for Procurement of non consumable sports equipment of para fencing and para athletics Sports Authority Of India.", startDate: "2025-11-06", category: "Tender", file: "#" },
    { id: 10, title: "Procurement of 3D Motion Capture System", description: "Tender Document for Procurement of 3D Motion Capture System Sports Authority Of India.", startDate: "2025-11-13", category: "Tender", file: "#" },
    { id: 11, title: "Sports Equipment Supply Tender", description: "Tender Document For Supply Of Sports Equipment For National Centers SV.", startDate: "2025-11-15", category: "Tender", file: "#" },
    { id: 12, title: "Construction Of New Stadium", description: "Tender Document For Launch of Sports Website which has been developed by Sri Venkatesh March.", startDate: "2025-11-17", category: "Tender", file: "#" },
];

const Circular = () => {
    const [tempFromDate, setTempFromDate] = useState("");
    const [tempToDate, setTempToDate] = useState("");
    const [appliedFilters, setAppliedFilters] = useState({ from: "", to: "" });
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const fromPickerRef = useRef(null);
    const toPickerRef = useRef(null);

    useEffect(() => { window.scrollTo(0, 0); }, []);

    const parseDate = (dateStr) => {
        if (!dateStr || dateStr.length !== 10) return null;
        const [day, month, year] = dateStr.split("-").map(Number);
        if (isNaN(day) || isNaN(month) || isNaN(year)) return null;
        return new Date(year, month - 1, day);
    };

    const filteredCirculars = useMemo(() => {
        return circularData.filter((item) => {
            const itemDateStr = item.date || item.startDate;
            const itemDate = new Date(itemDateStr);
            itemDate.setHours(0, 0, 0, 0);

            if (!appliedFilters.from && !appliedFilters.to) return true;
            
            const from = parseDate(appliedFilters.from);
            const to = parseDate(appliedFilters.to);
            if (to) to.setHours(23, 59, 59, 999);
            
            return (!from || itemDate >= from) && (!to || itemDate <= to);
        });
    }, [appliedFilters]);

    const handleApplyFilters = () => {
        setAppliedFilters({ from: tempFromDate, to: tempToDate });
        setCurrentPage(1);
    };

    const handleReset = () => {
        setTempFromDate("");
        setTempToDate("");
        setAppliedFilters({ from: "", to: "" });
        setCurrentPage(1);
    };

    const handleView = (file) => {
        if(file === "#") {
            alert("This document is being processed and will be available soon.");
            return;
        }
        window.open(file, "_blank");
    };

    const formatDateForTable = (dateStr) => {
        if (!dateStr) return "-";
        const parts = dateStr.split("-");
        return parts.length === 3 ? `${parts[2]}-${parts[1]}-${parts[0]}` : dateStr;
    };

    const handleDateInput = (value, setter) => {
        const cleaned = value.replace(/\D/g, "").slice(0, 8);
        let formatted = cleaned;
        if (cleaned.length > 2 && cleaned.length <= 4) {
            formatted = `${cleaned.slice(0, 2)}-${cleaned.slice(2)}`;
        } else if (cleaned.length > 4) {
            formatted = `${cleaned.slice(0, 2)}-${cleaned.slice(2, 4)}-${cleaned.slice(4)}`;
        }
        setter(formatted);
    };

    const handlePickerChange = (e, setter) => {
        const dateVal = e.target.value; 
        if (!dateVal) return;
        const [y, m, d] = dateVal.split("-");
        setter(`${d}-${m}-${y}`);
    };

    const totalPages = Math.ceil(filteredCirculars.length / itemsPerPage);
    const safePage = currentPage > totalPages ? 1 : currentPage;
    const indexOfLastItem = safePage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredCirculars.slice(indexOfFirstItem, indexOfLastItem);

    const getBadgeClass = (category) => {
        const cat = category?.toLowerCase() || "";
        if (cat.includes('event')) return 'badge-event';
        if (cat.includes('notification')) return 'badge-notification';
        if (cat.includes('circular')) return 'badge-circular';
        if (cat.includes('tender')) return 'badge-tender';
        if (cat.includes('notice')) return 'badge-notice';
        if (cat.includes('training')) return 'badge-training';
        return 'badge-default';
    };

    return (
        <motion.div className="circular-page ncc-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <section className="tenders-filter-wrapper">
                <div className="tenders-filter-container-pro full-width-ribbon">
                    <div className="filter-ribbon">
                        <span>Official Circulars & Notices</span>
                    </div>

                    <div className="filter-content-area">
                        <div className="filter-input-wrapper">
                            <div className="filter-field-pro">
                                <label>From Date</label>
                                <div className="date-input-container">
                                    <input type="text" placeholder="DD-MM-YYYY" value={tempFromDate} onChange={(e) => handleDateInput(e.target.value, setTempFromDate)} maxLength="10" />
                                    <button className="calendar-trigger" onClick={() => fromPickerRef.current.showPicker()}><i className="bi bi-calendar3"></i></button>
                                    <input type="date" ref={fromPickerRef} className="hidden-picker" onChange={(e) => handlePickerChange(e, setTempFromDate)} />
                                </div>
                            </div>

                            <div className="filter-field-pro">
                                <label>To Date</label>
                                <div className="date-input-container">
                                    <input type="text" placeholder="DD-MM-YYYY" value={tempToDate} onChange={(e) => handleDateInput(e.target.value, setTempToDate)} maxLength="10" />
                                    <button className="calendar-trigger" onClick={() => toPickerRef.current.showPicker()}><i className="bi bi-calendar3"></i></button>
                                    <input type="date" ref={toPickerRef} className="hidden-picker" onChange={(e) => handlePickerChange(e, setTempToDate)} />
                                </div>
                            </div>
                        </div>

                        <div className="filter-stats-actions">
                            <button className="pro-apply-btn-yellow" onClick={handleApplyFilters}>APPLY FILTERS</button>
                            <button className="pro-reset-link" onClick={handleReset}>Reset</button>
                        </div>
                    </div>
                </div>
            </section>

            <div className="tenders-table-container">
                <table className="tenders-table">
                    <thead>
                        <tr>
                            <th style={{width: '80px'}}>S.No.</th>
                            <th>Category</th>
                            <th>Notice Title</th>
                            <th>Description</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <AnimatePresence mode="wait">
                        <motion.tbody key={safePage + JSON.stringify(appliedFilters)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                            {currentItems.map((item, index) => (
                                <tr key={item.id} className="pro-row">
                                    <td className="serial-col">{indexOfFirstItem + index + 1}</td>
                                    <td><div className={`category-box ${getBadgeClass(item.category)}`}>{item.category || "Notice"}</div></td>
                                    <td className="title-col">{item.title}</td>
                                    <td className="desc-col">{item.description}</td>
                                    <td className="date-col">{formatDateForTable(item.date || item.startDate)}</td>
                                    <td><button className="pro-view-btn" onClick={() => handleView(item.file)}><i className="bi bi-file-earmark-arrow-down"></i></button></td>
                                </tr>
                            ))}
                            {currentItems.length === 0 && (
                                <tr><td colSpan="6" className="text-center py-5 no-records">No records found for the selected range.</td></tr>
                            )}
                        </motion.tbody>
                    </AnimatePresence>
                </table>

                {totalPages > 1 && (
                    <div className="pagination">
                        <button className="pagination-btn" onClick={() => {setCurrentPage(prev => prev - 1); window.scrollTo(0, 300);}} disabled={safePage === 1}>&laquo; Prev</button>
                        {Array.from({ length: totalPages }, (_, i) => (
                            <button key={i + 1} className={`pagination-btn ${safePage === i + 1 ? "active" : ""}`} onClick={() => {setCurrentPage(i + 1); window.scrollTo(0, 300);}}>{i + 1}</button>
                        ))}
                        <button className="pagination-btn" onClick={() => {setCurrentPage(prev => prev + 1); window.scrollTo(0, 300);}} disabled={safePage === totalPages}>Next &raquo;</button>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default Circular;