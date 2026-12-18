const { app, BrowserWindow, Menu, shell } = require('electron');
function createWindow() {
  const w = new BrowserWindow({ width: 1280, height: 800, title: 'VINAYAGA TRADERS Billing', autoHideMenuBar: true });
  Menu.setApplicationMenu(null);
  w.webContents.setWindowOpenHandler(({ url }) => { if (/^https:\/\/wa\.me\//.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  w.loadFile('index.html');
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());