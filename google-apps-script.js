// Dán vào Google Sheets > Tiện ích mở rộng > Apps Script, rồi Triển khai > Ứng dụng web
// (Thực thi với tư cách: Tôi; Ai có quyền truy cập: Bất kỳ ai). Copy URL vào formEndpoint trong config.js
function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const name = data.type === "rsvp" ? "RSVP" : "LoiChuc";
  const sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) sh.appendRow(data.type === "rsvp" ? ["Thời gian", "Tên", "Tham dự", "Số người"] : ["Thời gian", "Tên", "Lời chúc"]);
  sh.appendRow(data.type === "rsvp" ? [data.at, data.name, data.attend, data.guests] : [data.at, data.name, data.text]);
  return ContentService.createTextOutput("ok");
}
