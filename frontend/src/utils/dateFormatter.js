/**
 * Định dạng ngày giờ chuẩn Việt Nam (GMT+7)
 * Định dạng yêu cầu: "Thứ Tư, 13/05/2026 | 08:59 GMT+7"
 * 
 * @param {string|Date} dateStr - Chuỗi ngày hoặc đối tượng Date
 * @returns {string} - Chuỗi ngày đã định dạng
 */
export const formatDateTimeVN = (dateStr, fullFormat = false) => {
  let date;
  if (dateStr) {
    if (typeof dateStr === 'string' && !dateStr.includes('Z') && !dateStr.includes('+')) {
      date = new Date(dateStr + 'Z');
    } else {
      date = new Date(dateStr);
    }
  } else {
    date = new Date();
  }
  
  if (isNaN(date.getTime())) return 'Ngày không hợp lệ';

  const dayNames = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const dayName = dayNames[date.getDay()];
  
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');

  if (fullFormat) {
    return `${dayName}, ${dd}/${mm}/${yyyy} | ${hh}:${min} GMT+7`;
  }
  
  return `${dd}/${mm}/${yyyy} | ${hh}:${min}`;
};

export default formatDateTimeVN;
