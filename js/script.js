// Configuração do Firebase

const FirebaseConfig = {
    apiKey: "AIzaSyBOyZv0ND_rianGdSY1yuaMXKhY_h8bHCk",
    authDomain: "projeto1-iot.firebaseapp.com",
    databaseURL: "https://projeto1-iot-default-rtdb.firebaseio.com",
    projectId: "projeto1-iot",
    storageBucket: "projeto1-iot.firebasestorage.app",
    messagingSenderId: "239974097769",
    appId: "1:239974097769:web:6e3289f79198c0856293f8",
    measurementId: "G-V6KQQYMBQZ"
};

// Inicializa Firebase
FirebaseConfig.initializeApp(FirebaseConfig);

const database = FirebaseConfig.database();

//Referencia do LED
const ledRef = database.ref("iot/dispositivos/esp32_01/leds/led1/status");

//Botão Ligar
document.getElementById("ligar").addEventListener("click", function () {
    ledRef.set(true);
})

//Botão Desligar
document.getElementById("ligar").addEventListener("click", function () {
    ledRef.set(false);
})

ledRef.on("value", function(snapshot) {
    let estado = snapshot.val();

    if (estado === true) {
        document.getElementById("status").innerHTML = "Status: LED Ligado";
        document.getElementById("status").style.color = "green";
    } 
    
    else {
        document.getElementById("status").innerHTML = "Status: LED Desligado";
        document.getElementById("status").style.color = "red";
    }
})