// Paste this into https://script.google.com -> New Project -> Deploy as Web App (Execute as: Me, Who has access: Anyone)
// Then add the Web App URL as GOOGLE_NOTIFY_WEBHOOK_URL in your Vercel Project Environment Variables.

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var myEmail = Session.getEffectiveUser().getEmail() || data.notifyEmail;

    // 1. Send Instant Email Notification
    var subject = 'New Meta Ads Lead: ' + data.name + ' (' + data.requirement + ')';
    var body =
      'New lead submitted on castflow.in/meta-ads\n\n' +
      'Name: ' + data.name + '\n' +
      'Phone: ' + data.phone + '\n' +
      'WhatsApp: ' + data.whatsapp + '\n' +
      'Requirement: ' + data.requirement + '\n' +
      'Preferred Calling Time: ' + data.callingTime + '\n\n' +
      'Quick WhatsApp: https://wa.me/' + String(data.whatsapp || data.phone).replace(/\D/g, '');

    MailApp.sendEmail(myEmail, subject, body);

    // 2. Create Google Calendar Event with Instant + 10-min Popup & Email Reminder
    var start = new Date(data.eventStartIso);
    var end = new Date(data.eventEndIso);
    var cal = CalendarApp.getDefaultCalendar();
    var event = cal.createEvent(
      'Call Lead: ' + data.name + ' (' + data.requirement + ')',
      start,
      end,
      { description: body }
    );
    event.addPopupReminder(10);
    event.addEmailReminder(10);

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
