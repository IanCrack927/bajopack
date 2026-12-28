// Archivo: kubejs/client_scripts/gta_ready.js
let gtaReadySent = false

ClientEvents.loggedIn(event => {
  gtaReadySent = false
})

ClientEvents.tick(event => {
  // Se ejecuta solo cuando el cliente ya salió de "Cargando terreno" y tiene pantalla/mundo activo
  if (!gtaReadySent && event.player && Client.screen === null) {
    gtaReadySent = true
    event.player.sendData('gta_client_ready', {})
  }
})