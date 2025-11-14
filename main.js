const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  win.loadFile("index.html");
  // win.removeMenu(); // descomente se quiser modo quiosque
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// ====== LER PRODUTOS ======
ipcMain.handle("get-products", async () => {
  const dataPath = path.join(__dirname, "products.json");
  const data = fs.readFileSync(dataPath, "utf-8");
  return JSON.parse(data);
});
