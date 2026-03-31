import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion"; 
import "./Notification.css"; 

const notificationData = [
    { id: 1, nId: "NOT/2026/012", title: "AFFILIATION GRANT", description: "Official notification regarding applications from Puducherry are invited for getting affiliation/recognition by this office.", date: "2026-02-13", category: "Sports", file: "Assets/Notificationfile/Notification-1.png" },
    { id: 2, nId: "NOT/2025/114", title: "DYSA Vacancy Notification", description: "Notification for Job Vacancies in DYSA under Khelo India State Centre of Excellence (SAI Scheme).", date: "2026-02-11", category: "Selection", file: "Assets/Notificationfile/Notification-2.png"  },
    
];

const Notification = () => {
    const [tempFromDate, setTempFromDate] = useState("");
    const [tempToDate, setTempToDate] = useState("");
    const [appliedFilters, setAppliedFilters] = useState({ from: "", to: "" });
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const fromPickerRef = useRef(null);
    const toPickerRef = useRef(null);

    useEffect(() => { window.scrollTo(0, 0); }, []);

    // ✅ Safe Date Parser to prevent "Invalid Date"
    const parseDate = (dateStr) => {
        if (!dateStr || dateStr === "-" || dateStr.length !== 10) return null;
        const [day, month, year] = dateStr.split("-").map(Number);
        return new Date(year, month - 1, day);
    };

    const filteredNotifications = useMemo(() => {
        return notificationData.filter((item) => {
            if (item.date === "-") return !appliedFilters.from && !appliedFilters.to; // Hide hyphenated items if filtering
            
            const itemDate = new Date(item.date);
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
            alert("This notification document is being uploaded. Please check back later.");
            return;
        }
        window.open(file, "_blank");
    };

    // ✅ Safe Date Formatter for Table
    const formatDateForTable = (dateStr) => {
        if (!dateStr || dateStr === "-") return "-";
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return "-";
        
        return date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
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

    const totalPages = Math.ceil(filteredNotifications.length / itemsPerPage);
    const safePage = currentPage > totalPages ? 1 : currentPage;
    const currentItems = filteredNotifications.slice((safePage - 1) * itemsPerPage, safePage * itemsPerPage);

    const getBadgeClass = (category) => {
        const cat = category?.toLowerCase() || "";
        if (cat.includes('recruitment') || cat.includes('vacancy')) return 'badge-notification';
        if (cat.includes('selection')) return 'badge-event';
        if (cat.includes('sports')) return 'badge-training';
        return 'badge-default';
    };

    return (
        <motion.div className="circular-page ncc-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <section className="tenders-filter-wrapper">
                <div className="tenders-filter-container-pro full-width-ribbon">
                    <div className="filter-ribbon">
                        <span>DEPARTMENTAL NOTIFICATIONS & UPDATES</span>
                    </div>

                    <div className="filter-content-area">
                        <div className="filter-input-wrapper">
                            <div className="filter-field-pro">
                                <label>Notice Date From</label>
                                <div className="date-input-container">
                                    <input type="text" placeholder="DD-MM-YYYY" value={tempFromDate} onChange={(e) => handleDateInput(e.target.value, setTempFromDate)} maxLength="10" />
                                    <button className="calendar-trigger" onClick={() => fromPickerRef.current.showPicker()}><i className="bi bi-calendar3"></i></button>
                                    <input type="date" ref={fromPickerRef} className="hidden-picker" onChange={(e) => {
                                        const [y, m, d] = e.target.value.split("-");
                                        setTempFromDate(`${d}-${m}-${y}`);
                                    }} />
                                </div>
                            </div>

                            <div className="filter-field-pro">
                                <label>Notice Date To</label>
                                <div className="date-input-container">
                                    <input type="text" placeholder="DD-MM-YYYY" value={tempToDate} onChange={(e) => handleDateInput(e.target.value, setTempToDate)} maxLength="10" />
                                    <button className="calendar-trigger" onClick={() => toPickerRef.current.showPicker()}><i className="bi bi-calendar3"></i></button>
                                    <input type="date" ref={toPickerRef} className="hidden-picker" onChange={(e) => {
                                        const [y, m, d] = e.target.value.split("-");
                                        setTempToDate(`${d}-${m}-${y}`);
                                    }} />
                                </div>
                            </div>
                        </div>

                        <div className="filter-stats-actions">
                            <button className="pro-apply-btn-yellow" onClick={handleApplyFilters}>SEARCH NOTICES</button>
                            <button className="pro-reset-link" onClick={handleReset}>Clear</button>
                        </div>
                    </div>
                </div>
            </section>

            <div className="tenders-table-container">
                <table className="tenders-table">
                    <thead>
                        <tr>
                            <th style={{width: '120px'}}>ID Ref.</th>
                            <th style={{width: '130px'}}>Category</th>
                            <th>Notification Title & Summary</th>
                            <th style={{width: '150px'}}>Posting Date</th>
                            <th style={{width: '100px'}}>Action</th>
                        </tr>
                    </thead>
                    <AnimatePresence mode="wait">
                        <motion.tbody key={safePage + JSON.stringify(appliedFilters)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            {currentItems.map((item) => (
                                <tr key={item.id} className="pro-row">
                                    <td className="serial-col fw-bold text-muted">{item.nId}</td>
                                    <td><div className={`category-box ${getBadgeClass(item.category)}`}>{item.category}</div></td>
                                    <td className="title-col">
                                        <div className="fw-bold text-navy">{item.title}</div>
                                        <div className="small text-muted">{item.description}</div>
                                    </td>
                                    <td className="date-col">{formatDateForTable(item.date)}</td>
                                    <td>
                                        <button className="pro-view-btn" onClick={() => handleView(item.file)}>
                                            <i className="bi bi-file-earmark-text"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </motion.tbody>
                    </AnimatePresence>
                </table>
            </div>
        </motion.div>
    );
};

export default Notification;