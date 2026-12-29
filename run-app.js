const { spawn } = require("child_process");
const path = require("path");

console.log("==================================================");
console.log("🎓 Launching Student Expense Tracker (MERN Stack)");
console.log("==================================================");

// 1. Start Backend
const backend = spawn("node", ["server.js"], {
  cwd: path.join(__dirname, "backend"),
  stdio: "inherit",
  shell: true,
});

backend.on("error", (err) => {
  console.error("Failed to start backend:", err);
});

// 2. Start Frontend
const frontend = spawn("npx", ["-y", "serve", "-s", "build", "-l", "3000"], {
  cwd: path.join(__dirname, "frontend"),
  stdio: "inherit",
  shell: true,
});

frontend.on("error", (err) => {
  console.error("Failed to start frontend:", err);
});

// 3. Automatically open browser after 2 seconds
setTimeout(() => {
  console.log("\n==================================================");
  console.log("🌐 Opening browser at http://localhost:3000");
  console.log("👉 Backend API: http://localhost:5000");
  console.log("==================================================\n");
  
  const startCmd = process.platform === "win32" ? "start" : process.platform === "darwin" ? "open" : "xdg-open";
  spawn(startCmd, ["http://localhost:3000"], { shell: true });
}, 2000);

process.on("SIGINT", () => {
  backend.kill();
  frontend.kill();
  process.exit();
});
