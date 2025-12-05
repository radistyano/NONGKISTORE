globalThis.fetch = globalThis.fetch || require('undici').fetch;
const readline = require('readline');
const { URLSearchParams } = require('url');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = q => new Promise(r => rl.question(q, a => r(a.trim())));

const jakartaNowMs = () => Date.now() + 7 * 60 * 60 * 1000;

async function fetchAllMutasi(accountId, authUsername, authToken) {
  const ts = String(jakartaNowMs());
  const body = new URLSearchParams({
    app_reg_id: 'fBxTpNbdStKeAgcBxlH7EH:APA91bHmu3YNL5eu96szUVQIkPfco0zgEaKdE789LlOg41EGCS2cSZrDu4WJz9LQYXth73d-rYYsy8ffjt8nVB2gNP2bz0YzpDsunSpDx-ttc-dLPALNdQs',
    phone_uuid: 'fBxTpNbdStKeAgcBxlH7EH',
    phone_model: 'SM-G988N',
    'requests[qris_history][keterangan]': '',
    'requests[qris_history][jumlah]': '',
    request_time: ts,
    phone_android_version: '9',
    app_version_code: '250918',
    auth_username: authUsername,
    'requests[qris_history][page]': '1',
    auth_token: authToken,
    app_version_name: '25.09.18',
    ui_mode: 'light',
    'requests[qris_history][dari_tanggal]': '',
    'requests[0]': 'account',
    'requests[qris_history][ke_tanggal]': ''
  });

  const headers = {
    signature: 'b938fe0f9f16ce49ea09df3069282501f407ebd153ad143dfd64869d35f3cf512f568b861f889d5bf7c964b6e0783cc42ccc792c34b3334a6d525b4f4241326b',
    timestamp: ts,
    'content-type': 'application/x-www-form-urlencoded',
    host: 'app.orderkuota.com',
    connection: 'Keep-Alive',
    'accept-encoding': 'gzip',
    'user-agent': 'okhttp/4.12.0'
  };

  const res = await fetch(`https://app.orderkuota.com/api/v2/qris/mutasi/${accountId}`, { method: 'POST', headers, body });
  return res.json().catch(() => ({ status: res.status, text: 'invalid json' }));
}

(async () => {
  const username = await ask('username: ');
  const token = await ask('token: ');
  rl.close();

  const accountId = (token.match(/^\d+/) || [null])[0];
  if (!accountId) {
    console.error('token tidak mengandung account id di depan (format id:token).');
    process.exit(1);
  }

  try {
    const out = await fetchAllMutasi(accountId, username, token);
    console.log(JSON.stringify(out, null, 2));
  } catch (e) {
    console.error(e.message || e);
  }
})();
