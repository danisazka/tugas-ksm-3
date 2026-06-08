let dataTransaksi = JSON.parse(localStorage.getItem("transaksi")) || [];

tampilkanSemua();

document.getElementById("btn-tambah").addEventListener("click", function() {
    let tanggal = document.getElementById("input-tanggal").value;
    let judul = document.getElementById("input-judul").value;
    let tipe = document.getElementById("input-tipe").value;
    let nominal = document.getElementById("input-nominal").value;

    if (tanggal === "" || judul === "" || nominal === "") {
        alert("Semua kolom harus diisi dulu!");
        return;
    }

    if (nominal <= 0) {
        alert("Nominal harus lebih dari 0!");
        return;
    }

    let transaksiBar = {
        id: Date.now(),
        tanggal: tanggal,
        judul: judul,
        tipe: tipe,
        nominal: parseInt(nominal)
    };

    dataTransaksi.push(transaksiBar);

    localStorage.setItem("transaksi", JSON.stringify(dataTransaksi));

    document.getElementById("input-tanggal").value = "";
    document.getElementById("input-judul").value = "";
    document.getElementById("input-nominal").value = "";

    tampilkanSemua();
});

function tampilkanSemua() {
    let container = document.getElementById("list-transaksi");
    container.innerHTML = "";

    if (dataTransaksi.length === 0) {
        container.innerHTML = '<p class="kosong">Belum ada transaksi.</p>';
    } else {
        for (let i = 0; i < dataTransaksi.length; i++) {
            let t = dataTransaksi[i];

            let card = document.createElement("div");
            card.classList.add("card");
            card.classList.add(t.tipe);

            let tanda = "";
            if (t.tipe === "pemasukan") {
                tanda = "+";
            } else {
                tanda = "-";
            }

            card.innerHTML = `
                <div class="card-info">
                    <h4>${t.judul}</h4>
                    <p>${t.tanggal} &middot; ${t.tipe}</p>
                </div>
                <div style="display:flex; align-items:center; gap:10px;">
                    <span class="card-nominal ${t.tipe}">${tanda} Rp ${t.nominal.toLocaleString("id-ID")}</span>
                    <button class="btn-hapus" onclick="hapusTransaksi(${t.id})">Hapus</button>
                </div>
            `;

            container.appendChild(card);
        }
    }

    updateSummary();
}

function hapusTransaksi(id) {
    dataTransaksi = dataTransaksi.filter(function(t) {
        return t.id !== id;
    });

    localStorage.setItem("transaksi", JSON.stringify(dataTransaksi));

    tampilkanSemua();
}

function updateSummary() {
    let totalMasuk = 0;
    let totalKeluar = 0;

    for (let i = 0; i < dataTransaksi.length; i++) {
        if (dataTransaksi[i].tipe === "pemasukan") {
            totalMasuk += dataTransaksi[i].nominal;
        } else {
            totalKeluar += dataTransaksi[i].nominal;
        }
    }

    let saldo = totalMasuk - totalKeluar;

    document.getElementById("total-saldo").textContent = "Rp " + saldo.toLocaleString("id-ID");
    document.getElementById("total-pemasukan").textContent = "Rp " + totalMasuk.toLocaleString("id-ID");
    document.getElementById("total-pengeluaran").textContent = "Rp " + totalKeluar.toLocaleString("id-ID");

    if (saldo < 0) {
        document.getElementById("total-saldo").style.color = "red";
    } else {
        document.getElementById("total-saldo").style.color = "#333";
    }
}
