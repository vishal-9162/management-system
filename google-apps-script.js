// ============================================================
// GOOGLE APPS SCRIPT CODE
// ============================================================
// 
// इस code को Google Sheet में paste करें:
// 1. Google Sheet खोलें
// 2. Extensions → Apps Script पर click करें
// 3. नीचे दिया गया code paste करें
// 4. Deploy → New Deployment → Web App
// 5. Execute as: Me | Who has access: Anyone
// 6. Deploy करें और URL copy करें
// 7. script.js में GOOGLE_SHEETS_URLS array में URL paste करें
//
// हर Google Sheet के लिए यही process repeat करें
// ============================================================

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // अगर Sheet में headers नहीं हैं तो पहले headers add करें
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Admission No', 'Admission Date', 'Student Name',
        'Gender', 'Date of Birth', 'Age', 'Aadhaar Number',
        'Class', 'Section', 'School Timing',
        'Stream', 'Subjects',
        'Father Name', 'Father Occupation', 'Father Mobile',
        'Mother Name', 'Mother Mobile',
        'Village/City', 'District', 'State', 'PIN Code', 'Full Address',
        'Student Mobile', 'WhatsApp', 'Email', 'Emergency Mobile',
        'Timestamp'
      ]);
    }
    
    // Data row add करें
    sheet.appendRow([
      data.admissionNo,
      data.admissionDate,
      data.studentName,
      data.gender,
      data.dob,
      data.age,
      data.aadhaar,
      data.class,
      data.section,
      data.schoolTiming,
      data.stream,
      data.subjects,
      data.fatherName,
      data.fatherOccupation,
      data.fatherMobile,
      data.motherName,
      data.motherMobile,
      data.village,
      data.district,
      data.state,
      data.pinCode,
      data.fullAddress,
      data.studentMobile,
      data.whatsapp,
      data.email,
      data.emergencyMobile,
      data.timestamp
    ]);
    
    // Success response
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success', message: 'Data saved successfully' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Error response
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// GET request handle करने के लिए (testing purpose)
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'active', message: 'Future Point Registration API is running' }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Sheet को format करने के लिए (एक बार manually run करें)
function formatSheet() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  // Header row को bold और colored बनाएं
  var headerRange = sheet.getRange(1, 1, 1, 27);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#4a90d9');
  headerRange.setFontColor('#ffffff');
  
  // Column widths set करें
  sheet.setColumnWidth(1, 130);  // Admission No
  sheet.setColumnWidth(2, 120);  // Date
  sheet.setColumnWidth(3, 180);  // Name
  sheet.setColumnWidth(12, 250); // Subjects
  sheet.setColumnWidth(22, 250); // Full Address
  
  // Freeze header row
  sheet.setFrozenRows(1);
}