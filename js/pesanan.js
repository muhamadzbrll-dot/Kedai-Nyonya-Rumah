// cek login
let userLogin = JSON.parse(localStorage.getItem("userLogin"))

if(!userLogin){
    alert("Silakan login terlebih dahulu")
    window.location.href = "../login.html"
}

// key pesanan per akun
let keyPesanan = "pesanan_" + userLogin.email

// ambil data pesanan
let pesanan = JSON.parse(localStorage.getItem(keyPesanan)) || []

// ambil tbody
let tabel = document.getElementById("tabelPesanan")

// tampilkan data
if(pesanan.length === 0){

    tabel.innerHTML = `
    <tr>
        <td colspan="6">
            Belum ada pesanan
        </td>
    </tr>
    `

}else{

    let no = 1

    pesanan.forEach(function(item){

        tabel.innerHTML += `
        <tr>
            <td>${no++}</td>
            <td>${item.nama}</td>
            <td>Rp ${item.harga}</td>
            <td>${item.qty}</td>
            <td>${item.meja}</td>
            <td>Rp ${item.total}</td>
        </tr>
        `
    })

}

// checkout
function selesaikan(){

    if(pesanan.length === 0){
        alert("Pesanan masih kosong")
        return
    }

    alert("Pesanan berhasil di checkout")

    // hapus pesanan
    localStorage.removeItem(keyPesanan)

    // reload halaman
    location.reload()
}

// logout
function logout(){

    localStorage.removeItem("userLogin")

    alert("Anda berhasil logout")

    window.location.href = "../login.html"
}