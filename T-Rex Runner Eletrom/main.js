const { app, BrowserWindow } = require('electron');
const path = require('path'); // <--- Necesario para que Electron encuentre el icono

function createWindow () {
  const win = new BrowserWindow({
    // Configuraciones de tamaño y estado
    width: 1200, 
    height: 800,
    fullscreen: true,    // ¡BOOM! Inicia a pantalla completa
    resizable: true,     // ¡Libertad! Ya puedes estirar la ventana si sales de Fullscreen
    maximizable: true,     // Habilita el botón de maximizar
    minimizable: true,     // Habilita el botón de minimizar
    autoHideMenuBar: true, // Esconde la barra de "File, Edit, etc" para que no moleste
    autoHideMenuBar: true,
    
    icon: path.join(__dirname, 'icon.ico'), // <--- Aquí le ponemos tu icono personalizado
    
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  win.loadFile('index.html');
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})