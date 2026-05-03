# Keerthi Dental Clinic Website

A complete, fully functional, and mobile-responsive website for Keerthi Dental Clinic. Built with HTML, CSS, and Vanilla JS.

## Google Sheets Integration Setup Instructions

To make the appointment form work, follow these steps to deploy the Google Apps Script:

1. Go to [sheets.google.com](https://sheets.google.com)
2. Create a new sheet named exactly **"Keerthi Appointments"**
3. Add the following headers in Row 1 (A1 to I1):
   `Timestamp | Name | Phone | Email | Service | Date | Time | Message | Status`
4. Go to **Extensions → Apps Script** in the top menu.
5. Delete any code in the editor and paste the entire code from `google-apps-script.js`.
6. Click **Deploy → New Deployment**.
7. Click the gear icon next to "Select type" and choose **Web App**.
8. Under "Description", type "Appointment Form API".
9. Under "Execute as", select **Me**.
10. Under "Who has access", select **Anyone**.
11. Click **Deploy**. (You may need to authorize access through your Google account).
12. Copy the **Web App URL** provided.
13. Open `js/form.js` in your project folder.
14. Replace `'YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE'` at the top of the file with the copied URL.
15. Save the file.

## Deployment on Netlify

1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop the `keerthi-dental-clinic` folder directly onto the page.
3. Your site will be live!

## Design Details
- **Primary Color:** Navy Blue (#1B3A6B)
- **Accent Color:** Golden Orange (#F5A623)
- **Background:** Clean White (#FFFFFF)
- **Fonts:** Playfair Display (headings) + DM Sans (body)
