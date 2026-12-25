const SHEET_NAME = 'Products';
const ADMIN_PIN = '123456'; // Ganti dengan PIN admin kamu

function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const rows = sheet.getDataRange().getValues();
  rows.shift();

  const items = rows
    .filter(r => r[0] && r[1])
    .map(r => ({
      id: String(r[0]),
      name: String(r[1]),
      category: String(r[2] || 'retail').toLowerCase(),
      unit: String(r[3] || 'pcs'),
      price: Number(r[4] || 0),
      stock: Number(r[5] || 0),
      quotaNote: String(r[6] || ''),
      imageUrl: String(r[7] || ''),
      updatedAt: String(r[8] || '')
    }));

  return jsonOut({ ok: true, items });
}

function doPost(e) {
  const payload = JSON.parse(e.postData.contents || '{}');
  if (String(payload.pin || '') !== ADMIN_PIN) {
    return jsonOut({ ok: false, error: 'PIN admin salah' });
  }

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const action = payload.action;
  const item = payload.item || {};
  const today = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd');

  const data = sheet.getDataRange().getValues();
  let foundRow = -1;
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(item.id)) {
      foundRow = i + 1;
      break;
    }
  }

  if (action === 'delete') {
    if (foundRow > 0) sheet.deleteRow(foundRow);
    return jsonOut({ ok: true });
  }

  const rowValues = [
    item.id,
    item.name,
    item.category === 'subsidi' ? 'subsidi' : 'retail',
    item.unit || 'pcs',
    Number(item.price || 0),
    Number(item.stock || 0),
    item.quotaNote || '',
    item.imageUrl || '',
    today
  ];

  if (foundRow > 0) {
    sheet.getRange(foundRow, 1, 1, rowValues.length).setValues([rowValues]);
  } else {
    sheet.appendRow(rowValues);
  }

  return jsonOut({ ok: true });
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
