// سند - منطق البرنامج

let booth = 'open';
let weather = 'clear';
let protectionActive = false;

// التنقل بين الشاشات من الشريط الجانبي
function showScreen(id, btn) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.nav').forEach(n => n.classList.remove('active'));
  btn.classList.add('active');
}

function pick(kind, btn) {
  btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  if (kind === 'booth') booth = btn.dataset.value;
  else weather = btn.dataset.value;
}

function calculate() {
  const days = parseInt(document.getElementById('days').value) || 1;
  const eventName = document.getElementById('eventName').value.trim() || 'فعاليتك';
  const total = prices[booth] * days * weatherFactor[weather];

  let note = '☀️ الطقس صافي، لا تنبيهات. حمايتك مفعلة من الآن.';
  if (weather === 'dust') note = '🌫️ تنبيه استباقي: غبار محتمل، فعّلنا حماية الطقس تلقائياً.';
  if (weather === 'rain') note = '🌧️ تنبيه استباقي: مطر محتمل، فعّلنا حماية الطقس وخيار نقل الموعد.';

  const box = document.getElementById('result');
  box.style.display = 'block';
  box.innerHTML =
    '<div class="price">' + Math.round(total).toLocaleString('ar-SA') + ' ريال</div>' +
    'قسط ' + days + ' أيام لـ ' + eventName + '<br>' + note + '<br>' +
    '✅ ' + eventName + ' الآن <b>محمية بسند</b>';

  protectionActive = true;
  document.getElementById('statProtection').textContent = 'مفعلة ✅';
  document.getElementById('claimsList').innerHTML =
    '<p>✅ حماية ' + eventName + ' مفعلة. إذا صار تأخير أو طقس سيئ ' +
    'بيوصلك التعويض تلقائياً وبيظهر هنا.</p>';
}

// ازدحام البوابات
function gateColor(c) { return c >= 75 ? '#e05252' : c >= 45 ? '#f0b429' : '#27ae60'; }
function gateText(c) {
  return c >= 75 ? 'ازدحام عالي 🔴' : c >= 45 ? 'ازدحام متوسط 🟡' : 'أقل ازدحاماً 🟢';
}

function renderGates() {
  document.getElementById('gatesList').innerHTML = gates.map(g => `
    <div class="gate">
      <div class="row"><span>${g.name}</span><span>${gateText(g.crowd)}</span></div>
      <div class="bar"><i style="width:${g.crowd}%;background:${gateColor(g.crowd)}"></i></div>
    </div>`).join('');

  const best = [...gates].sort((a, b) => a.crowd - b.crowd)[0];
  document.getElementById('statGate').textContent = best.name;
}

// محاكاة بيانات حية كل ٢٠ ثانية
setInterval(() => {
  gates.forEach(g => g.crowd = Math.max(10, Math.min(95,
    g.crowd + Math.round(Math.random() * 12 - 6))));
  renderGates();
}, 20000);

renderGates();
