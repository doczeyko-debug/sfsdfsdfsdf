const fetch = require('node-fetch') || require('node-global-fetch');
const url = "http://216.173.77.115:30120/gl_store_api/redeem";
const token = "GL_RP_Secure_Key_8492_XyZ!";

const testOrder = {
    token: token,
    id: "test_order_" + Date.now(),
    user: {
        name: "Test User",
        license: "license:test_migue_debug", // Identificador de prueba
        steamHex: "steam:110000100000000"
    },
    items: [
        { name: "Pack de 500 Coins", amount_coins: 500, price: 25.00 }
    ],
    total: 25.00
};

console.log("🚀 Enviando prueba de 500 Coins al servidor...");

fetch(url, {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
    },
    body: JSON.stringify(testOrder)
})
.then(async r => {
    const text = await r.text();
    console.log("✅ Servidor respondió con Status:", r.status);
    console.log("📄 Cuerpo de respuesta:", text);
})
.catch(e => {
    console.log("❌ Error de conexión:", e.message);
    console.log("💡 Asegúrate de que el servidor FiveM esté encendido y tenga el recurso 'gl_store_api' iniciado.");
});
