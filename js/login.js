const form = document.getElementById("formlogin")

form.addEventListener("submit", login)

function login(event){

    event.preventDefault()

    let ponsel = document.getElementById("ponsel").value.trim()
    let password = document.getElementById("password").value.trim()

    // validasi kosong
    if(!ponsel || !password){
        alert("Harus di isi semua")
        return
    }

    // ambil akun dari localStorage
    let akun = JSON.parse(localStorage.getItem("akun")) || []

    // cari user
    let user = akun.find(u =>
        u.ponsel === ponsel &&
        u.password === password
    )

    // kalau user tidak ada
    if(!user){
        alert("Nomor atau password salah")
        return
    }

    // simpan session login
    localStorage.setItem("userLogin", JSON.stringify(user))

    alert("Login berhasil")

    // pindah dashboard
    window.location.href = "user/dashboard.html"
}