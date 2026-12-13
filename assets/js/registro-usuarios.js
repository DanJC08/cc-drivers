import { initializeApp } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, updateProfile, sendEmailVerification } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";

const firebaseConfig={apiKey:"AIzaSyChsXZQJMSSU2iYm2WgbQUO_dnzNPzT3kI",authDomain:"cc-drivers.firebaseapp.com",projectId:"cc-drivers",storageBucket:"cc-drivers.firebasestorage.app",messagingSenderId:"1052687152920",appId:"1:1052687152920:web:3b0f29e77fc51f4162d06d"};
const app=initializeApp(firebaseConfig);
const auth=getAuth(app); const db=getFirestore(app);

document.getElementById('btn').onclick=async()=>{
  const nombre=document.getElementById('nombre').value.trim();
  const telefono=document.getElementById('telefono').value.trim();
  const correo=document.getElementById('correo').value.trim();
  const pass=document.getElementById('pass').value.trim();
  const chkPriv=document.getElementById('chkPriv');
  if(!nombre||!telefono||!correo||!pass) return alert("Llena todo");
  if(pass.length < 6) return alert("La contraseña debe tener mínimo 6 caracteres");
  if(!chkPriv.checked) return alert("Debes aceptar el Aviso de Privacidad");
  try{
    const cred=await createUserWithEmailAndPassword(auth, correo, pass);
    await updateProfile(cred.user, {displayName:nombre});
    await setDoc(doc(db,"usuarios",cred.user.uid),{
      nombre, telefono, correo, fotoURL:"",
      uid:cred.user.uid, estado:"activo",
      aceptoPrivacidad: true,
      privacidadFecha: new Date().toISOString(),
      creado:new Date().toISOString()
    });
    await sendEmailVerification(cred.user);
    document.getElementById('msg').innerHTML="<b style='color:green'>✅ Cuenta creada. Te mandamos un correo para verificar tu cuenta. Revisa tu bandeja o spam.</b>";
    setTimeout(()=> window.location.href="clientes-app.html", 2500);
  }catch(e){ alert(e.message); }
};