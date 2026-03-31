import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion"; 
import "./Press_Release.css"; 

const pressData = [
    { id: 1, prId: "PR/2026/001", title: "Cash Award Function", description: "Meterious Sports persons of U.T. of Puducherry for their achievements at International, National and South Zonal Competitions invarious Sports and Games", date: "2026-03-10", file: "Assets/PressReleasepdffile/Press release cash award 10032026.pdf" },
    { id: 1, prId: "PR/2026/002", title: "Offical Website Launch", description: "The Directorate of Sports & Youth Affairs, Government of Puducherry, Launched its offical GIGW 2.0 compliant website with AI Chatbot and modern UI/UX feature, inaugurated by Shri. Namassivayam, Minister for Sports and Youth Affairs", date: "2026-03-11", file: "Assets/PressReleasepdffile/Press Release website launch 11032026.pdf" },
    
];

const PressRelease = () => {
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
        return new Date(year, month - 1, day);
    };

    const filteredPress = useMemo(() => {
        return pressData.filter((item) => {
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
            alert("The official communique is being archived. Please check back shortly.");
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
        if (cleaned.length > 2 && cleaned.length <= 4) formatted = `${cleaned.slice(0, 2)}-${cleaned.slice(2)}`;
        else if (cleaned.length > 4) formatted = `${cleaned.slice(0, 2)}-${cleaned.slice(2, 4)}-${cleaned.slice(4)}`;
        setter(formatted);
    };

    const totalPages = Math.ceil(filteredPress.length / itemsPerPage);
    const safePage = currentPage > totalPages ? 1 : currentPage;
    const currentItems = filteredPress.slice((safePage - 1) * itemsPerPage, safePage * itemsPerPage);

    return (
        <motion.div className="circular-page ncc-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <section className="tenders-filter-wrapper">
                <div className="tenders-filter-container-pro full-width-ribbon">
                    <div className="filter-ribbon">
                        <span>MEDIA CORNER: OFFICIAL PRESS RELEASES</span>
                    </div>

                    <div className="filter-content-area">
                        <div className="filter-input-wrapper">
                            <div className="filter-field-pro">
                                <label>Release Date From</label>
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
                                <label>Release Date To</label>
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
                            <button className="pro-apply-btn-yellow" onClick={handleApplyFilters}>SEARCH ARCHIVE</button>
                            <button className="pro-reset-link" onClick={handleReset}>Clear</button>
                        </div>
                    </div>
                </div>
            </section>

            <div className="tenders-table-container">
                <table className="tenders-table">
                    <thead>
                        <tr>
                            <th style={{width: '120px'}}>Press ID</th>
                            <th>Release Subject & Description</th>
                            <th style={{width: '180px'}}>Release Date</th>
                            <th style={{width: '100px'}}>Communique</th>
                        </tr>
                    </thead>
                    <AnimatePresence mode="wait">
                        <motion.tbody key={safePage + JSON.stringify(appliedFilters)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            {currentItems.map((item) => (
                                <tr key={item.id} className="pro-row">
                                    <td className="serial-col fw-bold">{item.prId}</td>
                                    <td className="title-col">
                                        <div className="fw-bold text-navy" style={{fontSize: '1.1rem'}}>{item.title}</div>
                                        <div className="small text-muted mt-1" style={{lineHeight: '1.4'}}>{item.description}</div>
                                    </td>
                                    <td className="date-col fw-semibold">{formatDateForTable(item.date)}</td>
                                    <td className="text-center">
                                        <button className="pro-view-btn" onClick={() => handleView(item.file)}>
                                            <i className="bi bi-file-earmark-pdf"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {currentItems.length === 0 && (
                                <tr><td colSpan="4" className="text-center py-5 no-records">No press releases found for the selected range.</td></tr>
                            )}
                        </motion.tbody>
                    </AnimatePresence>
                </table>
            </div>
        </motion.div>
    );
};

export default PressRelease;