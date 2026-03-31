import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion"; 
import "./Guidelines.css"; 

const guidelinesData = [
    { 
        id: 1, 
        gId: "GL/2024/001", 
        title: "Guidelines for School Students", 
        description: "Guidelines for Participation of School Students in the March-past and Cultural Programme during Independence Day, Puducherry Liberation Day and Republic Day", 
        date: "2024-12-17", 
        file: "Assets/Guidelinespdffile/RD,ID,LD Guide line 2025.pdf" 
    },
    { 
        id: 2, 
        gId: "GL/2024/002", 
        title: "Guidelines for Meritorious Sports Persons (MSPs)", 
        description: "Guidelines and Modalities for implementation of 5% horizontal reservation for Meritorious Sports Persons (MSPs) in the recruitment for the Group ‘C’ posts in Government Departments of the Union territory of Puducherry", 
        date: "2024-10-04", 
        file: "Assets/Guidelinespdffile/MSP Guidlines.pdf" 
    },
    { 
        id: 3, 
        gId: "GL/2025/003", 
        title: "Cash Award to the Medal Winners", 
        description: "Grant of Cash Award to the Medal Winners of Puducherry at the South Zonal, National and International Sports events recognized by the Ministry of Youth Affairs & Sports, Government of India", 
        date: "2025-12-12", 
        file: "Assets/Guidelinespdffile/cash award guidelines.pdf" 
    },
    { 
        id: 4, 
        gId: "GL/2025/004", 
        title: "DSYA GO.Ms.No.27", 
        description: "", 
        date: "2026-03-13",
        file: "Assets/Guidelinespdffile/DSYA GO.Ms.No.27.pdf" 
    },
     { 
        id: 5, 
        gId: "GL/2025/005", 
        title: "GO.Ms.No.32 SDAP", 
        description: "", 
        date: "2026-03-13",
        file: "Assets/Guidelinespdffile/GO.Ms.No.32 SDAP.pdf" 
    },
];

const Guidelines = () => {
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

    const filteredData = useMemo(() => {
        return guidelinesData.filter((item) => {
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
            alert("This policy document is currently under review and will be available shortly.");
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

    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const safePage = currentPage > totalPages ? 1 : currentPage;
    const currentItems = filteredData.slice((safePage - 1) * itemsPerPage, safePage * itemsPerPage);

    return (
        <motion.div className="circular-page ncc-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <section className="tenders-filter-wrapper">
                <div className="tenders-filter-container-pro full-width-ribbon">
                    <div className="filter-ribbon">
                        <span>RULES & REGULATORY GUIDELINES</span>
                    </div>

                    <div className="filter-content-area">
                        <div className="filter-input-wrapper">
                            <div className="filter-field-pro">
                                <label>Published From</label>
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
                                <label>Published To</label>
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
                            <button className="pro-apply-btn-yellow" onClick={handleApplyFilters}>FILTER POLICIES</button>
                            <button className="pro-reset-link" onClick={handleReset}>Clear</button>
                        </div>
                    </div>
                </div>
            </section>

            <div className="tenders-table-container">
                <table className="tenders-table">
                    <thead>
                        <tr>
                            <th style={{width: '140px'}}>Policy Ref.</th>
                            <th>Guideline Subject & Official Scope</th>
                            <th style={{width: '180px'}}>Effective Date</th>
                            <th style={{width: '120px'}}>Document</th>
                        </tr>
                    </thead>
                    <AnimatePresence mode="wait">
                        <motion.tbody key={safePage + JSON.stringify(appliedFilters)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            {currentItems.map((item) => (
                                <tr key={item.id} className="pro-row">
                                    <td className="serial-col fw-bold">{item.gId}</td>
                                    <td className="title-col">
                                        <div className="fw-bold text-navy" style={{fontSize: '1.1rem'}}>{item.title}</div>
                                        <div className="small text-muted mt-1" style={{lineHeight: '1.4'}}>{item.description}</div>
                                    </td>
                                    <td className="date-col fw-semibold">{formatDateForTable(item.date)}</td>
                                    <td className="text-center">
                                        <button className="pro-view-btn" onClick={() => handleView(item.file)}>
                                            <i className="bi bi-file-earmark-ruled"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {currentItems.length === 0 && (
                                <tr><td colSpan="4" className="text-center py-5 no-records">No regulatory guidelines found for the selected range.</td></tr>
                            )}
                        </motion.tbody>
                    </AnimatePresence>
                </table>
            </div>
        </motion.div>
    );
};

export default Guidelines;