// cek login
let userLogin = JSON.parse(localStorage.getItem("userLogin"))

if(!userLogin){
    alert("Silakan login terlebih dahulu")
    window.location.href = "../login.html"
}

// tampilkan nama user
document.getElementById("welcome").innerHTML =
"Selamat datang, " + userLogin.username

// key pesanan per akun
let keyPesanan = "pesanan_" + userLogin.email

// fungsi pesan
function pesan(nama, harga){

    let qty = prompt(
    `Pesanan: ${nama}\nHarga: Rp ${harga}\n\nMasukkan jumlah (qty):`
    )

    let meja = prompt(
    "Masukkan no meja:"
    )

    if(qty === null) return

    qty = parseInt(qty)

    if(isNaN(qty) || qty <= 0){
        alert("Qty tidak valid")
        return
    }

    if(meja === null) return

    meja = parseInt(meja)

    if(isNaN(meja) || meja <= 0){
        alert("Meja tidak valid")
        return
    }

    let total = qty * harga

    alert(
    `Pesanan Berhasil!\n\nMenu: ${nama}\nHarga: Rp ${harga}\nQty: ${qty}\nMeja: ${meja}\nTotal: Rp ${total}`
    )

    // ambil data pesanan
    let pesanan = JSON.parse(localStorage.getItem(keyPesanan)) || []

    // simpan data
    pesanan.push({
        nama: nama,
        harga: harga,
        qty: qty,
        meja: meja,
        total: total
    })

    // simpan ulang
    localStorage.setItem(keyPesanan, JSON.stringify(pesanan))

    // pindah halaman
    window.location.href = "pesanan.html"
}

// logout
function logout(){
    localStorage.removeItem("userLogin")
    alert("Anda berhasil logout")
    window.location.href = "../login.html"
}