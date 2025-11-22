import { app as o, BrowserWindow as s, ipcMain as n } from "electron";
import i from "path";
import { fileURLToPath as l } from "url";
const d = l(import.meta.url), a = i.dirname(d);
process.env.DIST = i.join(a, "../dist");
process.env.VITE_PUBLIC = o.isPackaged ? process.env.DIST : i.join(a, "../public");
let e = null;
const r = process.env.VITE_DEV_SERVER_URL;
function t() {
  e = new s({
    width: 1200,
    height: 800,
    frame: !1,
    // 无边框模式
    backgroundColor: "#1e1e1e",
    webPreferences: {
      preload: i.join(a, "preload.js"),
      nodeIntegration: !0,
      contextIsolation: !1
    }
  }), r ? e.loadURL(r) : e.loadFile(i.join(process.env.DIST, "index.html"));
}
o.on("window-all-closed", () => {
  process.platform !== "darwin" && o.quit();
});
o.on("activate", () => {
  s.getAllWindows().length === 0 && t();
});
o.whenReady().then(() => {
  t(), n.on("window-min", () => e.minimize()), n.on("window-max", () => {
    e.isMaximized() ? e.unmaximize() : e.maximize();
  }), n.on("window-close", () => e.close());
});
