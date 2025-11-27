const apiUrl = "https://jsonplaceholder.typicode.com/users";
const userGrid = document.getElementById("user-grid");

// Verileri çekiyoruz
async function kullanicilariGetir() {
    try {
        const response = await fetch(apiUrl);
        const users = await response.json();
        
        // Her kullanıcı için kart oluşturuyoruz
        users.forEach(user => {
            kartOlustur(user);
        });

    } catch (error) {
        console.log("Hata var:", error);
    }
}

function kartOlustur(user) {
    // Bootstrap kolon yapısı (div oluşturuyoruz)
    const div = document.createElement("div");
    div.className = "col-lg-4 col-md-6";

    // Kartın HTML içeriği
    div.innerHTML = `
        <div class="custom-card">
            <div class="card-header-custom">
                <div class="user-avatar"><i class="fa-solid fa-user"></i></div>
                <h4>${user.name}</h4>
                <small>@${user.username}</small>
            </div>

            <div class="action-buttons">
                <button class="icon-btn active" onclick="tabDegistir(this, 'iletisim-${user.id}')">
                    <i class="fa-solid fa-phone"></i>
                </button>
                <button class="icon-btn" onclick="tabDegistir(this, 'adres-${user.id}')">
                    <i class="fa-solid fa-location-dot"></i>
                </button>
                <button class="icon-btn" onclick="tabDegistir(this, 'sirket-${user.id}')">
                    <i class="fa-solid fa-building"></i>
                </button>
            </div>

            <div class="info-content">
                
                <div id="iletisim-${user.id}" class="info-tab show">
                    <p><span class="info-label">Email:</span> ${user.email}</p>
                    <p><span class="info-label">Tel:</span> ${user.phone}</p>
                    <p><span class="info-label">Web:</span> ${user.website}</p>
                </div>

                <div id="adres-${user.id}" class="info-tab">
                    <p><span class="info-label">Şehir:</span> ${user.address.city}</p>
                    <p><span class="info-label">Cadde:</span> ${user.address.street}</p>
                    <p><span class="info-label">Posta Kodu:</span> ${user.address.zipcode}</p>
                </div>

                <div id="sirket-${user.id}" class="info-tab">
                    <p><span class="info-label">Firma:</span> ${user.company.name}</p>
                    <p>"${user.company.catchPhrase}"</p>
                    <p>${user.company.bs}</p>
                </div>

            </div>

            <a href="posts.html?userId=${user.id}" class="go-posts-btn">
                Postları Gör <i class="fa-solid fa-arrow-right"></i>
            </a>
        </div>
    `;

    userGrid.appendChild(div);
}

// Sekmeleri değiştiren fonksiyon
function tabDegistir(tiklananButon, acilacakId) {
    
    // 1. Önce butona ulaşmam lazım. Butonun içinde olduğu divi buluyorum.
    // parentNode bir üstteki elemanı seçer.
    // Buton -> div(action-buttons) -> div(custom-card)
    const butonKutusu = tiklananButon.parentNode;
    const kartKutusu = butonKutusu.parentNode;

    // 2. O karttaki tüm butonların rengini normale çevirelim
    // children özelliği o divin içindeki elemanları verir
    const butonlar = butonKutusu.children;
    for (let i = 0; i < butonlar.length; i++) {
        butonlar[i].classList.remove("active");
    }

    
    tiklananButon.classList.add("active");

    // 3. Şimdi içerikleri gizlemem lazım
    // info-content divini bulmam lazım, o da kartın içinde
    // querySelector o kartın içine bakar sadece
    const icerikKutulari = kartKutusu.querySelectorAll(".info-tab");
    
    // Hepsinden show sınıfını siliyorum
    icerikKutulari.forEach(kutu => {
        kutu.classList.remove("show");
    });

    // 4. Son olarak istenen id'li kutuyu açıyorum
    const acilacakKutu = document.getElementById(acilacakId);
    acilacakKutu.classList.add("show");
}

// Sayfa açılınca başlat
kullanicilariGetir();