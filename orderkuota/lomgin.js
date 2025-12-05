const readline = require('readline');
const { URLSearchParams } = require('url');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function ask(q) {
  return new Promise(resolve => rl.question(q, ans => resolve(ans.trim())));
}

async function postLogin({ username, password, otp }) {
  const payload = new URLSearchParams({
    password: otp || password,
    request_time: String(Date.now()),
    app_reg_id: 'fBxTpNbdStKeAgcBxlH7EH:APA91bHmu3YNL5eu96szUVQIkPfco0zgEaKdE789LlOg41EGCS2cSZrDu4WJz9LQYXth73d-rYYsy8ffjt8nVB2gNP2bz0YzpDsunSpDx-ttc-dLPALNdQs',
    phone_android_version: '9',
    app_version_code: '250918',
    phone_uuid: 'fBxTpNbdStKeAgcBxlH7EH',
    app_version_name: '25.09.18',
    auth_token: '',
    ui_mode: 'light',
    phone_model: 'SM-G988N',
    username
  });

  const headers = {
    signature: '810a208f57b0daf059bb3217c69c46529de20579b959cd55ad5a402625e419c376107074c11639be119022f8f2683fcfa5429676983ac53d60ea7010e9de3524',
    timestamp: String(Date.now()),
    'content-type': 'application/x-www-form-urlencoded',
    host: 'app.orderkuota.com',
    connection: 'Keep-Alive',
    'accept-encoding': 'gzip',
    'user-agent': 'okhttp/4.12.0'
  };

  const res = await fetch('https://app.orderkuota.com/api/v2/login', {
    method: 'POST',
    headers,
    body: payload
  });

  const json = await res.json().catch(() => ({ status: res.status, text: 'invalid json' }));
  return json;
}

(async () => {
  const username = await ask('username: ');
  const password = await ask('password (jika ada): ');
  const otp = await ask('otp (isi jika sudah terima otp, kosongkan kalau belum): ');
  console.log('mengirim login...');
  try {
    const resp = await postLogin({ username, password, otp });
    console.log('response:');
    console.log(JSON.stringify(resp, null, 2));
  } catch (e) {
    console.error('error:', e.message || e);
  } finally {
    rl.close();
  }
})();
