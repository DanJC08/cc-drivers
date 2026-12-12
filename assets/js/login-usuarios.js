import { initializeApp } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, sendPasswordResetEmail, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";

const firebaseConfig={apiKey:"AIzaSyChsXZQJMSSU2iYm2WgbQUO_dnzNPzT3kI",authDomain:"cc-drivers.firebaseapp.com",projectId:"cc-drivers",storageBucket:"cc-drivers.firebasestorage.app",messagingSenderId:"1052687152920",appId:"1:1052687152920:web:3b0f29e77fc51f4162d06d"};
const app=initializeApp(firebaseConfig);
const auth=getAuth(app);

// Si ya está logueado, mándalo directo a la app
onAuthStateChanged(auth, (user)=>{
  if(user){
    window.location.href="clientes-app.html";
  }
});

document.getElementById('btn').onclick=async()=>{
  const correo=document.getElementById('correo').value.trim();
  const pass=document.getElementById('pass').value.trim();
  if(!correo||!pass) return alert("Llena correo y contraseña");
  try{
    await signInWithEmailAndPassword(auth, correo, pass);
    document.getElementById('msg').innerHTML="<b style='color:green'>✅ Entrando...</b>";
    setTimeout(()=> window.location.href="clientes-app.html", 800);
  }catch(e){ alert("Correo o contraseña incorrectos"); }
};

document.getElementById('btnOlvido').onclick=async()=>{
  const correo=document.getElementById('correo').value.trim();
  if(!correo) return alert("Primero escribe tu correo arriba");
  try{
    await sendPasswordResetEmail(auth, correo);
    alert("Te mandamos un correo para cambiar tu contraseña. Revisa tu bandeja o spam.");
  }catch(e){ alert(e.message); }
};