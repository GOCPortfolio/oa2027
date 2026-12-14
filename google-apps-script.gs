/**
 * Olamiposi & Ayodele wedding: RSVP + QR check-in (Google Apps Script)
 *
 * What it does
 *  1. doPost: receives each RSVP from the website and adds a row to the "RSVPs" sheet.
 *  2. doGet : when a guest's QR code is scanned, opens a small check-in page that shows the
 *             guest's name and party size, and lets an usher mark them as arrived (PIN protected).
 *
 * Setup: see README.md (step by step). After pasting this file you MUST redeploy:
 *        Deploy > Manage deployments > pencil icon > Version: New version > Deploy.
 */

var SHEET_NAME = 'RSVPs';
var USHER_PIN = '2027';          // CHANGE THIS before the wedding. Ushers type it to check guests in.
var HEADERS = ['Timestamp', 'Code', 'Name', 'Phone', 'Attending', 'Guests', 'Message', 'Guest link', 'Checked in', 'Checked in at'];
var COL = { TS: 1, CODE: 2, NAME: 3, PHONE: 4, ATT: 5, GUESTS: 6, MSG: 7, LINK: 8, IN: 9, INAT: 10 };

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
  }
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#0b1f9e').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    sh.getRange('D:D').setNumberFormat('@');   // phone column as plain text: keeps leading zeros
    sh.getRange('B:B').setNumberFormat('@');
  }
  return sh;
}

/* Stops text such as =HYPERLINK(...) from running as a formula in the sheet. */
function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim();
  if (max) s = s.substring(0, max);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.action !== 'rsvp') return json_({ ok: false, error: 'bad action' });

    var name = clean_(data.name, 120);
    var phone = clean_(data.phone, 30);
    if (name.length < 2 || phone.replace(/\D/g, '').length < 7) return json_({ ok: false, error: 'invalid' });

    var code = clean_(data.code, 20);
    if (code && !/^OA27-[A-Z0-9]{7}$/.test(code)) return json_({ ok: false, error: 'bad code' });

    var sh = getSheet_();
    // A retry of the same submission must not create a second row.
    if (code && findRow_(sh, code) > 0) return json_({ ok: true, duplicate: true });

    var guests = parseInt(data.guests, 10);
    if (isNaN(guests) || guests < 0 || guests > 20) guests = 0;

    var row = [new Date(), code, name, phone, clean_(data.attending, 40), guests, clean_(data.message, 500), clean_(data.guestLink, 80), '', ''];
    var r = sh.getLastRow() + 1;
    sh.getRange(r, 1, 1, row.length).setValues([row]);
    sh.getRange(r, COL.PHONE).setNumberFormat('@').setValue(phone);
    sh.getRange(r, COL.CODE).setNumberFormat('@').setValue(code);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function findRow_(sh, code) {
  var last = sh.getLastRow();
  if (last < 2) return -1;
  var codes = sh.getRange(2, COL.CODE, last - 1, 1).getValues();
  for (var i = 0; i < codes.length; i++) {
    if (String(codes[i][0]).toUpperCase() === String(code).toUpperCase()) return i + 2;
  }
  return -1;
}

function esc_(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* Called by the check-in page when an usher presses the button. */
function checkInGuest(code, pin) {
  if (String(pin) !== String(USHER_PIN)) return { ok: false, error: 'Wrong PIN' };
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var sh = getSheet_();
    var r = findRow_(sh, clean_(code, 20));
    if (r < 0) return { ok: false, error: 'Code not found' };
    var already = sh.getRange(r, COL.IN).getValue();
    if (already) return { ok: true, already: true, at: sh.getRange(r, COL.INAT).getDisplayValue() };
    var now = new Date();
    sh.getRange(r, COL.IN).setValue('YES');
    sh.getRange(r, COL.INAT).setValue(now);
    sh.getRange(r, 1, 1, HEADERS.length).setBackground('#e3f6e8');
    return { ok: true, already: false, at: Utilities.formatDate(now, Session.getScriptTimeZone(), 'd MMM yyyy, h:mm a') };
  } finally {
    lock.releaseLock();
  }
}

/* Opens when a QR code is scanned (https://script.google.com/.../exec?code=OA27-XXXXXXX). */
function doGet(e) {
  var code = e && e.parameter && e.parameter.code ? clean_(e.parameter.code, 20) : '';
  if (!code) {
    return ContentService.createTextOutput('Olamiposi & Ayodele RSVP service is running.');
  }
  var sh = getSheet_();
  var r = findRow_(sh, code);
  var guest = null;
  if (r > 0) {
    var v = sh.getRange(r, 1, 1, HEADERS.length).getDisplayValues()[0];
    guest = { name: v[COL.NAME - 1], guests: v[COL.GUESTS - 1], att: v[COL.ATT - 1], inAt: v[COL.IN - 1] ? v[COL.INAT - 1] : '' };
  }
  var body;
  if (!guest) {
    body = '<div class="box bad"><h1>NOT FOUND</h1><p>This code is not on the guest list.</p><p class="code">' + esc_(code) + '</p></div>';
  } else {
    body = '<div class="box ' + (guest.inAt ? 'warn' : 'ok') + '">' +
      '<h1>' + (guest.inAt ? 'ALREADY CHECKED IN' : 'VALID PASS') + '</h1>' +
      '<p class="name">' + esc_(guest.name) + '</p>' +
      '<p>Party of <b>' + esc_(guest.guests) + '</b></p>' +
      '<p class="code">' + esc_(code) + '</p>' +
      (guest.inAt ? '<p>Arrived: ' + esc_(guest.inAt) + '</p>' :
        '<div id="f"><input id="pin" type="password" inputmode="numeric" placeholder="Usher PIN" autocomplete="off">' +
        '<button id="go" onclick="go()">Check in guest</button><p id="msg"></p></div>') +
      '</div>' +
      '<script>' +
      'function go(){var b=document.getElementById("go"),m=document.getElementById("msg");b.disabled=true;m.textContent="Checking...";' +
      'google.script.run.withSuccessHandler(function(r){b.disabled=false;' +
      'if(!r.ok){m.textContent=r.error;return;}' +
      'document.getElementById("f").innerHTML="<p><b>"+(r.already?"Already checked in at ":"Checked in at ")+r.at+"</b></p>";' +
      'document.querySelector(".box").className="box ok";document.querySelector("h1").textContent="CHECKED IN";})' +
      '.withFailureHandler(function(e){b.disabled=false;m.textContent="Error: "+e.message;})' +
      '.checkInGuest(' + JSON.stringify(code) + ',document.getElementById("pin").value);}' +
      '</script>';
  }
  var html = '<!doctype html><html><head><base target="_top"><style>' +
    'body{margin:0;font-family:Arial,sans-serif;background:#060f5e;color:#222;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}' +
    '.box{background:#fff;border-radius:14px;padding:28px 22px;max-width:420px;width:100%;text-align:center;border-top:12px solid #999}' +
    '.ok{border-color:#1a9a4a}.warn{border-color:#e0a000}.bad{border-color:#c0182d}' +
    'h1{margin:0 0 10px;font-size:26px}.name{font-size:24px;font-weight:bold;margin:6px 0}.code{font-family:monospace;letter-spacing:2px;color:#555}' +
    'input{font-size:20px;padding:12px;width:70%;text-align:center;border:2px solid #999;border-radius:8px;margin-top:10px}' +
    'button{display:block;margin:14px auto 0;font-size:20px;padding:14px 22px;border:0;border-radius:10px;background:#0b1f9e;color:#fff;width:80%}' +
    '</style></head><body>' + body + '</body></html>';
  return HtmlService.createHtmlOutput(html).addMetaTag('viewport', 'width=device-width, initial-scale=1').setTitle('Guest check-in');
}
