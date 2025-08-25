// Firebase importi
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-analytics.js";

// Firebase config tvoj
const firebaseConfig = {
  apiKey: "AIzaSyAqiYO1otif886b46EVAH9dj0z9Bo0t-zw",
  authDomain: "aplikacija-8c499.firebaseapp.com",
  projectId: "aplikacija-8c499",
  storageBucket: "aplikacija-8c499.firebasestorage.app",
  messagingSenderId: "985981774271",
  appId: "1:985981774271:web:e8f8026be04d25b448990a",
  measurementId: "G-4NXJL9DK92"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

// Login podaci
const USERNAME = "adis";
const PASSWORD = "vanoss22";

window.login = async function() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  if(user === USERNAME && pass === PASSWORD){
    document.getElementById("login").style.display = "none";
    document.getElementById("app").style.display = "block";
    ucitajKorisnike();
  } else {
    document.getElementById("loginError").innerText = "Pogrešno korisničko ime ili lozinka!";
  }
}

// Dodavanje korisnika
window.dodajKorisnika = async function() {
  let korisnik = {
    imePrezime: document.getElementById("imePrezime").value,
    datum: document.getElementById("datum").value,
    grad: document.getElementById("grad").value,
    jmb: document.getElementById("jmb").value,
    ao: document.getElementById("ao").value,
    ijm: document.getElementById("ijm").value,
    serijski: document.getElementById("serijski").value,
    kodRadnika: document.getElementById("kodRadnika").value,
    vrijemeUnosa: new Date().toLocaleTimeString("bs-BA",{hour:'2-digit',minute:'2-digit',second:'2-digit'})
  };

  if(Object.values(korisnik).some(v => !v)){
    alert("Popuni sva polja!");
    return;
  }

  try{
    await addDoc(collection(db,"korisnici"), korisnik);
    ucitajKorisnike();
    document.querySelectorAll("#app input").forEach(el=>el.value="");
  }catch(e){
    console.error("Greška pri dodavanju:", e);
  }
}

// Učitavanje korisnika
async function ucitajKorisnike(){
  const container = document.getElementById("korisniciContainer");
  container.innerHTML = "";

  const querySnapshot = await getDocs(collection(db,"korisnici"));
  if(querySnapshot.empty){
    container.innerHTML = "<p>Nema unesenih korisnika.</p>";
  }
  querySnapshot.forEach((docSnap)=>{
    let k = docSnap.data();
    let card = document.createElement("div");
    card.className = "korisnik-card";
    card.innerHTML = `
      <h4>${k.imePrezime}</h4>
      <p><b>Datum rođenja:</b> ${k.datum}</p>
      <p><b>Grad:</b> ${k.grad}</p>
      <p><b>JMB:</b> ${k.jmb}</p>
      <p><b>AO:</b> ${k.ao}</p>
      <p><b>IJM:</b> ${k.ijm}</p>
      <p><b>Serijski broj:</b> ${k.serijski}</p>
      <p><b>Kod radnika:</b> ${k.kodRadnika}</p>
      <p class="vrijeme">Uneseno: ${k.vrijemeUnosa}</p>
      <button onclick="urediKorisnika('${docSnap.id}')">Uredi</button>
      <button onclick="obrisiKorisnika('${docSnap.id}')">Obriši</button>
    `;
    container.appendChild(card);
  });
}

// Brisanje
window.obrisiKorisnika = async function(id){
  if(confirm("Da li ste sigurni da želite obrisati ovog korisnika?")){
    await deleteDoc(doc(db,"korisnici",id));
    ucitajKorisnike();
  }
}

// Uređivanje
window.urediKorisnika = async function(id){
  const docRef = doc(db,"korisnici",id);
  const noviImePrezime = prompt("Unesi novo ime i prezime:");
  if(noviImePrezime){
    await updateDoc(docRef,{imePrezime:noviImePrezime});
    ucitajKorisnike();
  }
}