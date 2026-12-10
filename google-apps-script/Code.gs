const OWNER_EMAIL = 'rusticalineageheritage@gmail.com';
const SPREADSHEET_NAME = 'RLH Buyer Enquiries & Newsletter';
const MAX_BODY = 18000;

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    if (raw.length > MAX_BODY) return output({ ok:false, error:'Submission is too large.' });
    const data = JSON.parse(raw);
    if (data.website) return output({ ok:true }); // honeypot
    const type = String(data.type || '');
    if (type === 'enquiry') return handleEnquiry(data);
    if (type === 'newsletter') return handleNewsletter(data);
    return output({ ok:false, error:'Unsupported submission.' });
  } catch (err) {
    console.error(err);
    return output({ ok:false, error:'We could not process your submission. Please try again.' });
  }
}

function getBook() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('RLH_SHEET_ID');
  let book;
  if (id) {
    try { book = SpreadsheetApp.openById(id); } catch (e) {}
  }
  if (!book) {
    book = SpreadsheetApp.create(SPREADSHEET_NAME);
    props.setProperty('RLH_SHEET_ID', book.getId());
    const enquiry = book.getSheets()[0];
    enquiry.setName('Buyer Enquiries');
    enquiry.appendRow(['Received at','Name','Company','Email','Phone','WhatsApp','Website','Country','Business type','Category','Product / service','Specifications','Quantity','Unit','Order frequency','Destination / port','Incoterm','Shipping mode','Required by','Target price','Samples','Packaging','Certifications','Message','Status']);
    const newsletter = book.insertSheet('Newsletter Subscribers');
    newsletter.appendRow(['Subscribed at','Email','Consent','Status']);
    enquiry.setFrozenRows(1);
    newsletter.setFrozenRows(1);
  }
  return book;
}

function handleEnquiry(d) {
  const required = ['name','email','country','category','message'];
  for (const key of required) if (!String(d[key] || '').trim()) return output({ok:false,error:'Please complete all required fields.'});
  const email = String(d.email).trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return output({ok:false,error:'Please enter a valid email address.'});
  const book = getBook();
  const sheet = book.getSheetByName('Buyer Enquiries');
  const fields = ['name','company','email','phone','whatsapp','website','country','businessType','category','productName','specifications','quantity','unit','orderFrequency','destinationPort','incoterms','shippingMode','requiredBy','targetPrice','sampleRequired','packaging','certifications','message'];
  const values = fields.map(k => safeCell(d[k]));
  sheet.appendRow([new Date(), ...values, 'New']);
  const labels = ['Name','Company','Email','Phone','WhatsApp','Website','Country','Business type','Category','Product / service','Specifications','Quantity','Unit','Order frequency','Destination / port','Incoterm','Shipping mode','Required by','Target price','Samples','Packaging','Certifications','Message'];
  const detail = labels.map((label,i) => label + ': ' + (values[i] || '—')).join('\n');
  MailApp.sendEmail({to:OWNER_EMAIL, subject:'RLH website enquiry — '+safeSubject(d.category), body:'A new buyer enquiry was submitted on the RLH website.\n\n'+detail+'\n\nSpreadsheet: '+book.getUrl(), replyTo:email, name:'RLH Website'});
  MailApp.sendEmail({to:email, subject:'We have received your enquiry | Rustica Lineage Heritage', body:'Thank you for contacting Rustica Lineage Heritage Pvt. Ltd.\n\nWe have received your enquiry and will review the details. Our team will get back to you using the contact information you provided.\n\nRegards,\nRustica Lineage Heritage Pvt. Ltd.\ninfo@rlhexports.in', name:'Rustica Lineage Heritage'});
  return output({ok:true});
}

function handleNewsletter(d) {
  const email = String(d.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || d.consent !== true) return output({ok:false,error:'Please enter a valid email and confirm subscription consent.'});
  const book = getBook();
  const sheet = book.getSheetByName('Newsletter Subscribers');
  const last = sheet.getLastRow();
  if (last > 1) {
    const existing = sheet.getRange(2,2,last-1,1).getValues().flat().map(x => String(x).toLowerCase());
    if (existing.includes(email)) return output({ok:true, alreadySubscribed:true});
  }
  sheet.appendRow([new Date(), email, 'Yes', 'Active']);
  MailApp.sendEmail({to:OWNER_EMAIL,subject:'New RLH Journal subscriber',body:'A visitor subscribed to RLH updates: '+email+'\n\nSubscriber sheet: '+book.getUrl(),name:'RLH Website'});
  MailApp.sendEmail({to:email,subject:'You are subscribed to RLH updates',body:'Thank you for subscribing to occasional updates from Rustica Lineage Heritage Pvt. Ltd.\n\nYou can request removal at any time by replying to this email with “Unsubscribe”.',name:'Rustica Lineage Heritage'});
  return output({ok:true});
}

function safeCell(value) {
  let s = String(value == null ? '' : value).slice(0,5000);
  if (/^[=+@\-]/.test(s)) s = "'" + s; // prevent spreadsheet formula injection
  return s;
}
function safeSubject(value) { return String(value || 'New requirement').replace(/[\r\n]/g,' ').slice(0,100); }
function output(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
