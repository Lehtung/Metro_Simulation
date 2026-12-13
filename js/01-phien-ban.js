/* @file js/01-phien-ban.js — số hiệu phiên bản dùng chung (window.APP_VERSION) */
window.APP_VERSION={so:"5.7.0",ngay:"12/12/2026",build:"2026-12-12 · va_2026_12a"};
/* 5.7.0: thứ tự khoá tuyến dùng chung — số trước, khoá có chữ (nhánh «8B» của bộ 1/500) xếp ngay sau tuyến cùng số */
window.SORT_TUYEN=(a,b)=>(parseFloat(a)-parseFloat(b))||String(a).localeCompare(String(b));
