function kirimData() {
    const nama = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const pesan = document.getElementById("message").value;
    const output = document.getElementById("output");

    // Validasi input
    if(nama.length < 3) {
        alert("Nama minimal 3 huruf, jangan pelit amat ketik nama!");
        return;
    }

    if(!validateEmail(email)) {
        alert("Email lu ga valid, Bos. Cek lagi deh.");
        return;
    }

    if(pesan.trim() === "") {
        alert("Isi pesannya juga dong, mau ngirim apa kalo kosong?");
        return;
    }

    // Tampilkan output interaktif
    output.textContent = `Halo ${nama}, pesan lu udah meluncur ke antah berantah!`;
    output.style.color = "green";
    output.style.fontWeight = "bold";

    // Reset warna setelah 5 detik
    setTimeout(() => {
        output.style.color = "";
        output.style.fontWeight = "";
    }, 5000);

    // Reset input
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";

    console.log(`Data berhasil dikirim oleh: ${nama}`);
}

function validateEmail(email) {
    return email.includes("@") && email.includes(".");
}