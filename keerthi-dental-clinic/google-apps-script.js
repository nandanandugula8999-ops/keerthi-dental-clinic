function doPost(e) {
  try {
    // Open the spreadsheet by its ID or active spreadsheet
    // You can also use SpreadsheetApp.getActiveSpreadsheet(); if script is bound to a sheet
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Keerthi Appointments");

    // Parse the JSON data sent from the form
    var data = JSON.parse(e.postData.contents);

    // Add timestamp
    var timestamp = new Date();

    // Append the row in this specific order:
    // Timestamp | Name | Phone | Email | Service | Date | Time | Message | Status
    sheet.appendRow([
      timestamp,
      data.name,
      data.phone,
      data.email,
      data.service,
      data.date,
      data.time,
      data.message || "",
      data.Status || "Pending"
    ]);

    // Return a success JSON response
    return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Return an error JSON response
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "error": error.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Function to handle GET requests (Optional, just to verify the script is running)
function doGet(e) {
  return ContentService.createTextOutput("The Keerthi Dental Clinic Appointment API is running.");
}
