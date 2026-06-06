// B'LANJA — JavaScript v4

var cart = [];
var orderNumber = '';
var chatFrom = 's-pesanan';
var katExpanded = false;
var userName = 'Pengguna';
var userEmail = 'user@blanja.id';

/* ── MITRA DATA ───────────────────────────── */
var mitraList = [
  { id: 'm1', nama: 'Bu Siti Sayur Segar', lokasi: 'Los A3 – Pasar Alam Sutera', rating: '4.9', jml: '312', kategori: 'Sayur & Buah', em: '🥬', produk: ['Timun (batang)','Bayam (ikat)','Pakcoy (ikat)','Wortel (1kg)','Brokoli (kg)','Kubis Ungu (kg)','Jagung (buah)','Kentang (kg)','Kol (kg)'] },
  { id: 'm2', nama: 'Pak Budi Buah Pilihan', lokasi: 'Los B7 – Pasar Alam Sutera', rating: '4.8', jml: '278', kategori: 'Buah', em: '🍎', produk: ['Apel Fuji (1kg)','Jeruk Mandarin (1kg)','Mangga Harum Manis (kg)','Pisang Raja (sisir)','Anggur Merah (500g)','Alpukat (kg)','Stroberi (250g)','Semangka (buah)','Nanas (buah)'] },
  { id: 'm3', nama: 'H. Rahmat Daging Segar', lokasi: 'Los C2 – Pasar Alam Sutera', rating: '4.9', jml: '195', kategori: 'Daging & Unggas', em: '🥩', produk: ['Paha Ayam (1kg)','Has Luar Sapi (100g)','Ribeye Sapi (100g)','Has Dalam (100g)','Iga Sapi (1kg)','Dada Ayam (1kg)','Daging Cincang (kg)','Bebek (ekor)','Ayam Kampung'] },
  { id: 'm4', nama: 'Mak Inah Bumbu Nusantara', lokasi: 'Los D5 – Pasar Alam Sutera', rating: '4.7', jml: '421', kategori: 'Bumbu Dapur', em: '🌶️', produk: ['Bawang Merah (½kg)','Bawang Putih (½kg)','Kunyit (1kg)','Jahe (1kg)','Lengkuas (1kg)','Cabai (1kg)','Kemiri (100g)','Daun Salam (ikat)','Terasi (blok)'] },
  { id: 'm5', nama: 'Toko Sembako Jaya', lokasi: 'Los E1 – Pasar Alam Sutera', rating: '4.8', jml: '560', kategori: 'Sembako', em: '🛒', produk: ['Beras (1kg)','Minyak Sayur (1lt)','Gula Pasir (1kg)','Garam (1kg)','Telur Ayam (1kg)','Indomie (pack)','Mentega (200g)','Tepung Terigu (kg)','Kecap Manis (btl)'] },
  { id: 'm6', nama: 'Mas Ikan Nusantara', lokasi: 'Los F4 – Pasar Alam Sutera', rating: '4.9', jml: '230', kategori: 'Ikan & Seafood', em: '🐟', produk: ['Ikan Nila (1kg)','Ikan Lele (1kg)','Ikan Gurame (ekor)','Ikan Patin (kg)','Udang Segar (500g)','Cumi-cumi (500g)','Kepiting (ekor)','Ikan Kembung (kg)','Teri Nasi (100g)'] },
  { id: 'm7', nama: 'Warung Minuman Segar', lokasi: 'Los G2 – Pasar Alam Sutera', rating: '4.6', jml: '188', kategori: 'Minuman', em: '🥛', produk: [] },
  { id: 'm8', nama: 'Jajanan Pasar Bu Rina', lokasi: 'Los H6 – Pasar Alam Sutera', rating: '4.8', jml: '342', kategori: 'Jajanan Pasar', em: '🍡', produk: [] },
  { id: 'm9', nama: 'Apotek & Kesehatan Sehat Selalu', lokasi: 'Los I3 – Pasar Alam Sutera', rating: '4.7', jml: '97', kategori: 'Kesehatan', em: '💊', produk: [] },
  { id: 'm10', nama: 'Toko Kebersihan Bersih Jaya', lokasi: 'Los J1 – Pasar Alam Sutera', rating: '4.5', jml: '143', kategori: 'Kebersihan', em: '🧹', produk: [] },
];

function getMitraByProduk(namaProduk) {
  return mitraList.find(function(m) { return m.produk.indexOf(namaProduk) !== -1; }) || null;
}

function genOrderNo() { return 'BLJ' + Math.floor(1000000 + Math.random() * 9000000); }

/* ── NAVIGATION ─────────────────────────────── */
function goTo(id) {
  document.querySelectorAll('.screen').forEach(function(s) {
    s.style.display = 'none'; s.classList.remove('active');
  });
  var t = document.getElementById(id);
  if (!t) return;
  t.style.display = 'flex';
  requestAnimationFrame(function() { t.classList.add('active'); });
  t.querySelectorAll('.scroll-area,.auth-scroll').forEach(function(a) { a.scrollTop = 0; });
  var sb = document.getElementById('status-bar');
  var light = ['s-login','s-signup','s-buah','s-sayur','s-daging','s-ikan','s-bumbu','s-sembako','s-minuman','s-jajanan','s-kebersihan','s-kesehatan','s-keranjang','s-invoice','s-payment','s-bukti','s-cs','s-pesanan','s-tracking','s-kategori','s-akun','s-mitra','s-mitra-detail','s-edit-profil','s-alamat','s-tambah-alamat','s-pembayaran','s-notifikasi','s-keamanan','s-bantuan','s-rating-app','s-dasbor-penjual','s-kelola-produk','s-tambah-produk','s-pesanan-masuk'];
  if (sb) sb.className = 'status-bar ' + (light.indexOf(id) !== -1 ? 'light' : 'dark');
  if (id === 's-keranjang') renderKeranjang();
  if (id === 's-invoice') renderInvoice();
  if (id === 's-payment') renderPayment();
  if (id === 's-bukti') renderBukti();
  if (id === 's-akun') renderAkun();
  if (id === 's-edit-profil') renderEditProfil();
  if (id === 's-notifikasi') { switchNotifTab(document.querySelector('.notif-tab'), 'semua'); }
  if (id === 's-kelola-produk') renderKelolaProduks();
  if (id === 's-dasbor-penjual') { renderKelolaProduks(); var tn = document.getElementById('penjual-toko-nama'); if(tn) tn.textContent = (userProfile.nama||userName) + ' Shop'; }
  if (id === 's-tambah-produk') { if (!editingProdukId) { var t=document.getElementById('tambah-produk-title'); if(t) t.textContent='Tambah Produk'; var b=document.getElementById('tp-save-btn'); if(b) b.textContent='Simpan Produk'; } }
  if (id === 's-mitra') { mitraSearchQuery = ''; var si = document.getElementById('mitra-search-input'); if(si) si.value=''; renderMitraScreen(); }
  updateCartBadges();
}
function goBack() { goTo(chatFrom || 's-pesanan'); }

/* ── CART ─────────────────────────────────── */
function addToCart(btn, name, price) {
  btn.textContent = '✓';
  btn.style.transform = 'scale(1.25)';
  btn.style.transition = 'all 0.25s cubic-bezier(0.34,1.56,0.64,1)';
  setTimeout(function() { btn.textContent = '+'; btn.style.transform = ''; }, 900);
  var found = cart.find(function(i) { return i.name === name; });
  var mitra = getMitraByProduk(name);
  if (found) { found.qty++; } else { cart.push({ name: name, price: price, qty: 1, mitra: mitra ? mitra.nama : null, mitraEm: mitra ? mitra.em : null }); }
  updateCartBadges();
}
function updateCartBadges() {
  var total = cart.reduce(function(s, i) { return s + i.qty; }, 0);
  document.querySelectorAll('.bn-badge, .fab-badge').forEach(function(b) {
    b.textContent = total; b.style.display = total > 0 ? 'flex' : 'none';
  });
}
function changeQty(name, delta) {
  var idx = cart.findIndex(function(i) { return i.name === name; });
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  renderKeranjang(); updateCartBadges();
}
function formatRp(n) { return 'Rp ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

/* ── KERANJANG RENDER ─────────────────────── */
function renderKeranjang() {
  var list = document.getElementById('keranjang-list');
  var fab = document.getElementById('keranjang-fab');
  if (!list) return;
  if (cart.length === 0) {
    list.innerHTML = '<div style="text-align:center;padding:40px 20px;color:var(--ts);font-weight:600;font-size:14px;">🛒<br><br>Keranjang masih kosong</div>';
    if (fab) fab.style.display = 'none'; return;
  }
  var total = cart.reduce(function(s, i) { return s + i.price * i.qty; }, 0);
  var totalQty = cart.reduce(function(s, i) { return s + i.qty; }, 0);
  list.innerHTML = cart.map(function(item) {
    var mitraTag = item.mitra ? '<div class="keranjang-mitra"><span>' + (item.mitraEm||'🏪') + '</span> ' + item.mitra + '</div>' : '';
    return '<div class="keranjang-item">' +
      '<button class="keranjang-check">✓</button>' +
      '<div class="keranjang-img">' + getEmoji(item.name) + '</div>' +
      '<div class="keranjang-info">' +
        '<div class="keranjang-nama">' + item.name + '</div>' +
        mitraTag +
        '<div class="keranjang-qty-row">' +
          '<button class="keranjang-qty-btn" onclick="changeQty(\'' + item.name.replace(/'/g,"\\'") + '\',-1)">−</button>' +
          '<span class="keranjang-qty-val">' + item.qty + '</span>' +
          '<button class="keranjang-qty-btn" onclick="changeQty(\'' + item.name.replace(/'/g,"\\'") + '\',1)">+</button>' +
        '</div>' +
        '<div style="font-size:12px;font-weight:800;color:var(--gm);margin-top:4px;">' + formatRp(item.price * item.qty) + '</div>' +
      '</div></div>';
  }).join('');
  if (fab) {
    fab.style.display = 'flex';
    var pl = fab.querySelector('.fab-price'); if (pl) pl.textContent = formatRp(total);
    var bl = fab.querySelector('.fab-badge'); if (bl) { bl.textContent = totalQty; bl.style.display = 'flex'; }
  }
}
function getEmoji(name) {
  var n = name.toLowerCase();
  if (n.includes('apel')) return '🍎'; if (n.includes('jeruk')) return '🍊'; if (n.includes('mangga')) return '🥭';
  if (n.includes('pisang')) return '🍌'; if (n.includes('anggur')) return '🍇'; if (n.includes('alpukat')) return '🥑';
  if (n.includes('stroberi')) return '🍓'; if (n.includes('semangka')) return '🍉'; if (n.includes('nanas')) return '🍍';
  if (n.includes('timun')) return '🥒'; if (n.includes('bayam')) return '🌿'; if (n.includes('wortel')) return '🥕';
  if (n.includes('brokoli')) return '🥦'; if (n.includes('jagung')) return '🌽'; if (n.includes('kentang')) return '🥔';
  if (n.includes('ayam')) return '🍗'; if (n.includes('sapi') || n.includes('iga') || n.includes('has')) return '🥩'; if (n.includes('bebek')) return '🦆';
  if (n.includes('nila') || n.includes('lele') || n.includes('gurame') || n.includes('patin')) return '🐟';
  if (n.includes('udang')) return '🦐'; if (n.includes('cumi')) return '🦑'; if (n.includes('kepiting')) return '🦀';
  if (n.includes('bawang')) return '🧅'; if (n.includes('cabai')) return '🌶️'; if (n.includes('jahe')) return '🌱';
  if (n.includes('beras')) return '🌾'; if (n.includes('telur')) return '🥚'; if (n.includes('minyak')) return '🫙';
  if (n.includes('gula')) return '🍚'; if (n.includes('indomie')) return '🍜'; if (n.includes('susu')) return '🥛';
  if (n.includes('teh')) return '🍵'; if (n.includes('kopi')) return '☕'; if (n.includes('jus') || n.includes('air')) return '💧';
  if (n.includes('pastel') || n.includes('risol')) return '🥟'; if (n.includes('onde')) return '🍡'; if (n.includes('klepon')) return '🍢';
  if (n.includes('sapu')) return '🧹'; if (n.includes('sabun')) return '🧴'; if (n.includes('masker')) return '😷';
  if (n.includes('plester') || n.includes('kasa')) return '🩹'; if (n.includes('paracetamol')) return '💊';
  return '🛍️';
}

/* ── INVOICE / PAYMENT / BUKTI ─────────────── */
function renderInvoice() {
  var el = document.getElementById('invoice-items');
  var tot = document.getElementById('invoice-total');
  if (!el) return;
  var total = cart.reduce(function(s, i) { return s + i.price * i.qty; }, 0);
  el.innerHTML = cart.map(function(i) {
    return '<div class="inv-row"><span class="inv-row-label">' + i.name + ' x' + i.qty + '</span><span class="inv-row-val">' + formatRp(i.price * i.qty) + '</span></div>';
  }).join('') + '<div class="inv-row"><span class="inv-row-label">Ongkir</span><span class="inv-row-val">Rp 5.000</span></div>' +
    '<div class="inv-row"><span class="inv-row-label">Biaya Layanan</span><span class="inv-row-val">Rp 1.000</span></div>';
  if (tot) tot.textContent = formatRp(total + 6000);
}
function renderPayment() { renderInvoice(); }
function renderBukti() {
  orderNumber = orderNumber || genOrderNo();
  var no = document.getElementById('bukti-no'); if (no) no.textContent = orderNumber;
  var total = cart.reduce(function(s, i) { return s + i.price * i.qty; }, 0);
  var tb = document.getElementById('bukti-total'); if (tb) tb.textContent = formatRp(total + 6000);
}
function doPayment() { orderNumber = genOrderNo(); cart = []; updateCartBadges(); goTo('s-bukti'); }
function selectPayType(el) {
  document.querySelectorAll('.pay-type-card').forEach(function(c) { c.classList.remove('selected'); });
  el.classList.add('selected');
}

/* ── AUTH VALIDATION ──────────────────────── */
function showErr(iid, eid, msg) {
  var inp = document.getElementById(iid); var err = document.getElementById(eid);
  if (!inp || !err) return; inp.classList.add('error'); inp.classList.remove('success');
  err.textContent = msg; err.style.display = 'block'; inp.focus();
}
function clearErr(iid, eid) {
  var inp = document.getElementById(iid); var err = document.getElementById(eid);
  if (!inp || !err) return; inp.classList.remove('error'); inp.classList.add('success'); err.style.display = 'none';
}
function doLogin() {
  var email = document.getElementById('login-email').value.trim();
  var pass = document.getElementById('login-pass').value.trim(); var ok = true;
  if (!email) { showErr('login-email','login-email-err','Email atau nomor HP wajib diisi!'); ok = false; } else clearErr('login-email','login-email-err');
  if (!pass) { showErr('login-pass','login-pass-err','Password wajib diisi!'); ok = false; }
  else if (pass.length < 6) { showErr('login-pass','login-pass-err','Password minimal 6 karakter!'); ok = false; } else clearErr('login-pass','login-pass-err');
  if (ok) {
    userName = email.split('@')[0] || email;
    userEmail = email;
    userProfile.nama = userName;
    userProfile.email = userEmail;
    // Route based on role
    if (userRole === 'penjual') { goTo('s-dasbor-penjual'); } else { goTo('s-home'); }
  }
}
function doSignup() {
  var nama = document.getElementById('su-nama').value.trim();
  var email = document.getElementById('su-email').value.trim();
  var pass = document.getElementById('su-pass').value.trim(); var ok = true;
  if (!nama) { showErr('su-nama','su-nama-err','Nama wajib diisi!'); ok = false; } else clearErr('su-nama','su-nama-err');
  if (!email) { showErr('su-email','su-email-err','Email atau HP wajib diisi!'); ok = false; } else clearErr('su-email','su-email-err');
  if (!pass) { showErr('su-pass','su-pass-err','Password wajib diisi!'); ok = false; }
  else if (pass.length < 6) { showErr('su-pass','su-pass-err','Minimal 6 karakter!'); ok = false; } else clearErr('su-pass','su-pass-err');
  if (ok) {
    userName = nama; userEmail = email;
    userProfile.nama = nama; userProfile.email = email;
    // Detect selected role
    var roleBtn = document.querySelector('#s-signup .type-btn.active');
    userRole = (roleBtn && roleBtn.textContent.includes('Penjual')) ? 'penjual' : 'pembeli';
    if (userRole === 'penjual') { goTo('s-dasbor-penjual'); } else { goTo('s-home'); }
  }
}
function pickType(btn) {
  var row = btn.closest('.type-row');
  if (row) {
    row.querySelectorAll('.type-btn').forEach(function(b) { b.classList.remove('active'); });
  } else {
    document.querySelectorAll('.type-btn').forEach(function(b) { b.classList.remove('active'); });
  }
  btn.classList.add('active');
}

/* ── ROLE & SELLER ────────────────────────── */
var userRole = 'pembeli'; // 'pembeli' | 'penjual'
var sellerProducts = []; // {id,nama,kategori,harga,stok,satuan,aktif,photo,deskripsi}
var editingProdukId = null;

var katLabel = {sayur:'🥦 Sayur & Buah',buah:'🍎 Buah',daging:'🥩 Daging',ikan:'🐟 Ikan & Seafood',bumbu:'🌶️ Bumbu',sembako:'🛒 Sembako',minuman:'🥛 Minuman',jajanan:'🍡 Jajanan',kebersihan:'🧹 Kebersihan',kesehatan:'💊 Kesehatan'};

function switchRole() {
  userRole = userRole === 'pembeli' ? 'penjual' : 'pembeli';
  renderAkun();
  var dest = userRole === 'penjual' ? 's-dasbor-penjual' : 's-home';
  showToast(userRole === 'penjual' ? '🏪 Selamat datang, Penjual!' : '👤 Kembali ke mode Pembeli');
  setTimeout(function() { goTo(dest); }, 800);
}

function renderKelolaProduks() {
  var list = document.getElementById('kelola-produk-list');
  var empty = document.getElementById('kelola-empty');
  var stat = document.getElementById('penjual-stat-produk');
  if (stat) stat.textContent = sellerProducts.length;
  if (!list) return;
  if (sellerProducts.length === 0) {
    list.innerHTML = '';
    if (empty) empty.style.display = 'flex';
    return;
  }
  if (empty) empty.style.display = 'none';
  list.innerHTML = sellerProducts.map(function(p) {
    var photoHtml = p.photo
      ? '<img src="' + p.photo + '" style="width:100%;height:100%;object-fit:cover;border-radius:10px;">'
      : '<span style="font-size:28px;">' + getKatEmoji(p.kategori) + '</span>';
    return '<div class="kelola-prod-card" id="kpc-' + p.id + '">' +
      '<div class="kelola-prod-img">' + photoHtml + '</div>' +
      '<div class="kelola-prod-info">' +
        '<div class="kelola-prod-nama">' + p.nama + '</div>' +
        '<div class="kelola-prod-kat">' + (katLabel[p.kategori] || p.kategori) + '</div>' +
        '<div class="kelola-prod-meta">' +
          '<span class="kelola-prod-harga">' + formatRp(p.harga) + '</span>' +
          '<span class="kelola-prod-stok">Stok: ' + p.stok + ' ' + p.satuan + '</span>' +
          '<span style="font-size:10px;padding:2px 7px;border-radius:20px;font-weight:700;background:' + (p.aktif ? 'var(--gp)' : '#f5f5f5') + ';color:' + (p.aktif ? 'var(--gd)' : 'var(--ts)') + ';">' + (p.aktif ? 'Aktif' : 'Nonaktif') + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="kelola-prod-actions">' +
        '<button class="kelola-prod-edit" onclick="editProduk(\'' + p.id + '\')">✏️</button>' +
        '<button class="kelola-prod-del" onclick="hapusProduk(\'' + p.id + '\')">🗑️</button>' +
      '</div>' +
    '</div>';
  }).join('');
}

function filterKelolaSearch() {
  var q = (document.getElementById('kelola-search') || {}).value;
  if (!q) q = '';
  q = q.toLowerCase();
  document.querySelectorAll('.kelola-prod-card').forEach(function(c) {
    var nama = c.querySelector('.kelola-prod-nama');
    c.style.display = (!q || (nama && nama.textContent.toLowerCase().includes(q))) ? '' : 'none';
  });
}

function editProduk(id) {
  var p = sellerProducts.find(function(x) { return x.id === id; });
  if (!p) return;
  editingProdukId = id;
  // Fill form
  var f = function(el, val) { var e = document.getElementById(el); if (e) e.value = val || ''; };
  f('tp-nama', p.nama); f('tp-kategori', p.kategori); f('tp-harga', p.harga);
  f('tp-stok', p.stok); f('tp-berat', p.berat || ''); f('tp-deskripsi', p.deskripsi || '');
  // satuan buttons
  document.querySelectorAll('#s-tambah-produk .type-btn').forEach(function(btn) {
    btn.classList.toggle('active', btn.textContent.trim() === p.satuan);
  });
  var aktif = document.getElementById('tp-aktif'); if (aktif) aktif.checked = p.aktif;
  var img = document.getElementById('tp-photo-img'); var ph = document.getElementById('tp-photo-placeholder');
  if (p.photo && img && ph) { img.src = p.photo; img.style.display = ''; ph.style.display = 'none'; }
  var title = document.getElementById('tambah-produk-title'); if (title) title.textContent = 'Edit Produk';
  var btn = document.getElementById('tp-save-btn'); if (btn) btn.textContent = 'Simpan Perubahan';
  goTo('s-tambah-produk');
}

function hapusProduk(id) {
  sellerProducts = sellerProducts.filter(function(p) { return p.id !== id; });
  renderKelolaProduks();
  showToast('🗑️ Produk dihapus');
}

function saveProdukPenjual() {
  var nama = document.getElementById('tp-nama'); var kat = document.getElementById('tp-kategori');
  var harga = document.getElementById('tp-harga');
  var valid = true;
  if (!nama || !nama.value.trim()) { var e = document.getElementById('tp-nama-err'); if(e) e.textContent='Nama produk wajib diisi'; nama && nama.classList.add('input-error'); valid=false; } else { var e = document.getElementById('tp-nama-err'); if(e) e.textContent=''; nama.classList.remove('input-error'); }
  if (!kat || !kat.value) { var e2 = document.getElementById('tp-kat-err'); if(e2) e2.textContent='Pilih kategori'; valid=false; } else { var e2 = document.getElementById('tp-kat-err'); if(e2) e2.textContent=''; }
  if (!harga || !harga.value || parseInt(harga.value) <= 0) { var e3 = document.getElementById('tp-harga-err'); if(e3) e3.textContent='Harga harus lebih dari 0'; harga && harga.classList.add('input-error'); valid=false; } else { var e3 = document.getElementById('tp-harga-err'); if(e3) e3.textContent=''; harga && harga.classList.remove('input-error'); }
  if (!valid) return;

  var satuan = 'kg';
  var satuanBtn = document.querySelector('#s-tambah-produk .type-btn.active');
  if (satuanBtn) satuan = satuanBtn.textContent.trim();
  var aktif = document.getElementById('tp-aktif');
  var photo = document.getElementById('tp-photo-img');
  var stok = document.getElementById('tp-stok');
  var berat = document.getElementById('tp-berat');
  var desk = document.getElementById('tp-deskripsi');

  if (editingProdukId) {
    var idx = sellerProducts.findIndex(function(p) { return p.id === editingProdukId; });
    if (idx !== -1) {
      sellerProducts[idx] = Object.assign(sellerProducts[idx], {
        nama: nama.value.trim(), kategori: kat.value,
        harga: parseInt(harga.value), satuan: satuan,
        stok: parseInt((stok&&stok.value)||0), berat: parseInt((berat&&berat.value)||0),
        deskripsi: desk&&desk.value, aktif: aktif&&aktif.checked,
        photo: (photo&&photo.style.display!=='none'&&photo.src&&!photo.src.endsWith('blanja.html')) ? photo.src : null
      });
    }
    editingProdukId = null;
    showToast('✅ Produk berhasil diperbarui!');
  } else {
    sellerProducts.push({
      id: 'sp' + Date.now(), nama: nama.value.trim(), kategori: kat.value,
      harga: parseInt(harga.value), satuan: satuan,
      stok: parseInt((stok&&stok.value)||0), berat: parseInt((berat&&berat.value)||0),
      deskripsi: desk&&desk.value, aktif: aktif&&aktif.checked,
      photo: (photo&&photo.style.display!=='none'&&photo.src&&!photo.src.endsWith('blanja.html')) ? photo.src : null
    });
    showToast('✅ Produk berhasil ditambahkan!');
  }
  // Reset form
  ['tp-nama','tp-harga','tp-stok','tp-berat','tp-deskripsi'].forEach(function(id){ var e=document.getElementById(id); if(e) e.value=''; });
  var katEl = document.getElementById('tp-kategori'); if(katEl) katEl.value='';
  var pi = document.getElementById('tp-photo-img'); if(pi){pi.style.display='none';pi.src='';}
  var pp = document.getElementById('tp-photo-placeholder'); if(pp) pp.style.display='flex';
  var title = document.getElementById('tambah-produk-title'); if(title) title.textContent='Tambah Produk';
  var btn = document.getElementById('tp-save-btn'); if(btn) btn.textContent='Simpan Produk';
  document.querySelectorAll('#s-tambah-produk .type-btn').forEach(function(b,i){b.classList.toggle('active',i===0);});
  renderKelolaProduks();
  setTimeout(function() { goTo('s-kelola-produk'); }, 900);
}

function handleTpPhoto(input) {
  if (!input.files || !input.files[0]) return;
  var reader = new FileReader();
  reader.onload = function(e) {
    var img = document.getElementById('tp-photo-img');
    var ph = document.getElementById('tp-photo-placeholder');
    if (img) { img.src = e.target.result; img.style.display = 'block'; }
    if (ph) ph.style.display = 'none';
  };
  reader.readAsDataURL(input.files[0]);
}

function getKatEmoji(kat) {
  var map={sayur:'🥦',buah:'🍎',daging:'🥩',ikan:'🐟',bumbu:'🌶️',sembako:'🛒',minuman:'🥛',jajanan:'🍡',kebersihan:'🧹',kesehatan:'💊'};
  return map[kat]||'📦';
}

function switchPesananTab(el, status) {
  document.querySelectorAll('#s-pesanan-masuk .notif-tab').forEach(function(t){t.classList.remove('active');});
  el.classList.add('active');
  document.querySelectorAll('.pm-card').forEach(function(c){
    c.style.display = (status==='semua'||c.dataset.status===status) ? '' : 'none';
  });
}

/* ── AKUN RENDER ──────────────────────────── */
function renderAkun() {
  var nm = document.getElementById('akun-name-el');
  var em = document.getElementById('akun-email-el');
  if (nm) nm.textContent = userProfile.nama || userName;
  if (em) em.textContent = userProfile.email || userEmail;
  // Avatar
  if (userProfile.avatar) {
    var av = document.querySelector('.akun-av');
    if (av && !av.querySelector('img')) {
      av.innerHTML = '<img src="' + userProfile.avatar + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">';
    }
  }
  // Role badge & switch button
  var badge = document.getElementById('akun-role-badge');
  var switchBtn = document.getElementById('akun-switch-btn');
  var menuPembeli = document.getElementById('akun-menu-pembeli');
  var menuPenjual = document.getElementById('akun-menu-penjual');
  if (badge) {
    badge.textContent = userRole === 'penjual' ? '🏪 Penjual' : '👤 Pembeli';
    badge.className = 'akun-role-badge' + (userRole === 'penjual' ? ' penjual' : '');
  }
  if (switchBtn) switchBtn.textContent = userRole === 'penjual' ? 'Ganti ke Mode Pembeli 👤' : 'Ganti ke Mode Penjual 🏪';
  if (menuPembeli) menuPembeli.style.display = userRole === 'pembeli' ? '' : 'none';
  if (menuPenjual) menuPenjual.style.display = userRole === 'penjual' ? '' : 'none';
}

/* ── KATEGORI TOGGLE (home) ───────────────── */
function toggleKatSemua() {
  katExpanded = !katExpanded;
  var grid = document.getElementById('home-kat-grid');
  var btn = document.getElementById('kat-semua-btn');
  var hidden = grid ? grid.querySelectorAll('.kat-hidden, .kat-reveal') : [];
  var allHidden = grid ? grid.querySelectorAll('[data-extra="1"]') : [];
  // on first expand, the extra cells have kat-hidden; after close they keep kat-hidden
  var extras = grid ? Array.from(grid.querySelectorAll('.kat-cell[data-extra]')) : [];
  extras.forEach(function(el, i) {
    if (katExpanded) {
      el.classList.remove('kat-hidden'); el.classList.add('kat-reveal');
      el.style.animationDelay = (0.05 * i) + 's';
    } else {
      el.classList.add('kat-hidden'); el.classList.remove('kat-reveal');
    }
  });
  var icon = document.getElementById('kat-semua-icon');
  var nameEl = btn ? btn.querySelector('.kat-name') : null;
  if (icon) icon.textContent = katExpanded ? '⊖' : '⊕';
  if (nameEl) nameEl.textContent = katExpanded ? 'Tutup' : 'Semua';
}

/* ── LIHAT SEMUA (katalog) ────────────────── */
function toggleSemua(id, btn) {
  var grid = btn.closest('.scroll-area').querySelector('.prod-grid');
  var extras = grid.querySelectorAll('.prod-extra');
  var isExp = btn.classList.contains('expanded');
  extras.forEach(function(el, i) {
    if (!isExp) { el.classList.add('visible'); el.style.animationDelay = (0.06 * (i+1)) + 's'; }
    else { el.classList.remove('visible'); }
  });
  btn.classList.toggle('expanded', !isExp);
  var lbl = btn.querySelector('span:first-child');
  var map = {buah:'Buah',sayur:'Sayur',daging:'Daging',bumbu:'Bumbu',sembako:'Sembako',ikan:'Ikan & Seafood',minuman:'Minuman',jajanan:'Jajanan',kebersihan:'Kebersihan',kesehatan:'Kesehatan'};
  if (lbl) lbl.textContent = isExp ? 'Lihat Semua ' + (map[id] || id) : 'Tampilkan Lebih Sedikit';
  if (isExp) btn.closest('.scroll-area').scrollTo({top:0,behavior:'smooth'});
}

/* ── CHAT ─────────────────────────────────── */
function openChat(from) { chatFrom = from || 's-pesanan'; goTo('s-chat'); }
function sendChatMsg() {
  var inp = document.getElementById('chat-input');
  var txt = inp ? inp.value.trim() : ''; if (!txt) return;
  var list = document.getElementById('chat-msg-list');
  var row = document.createElement('div'); row.className = 'msg-row me';
  row.innerHTML = '<div class="msg-bubble me">' + txt + '</div>';
  list.appendChild(row); inp.value = ''; list.scrollTop = list.scrollHeight;
  var replies = ['Baik kak, siap! 👍','Ok, pesanan segera diantarkan 🛵','Terima kasih kak! 🙏','Oke siap!','Sudah saya catat kak 📝'];
  setTimeout(function() {
    var rrow = document.createElement('div'); rrow.className = 'msg-row them';
    rrow.innerHTML = '<div class="msg-av">👤</div><div class="msg-bubble them">' + replies[Math.floor(Math.random()*replies.length)] + '</div>';
    list.appendChild(rrow); list.scrollTop = list.scrollHeight;
  }, 1000);
}

/* ── IMAGE UPLOAD ─────────────────────────── */
function triggerImgUpload(input) { input.click(); }
function handleImgUpload(input, targetId) {
  var file = input.files[0]; if (!file) return;
  var reader = new FileReader();
  reader.onload = function(e) {
    var target = document.getElementById(targetId);
    if (!target) return;
    var existing = target.querySelector('.prod-img-real,.kat-hero-img');
    if (existing) existing.remove();
    var img = document.createElement('img');
    img.src = e.target.result;
    img.className = target.classList.contains('prod-img-wrap') ? 'prod-img-real' : 'kat-hero-img';
    target.appendChild(img);
    var em = target.querySelector('.prod-img-em');
    if (em) em.style.display = 'none';
    var heroLeft = target.querySelector('.kat-hero-left');
    if (heroLeft) heroLeft.style.opacity = '0';
    var heroRight = target.querySelector('.kat-hero-right');
    if (heroRight) heroRight.style.opacity = '0';
  };
  reader.readAsDataURL(file);
}
function handleAvatarUpload(input) {
  var file = input.files[0]; if (!file) return;
  var reader = new FileReader();
  reader.onload = function(e) {
    var av = document.querySelector('.akun-av');
    if (!av) return;
    var existing = av.querySelector('.akun-av-img'); if (existing) existing.remove();
    var img = document.createElement('img'); img.src = e.target.result; img.className = 'akun-av-img';
    av.insertBefore(img, av.firstChild);
    var em = av.querySelector('span'); if (em) em.style.display = 'none';
  };
  reader.readAsDataURL(file);
}

/* ── STATUS BAR ───────────────────────────── */
function updateClock() {
  var now = new Date();
  var t = now.getHours().toString().padStart(2,'0') + ':' + now.getMinutes().toString().padStart(2,'0');
  var el = document.getElementById('sb-clock'); if (el) el.textContent = t;
}
function updateBattery() {
  var started = window._t0 || (window._t0 = Date.now());
  var mins = (Date.now() - started) / 60000;
  var pct = Math.max(10, 72 - Math.floor(mins / 2));
  var fill = document.getElementById('sb-bat-fill');
  var pctEl = document.getElementById('sb-bat-pct');
  if (fill) {
    fill.style.width = pct + '%';
    fill.className = 'sb-bat-fill' + (pct < 20 ? ' low' : '');
  }
  if (pctEl) pctEl.textContent = pct + '%';
}

/* ── AKUN SUB-SCREENS ────────────────────── */

// Profile state
var userProfile = {
  nama: 'Pengguna', email: 'user@blanja.id', hp: '+62 812 3456 7890',
  gender: 'Laki-laki', dob: '', bio: '', avatar: null
};
var appRating = 0;

function renderEditProfil() {
  var n = document.getElementById('ep-nama'); if (n) n.value = userProfile.nama;
  var e = document.getElementById('ep-email'); if (e) e.value = userProfile.email;
  var h = document.getElementById('ep-hp'); if (h) h.value = userProfile.hp;
  var d = document.getElementById('ep-dob'); if (d) d.value = userProfile.dob;
  var b = document.getElementById('ep-bio'); if (b) b.value = userProfile.bio;
  if (userProfile.avatar) {
    var img = document.getElementById('ep-av-img');
    if (img) { img.src = userProfile.avatar; img.style.display = ''; }
    var em = document.getElementById('ep-av-em');
    if (em) em.style.display = 'none';
  }
  // Set gender buttons
  document.querySelectorAll('#s-edit-profil .type-btn').forEach(function(btn) {
    btn.classList.toggle('active', btn.textContent.includes(userProfile.gender));
  });
}

function handleEpAvatar(input) {
  if (!input.files || !input.files[0]) return;
  var reader = new FileReader();
  reader.onload = function(e) {
    userProfile.avatar = e.target.result;
    var img = document.getElementById('ep-av-img');
    if (img) { img.src = e.target.result; img.style.display = ''; }
    var em = document.getElementById('ep-av-em');
    if (em) em.style.display = 'none';
    // Update akun header avatar too
    var av = document.querySelector('.akun-av');
    if (av) av.innerHTML = '<img src="' + e.target.result + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">';
  };
  reader.readAsDataURL(input.files[0]);
}

function saveEditProfil() {
  var n = document.getElementById('ep-nama');
  if (n && !n.value.trim()) {
    var err = document.getElementById('ep-nama-err');
    if (err) { err.textContent = 'Nama tidak boleh kosong'; }
    n.classList.add('input-error');
    setTimeout(function() { n.classList.remove('input-error'); if(err) err.textContent=''; }, 2500);
    return;
  }
  userProfile.nama = (n && n.value.trim()) || userProfile.nama;
  var em = document.getElementById('ep-email'); if (em) userProfile.email = em.value.trim() || userProfile.email;
  var hp = document.getElementById('ep-hp'); if (hp) userProfile.hp = hp.value.trim() || userProfile.hp;
  var dob = document.getElementById('ep-dob'); if (dob) userProfile.dob = dob.value;
  var bio = document.getElementById('ep-bio'); if (bio) userProfile.bio = bio.value;
  var gBtn = document.querySelector('#s-edit-profil .type-btn.active');
  if (gBtn) userProfile.gender = gBtn.textContent.includes('Laki') ? 'Laki-laki' : 'Perempuan';
  userName = userProfile.nama; userEmail = userProfile.email;
  renderAkun();
  showToast('✅ Profil berhasil disimpan!');
  setTimeout(function() { goTo('s-akun'); }, 1000);
}

function saveTambahAlamat() {
  showToast('📍 Alamat berhasil disimpan!');
  setTimeout(function() { goTo('s-alamat'); }, 900);
}

// NOTIFIKASI
function switchNotifTab(el, cat) {
  if (!el) return;
  var tabs = document.querySelectorAll('.notif-tab');
  tabs.forEach(function(t) { t.classList.remove('active'); });
  el.classList.add('active');
  var items = document.querySelectorAll('.notif-item');
  items.forEach(function(item) {
    var show = cat === 'semua' || item.dataset.cat === cat;
    item.style.display = show ? 'flex' : 'none';
  });
}

// KEAMANAN
function togglePw(id, btn) {
  var inp = document.getElementById(id);
  if (!inp) return;
  var show = inp.type === 'password';
  inp.type = show ? 'text' : 'password';
  btn.textContent = show ? '🙈' : '👁';
}

function savePassword() {
  var lama = document.getElementById('pw-lama');
  var baru = document.getElementById('pw-baru');
  var konfirm = document.getElementById('pw-konfirm');
  if (!lama || !lama.value) { showToast('⚠️ Masukkan password lama'); return; }
  if (!baru || baru.value.length < 8) { showToast('⚠️ Password baru min. 8 karakter'); return; }
  if (!konfirm || baru.value !== konfirm.value) { showToast('⚠️ Konfirmasi password tidak cocok'); return; }
  if (lama) lama.value = ''; if (baru) baru.value = ''; if (konfirm) konfirm.value = '';
  showToast('🔒 Password berhasil diubah!');
}

// BANTUAN FAQ
function toggleFaq(el) {
  var item = el.closest('.faq-item');
  if (!item) return;
  var ans = item.querySelector('.faq-a');
  var arrow = item.querySelector('.faq-arrow');
  var open = item.classList.toggle('faq-open');
  if (ans) ans.style.display = open ? 'block' : 'none';
  if (arrow) arrow.textContent = open ? '▴' : '▾';
}

// RATING APP
var ratingLabels = ['', '😕 Kurang Memuaskan', '😐 Cukup', '🙂 Lumayan Bagus', '😊 Bagus!', '🤩 Sangat Memuaskan!'];
function setRating(val) {
  appRating = val;
  var stars = document.querySelectorAll('.rating-star');
  stars.forEach(function(s, i) {
    s.classList.toggle('rating-star-active', i < val);
    s.style.transform = i < val ? 'scale(1.2)' : 'scale(1)';
    s.style.filter = i < val ? 'grayscale(0)' : 'grayscale(1) opacity(0.4)';
  });
  var lbl = document.getElementById('rating-label');
  if (lbl) lbl.textContent = ratingLabels[val] || '';
}
function toggleChip(el) { el.classList.toggle('rating-chip-active'); }
function submitRating() {
  if (!appRating) { showToast('⭐ Pilih bintang dulu ya!'); return; }
  showToast('🎉 Terima kasih atas penilaianmu!');
  setTimeout(function() { goTo('s-akun'); }, 1100);
}

// TOAST
function showToast(msg) {
  var t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('toast-show');
  clearTimeout(t._timer);
  t._timer = setTimeout(function() { t.classList.remove('toast-show'); }, 2600);
}

/* ── MITRA SCREEN ─────────────────────────── */
var mitraSearchQuery = '';
function renderMitraScreen() {
  var q = mitraSearchQuery.toLowerCase();
  var filtered = mitraList.filter(function(m) {
    return !q || m.nama.toLowerCase().includes(q) || m.kategori.toLowerCase().includes(q) || m.lokasi.toLowerCase().includes(q);
  });
  var grid = document.getElementById('mitra-grid');
  if (!grid) return;
  if (filtered.length === 0) {
    grid.innerHTML = '<div style="text-align:center;padding:40px 20px;color:var(--ts);font-weight:600;font-size:14px;">🔍<br><br>Mitra tidak ditemukan</div>';
    return;
  }
  grid.innerHTML = filtered.map(function(m, i) {
    return '<div class="mitra-card" style="animation-delay:' + (0.04 * i) + 's" onclick="showMitraDetail(\'' + m.id + '\')">' +
      '<div class="mitra-card-avatar">' + m.em + '</div>' +
      '<div class="mitra-card-body">' +
        '<div class="mitra-card-nama">' + m.nama + '</div>' +
        '<div class="mitra-card-kat">' + m.kategori + '</div>' +
        '<div class="mitra-card-meta">' +
          '<span class="mitra-card-star">⭐ ' + m.rating + '</span>' +
          '<span class="mitra-card-dot"></span>' +
          '<span class="mitra-card-jml">' + m.jml + ' penjualan</span>' +
        '</div>' +
        '<div class="mitra-card-lok">📍 ' + m.lokasi + '</div>' +
      '</div>' +
      '<div class="mitra-card-arr">›</div>' +
    '</div>';
  }).join('');
}
function showMitraDetail(id) {
  var m = mitraList.find(function(x) { return x.id === id; });
  if (!m) return;
  var det = document.getElementById('mitra-detail-content');
  if (!det) return;
  var prodHTML = m.produk.length > 0
    ? m.produk.map(function(p) {
        return '<div class="mitra-det-prod"><span class="mitra-det-prod-em">' + getEmoji(p) + '</span><span class="mitra-det-prod-name">' + p + '</span></div>';
      }).join('')
    : '<div style="color:var(--ts);font-size:13px;padding:8px 0;grid-column:1/-1;">Belum ada produk terdaftar</div>';
  det.innerHTML =
    '<div class="mitra-det-hero"><div class="mitra-det-em">' + m.em + '</div></div>' +
    '<div class="mitra-det-body">' +
      '<div class="mitra-det-nama">' + m.nama + '</div>' +
      '<div class="mitra-det-kat-pill">' + m.kategori + '</div>' +
      '<div class="mitra-det-stats">' +
        '<div class="mitra-det-stat"><div class="mitra-det-stat-val" style="color:#f9a825;">⭐ ' + m.rating + '</div><div class="mitra-det-stat-lbl">Rating</div></div>' +
        '<div class="mitra-det-stat"><div class="mitra-det-stat-val">' + m.jml + '</div><div class="mitra-det-stat-lbl">Penjualan</div></div>' +
        '<div class="mitra-det-stat"><div class="mitra-det-stat-val" style="color:var(--gd);">✓</div><div class="mitra-det-stat-lbl">Terverifikasi</div></div>' +
      '</div>' +
      '<div class="mitra-det-lok-row"><span class="mitra-det-lok-icon">📍</span><span class="mitra-det-lok-txt">' + m.lokasi + '</span></div>' +
      '<div class="mitra-det-section">Produk Dijual</div>' +
      '<div class="mitra-det-prodlist">' + prodHTML + '</div>' +
    '</div>';
  goTo('s-mitra-detail');
}

/* ── INIT ─────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function() {
  updateClock(); updateBattery(); updateCartBadges();
  setInterval(updateClock, 30000); setInterval(updateBattery, 60000);
  var ci = document.getElementById('chat-input');
  if (ci) ci.addEventListener('keydown', function(e) { if (e.key === 'Enter') sendChatMsg(); });
  var ms = document.getElementById('mitra-search-input');
  if (ms) ms.addEventListener('input', function() { mitraSearchQuery = ms.value; renderMitraScreen(); });

  // Home search bar — go to kategori & filter
  var homeSearch = document.querySelector('#s-home .search-box');
  if (homeSearch) homeSearch.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && homeSearch.value.trim()) goTo('s-kategori');
  });
  document.querySelectorAll('.kat-search-input').forEach(function(inp) {
    inp.addEventListener('input', function() {
      var q = inp.value.toLowerCase().trim();
      var screen = inp.closest('.screen');
      if (!screen) return;
      var cards = screen.querySelectorAll('.prod-card');
      cards.forEach(function(card) {
        var name = (card.querySelector('.prod-name') || {}).textContent || '';
        var mitra = (card.querySelector('.prod-mitra-badge-txt') || {}).textContent || '';
        var match = !q || name.toLowerCase().includes(q) || mitra.toLowerCase().includes(q);
        card.style.display = match ? '' : 'none';
      });
      // Show all extras when searching
      if (q) {
        screen.querySelectorAll('.prod-extra').forEach(function(c) {
          var name = (c.querySelector('.prod-name') || {}).textContent || '';
          var mitra = (c.querySelector('.prod-mitra-badge-txt') || {}).textContent || '';
          if (name.toLowerCase().includes(q) || mitra.toLowerCase().includes(q)) c.style.display = '';
        });
      }
    });
  });
  goTo('s-ob1');
  // Inject mitra badges on all prod-cards
  document.querySelectorAll('.prod-card').forEach(function(card) {
    var nameEl = card.querySelector('.prod-name');
    if (!nameEl) return;
    var name = nameEl.textContent.trim();
    var mitra = getMitraByProduk(name);
    if (!mitra) return;
    var info = card.querySelector('.prod-info');
    if (!info) return;
    // Build badge
    var badge = document.createElement('div');
    badge.className = 'prod-mitra-badge';
    badge.innerHTML = '<span class="prod-mitra-badge-em">' + mitra.em + '</span><span class="prod-mitra-badge-txt">' + mitra.nama + '</span>';
    // Insert before the bottom-row (price+add)
    var bottomRow = info.querySelector('.prod-bottom-row');
    if (bottomRow) info.insertBefore(badge, bottomRow);
    else info.appendChild(badge);
  });
});