// Paste this into https://script.google.com -> New Project -> Deploy as Web App (Execute as: Me, Who has access: Anyone)
// Then add the Web App URL as GOOGLE_NOTIFY_WEBHOOK_URL in your Vercel Project Environment Variables.

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var myEmail = Session.getEffectiveUser().getEmail() || data.notifyEmail;

    // 1. Send Instant Email Notification
    var subject = '🚨 NEW LEAD: ' + data.name + ' (' + data.requirement + ')';
    var body =
      'New lead submitted on castflow.in/meta-ads\n\n' +
      'Name: ' + data.name + '\n' +
      'Phone: ' + data.phone + '\n' +
      'WhatsApp: ' + data.whatsapp + '\n' +
      'Requirement: ' + data.requirement + '\n' +
      'Preferred Calling Time: ' + data.callingTime + '\n\n' +
      'Quick WhatsApp: https://wa.me/' + String(data.whatsapp || data.phone).replace(/\D/g, '');

    MailApp.sendEmail(myEmail, subject, body);

    var cal = CalendarApp.getDefaultCalendar();

    // 2. Create IMMEDIATE Google Calendar Alert (fires popup + email notification in ~1 min!)
    var nowMs = Date.now();
    var immStart = new Date(nowMs + 2 * 60 * 1000);
    var immEnd = new Date(nowMs + 17 * 60 * 1000);
    var immEvent = cal.createEvent(
      '🚨 NEW LEAD: ' + data.name + ' | ' + data.phone + ' (' + data.callingTime + ')',
      immStart,
      immEnd,
      { description: body }
    );
    immEvent.addPopupReminder(1);
    immEvent.addEmailReminder(1);

    // 3. Also schedule reminder at their Preferred Calling Time (if specific slot chosen)
    if (data.callingTime && data.callingTime !== 'Anytime' && data.eventStartIso && data.eventEndIso) {
      var slotStart = new Date(data.eventStartIso);
      var slotEnd = new Date(data.eventEndIso);
      var slotEvent = cal.createEvent(
        '📞 Call Slot: ' + data.name + ' (' + data.requirement + ')',
        slotStart,
        slotEnd,
        { description: body }
      );
      slotEvent.addPopupReminder(10);
      slotEvent.addEmailReminder(10);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
