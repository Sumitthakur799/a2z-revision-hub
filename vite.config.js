import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";
import os from "os";
import path from "path";
import { execFile } from "child_process";

const GPP_CANDIDATES = [
  "C:\\msys64\\ucrt64\\bin\\g++.exe",
  "C:\\msys64\\mingw64\\bin\\g++.exe",
  "g++",
];

function findGpp() {
  for (const c of GPP_CANDIDATES) {
    if (c === "g++" || fs.existsSync(c)) return c;
  }
  return "g++";
}

function runProcess(cmd, args, { stdin = "", timeout = 2500, cwd }) {
  return new Promise((resolve) => {
    const start = process.hrtime.bigint();
    const child = execFile(
      cmd,
      args,
      { cwd, timeout, maxBuffer: 2 * 1024 * 1024, windowsHide: true },
      (error, stdout, stderr) => {
        const ms = Number(process.hrtime.bigint() - start) / 1e6;
        if (error && error.killed) {
          resolve({ ok: false, killed: true, code: -1, stdout: stdout || "", stderr: stderr || "", timeMs: Math.round(ms) });
        } else if (error) {
          resolve({ ok: false, killed: false, code: typeof error.code === "number" ? error.code : 1, stdout: stdout || "", stderr: stderr || error.message || "", timeMs: Math.round(ms) });
        } else {
          resolve({ ok: true, killed: false, code: 0, stdout: stdout || "", stderr: stderr || "", timeMs: Math.round(ms) });
        }
      }
    );
    if (stdin !== undefined && stdin !== null && child.stdin) {
      child.stdin.on("error", () => {});
      child.stdin.end(String(stdin));
    }
  });
}

function localCppJudgePlugin() {
  const gpp = findGpp();
  return {
    name: "local-cpp-judge",
    configureServer(server) {
      server.middlewares.use("/api/health", (_req, res) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ ok: true, engine: "local-g++", compiler: gpp }));
      });

      server.middlewares.use("/api/compile", (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: "Method not allowed" }));
          return;
        }
        let body = "";
        req.on("data", (chunk) => {
          body += chunk;
          if (body.length > 512 * 1024) req.destroy();
        });
        req.on("end", async () => {
          res.setHeader("Content-Type", "application/json");
          let tmpDir = null;
          try {
            const { sourceCode, stdin = "", cppStd = "c++17" } = JSON.parse(body || "{}");
            if (typeof sourceCode !== "string" || !sourceCode.trim()) {
              res.statusCode = 400;
              res.end(JSON.stringify({ statusId: 6, statusLabel: "Empty Code", compileOutput: "No source code provided." }));
              return;
            }
            const allowedStd = ["c++14", "c++17", "c++20"].includes(cppStd) ? cppStd : "c++17";
            tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "a2z-cpp-"));
            const cppPath = path.join(tmpDir, "solution.cpp");
            const exePath = path.join(tmpDir, process.platform === "win32" ? "solution.exe" : "solution");
            fs.writeFileSync(cppPath, sourceCode, "utf8");

            // 1. Compile with g++
            const comp = await runProcess(
              gpp,
              [`-std=${allowedStd}`, "-O0", "-pipe", cppPath, "-o", exePath],
              { timeout: 15000, cwd: tmpDir }
            );
            if (!comp.ok) {
              const cleanErr = (comp.stderr || comp.stdout || "Compilation failed")
                .split(tmpDir + path.sep)
                .join("");
              res.end(JSON.stringify({
                statusId: 6,
                statusLabel: "Compilation Error",
                compileOutput: cleanErr,
                stdout: "",
                stderr: "",
                time: "0",
                memory: 0,
              }));
              return;
            }

            // 2. Run compiled binary with strict 2s timeout
            const exec = await runProcess(exePath, [], { stdin, timeout: 2000, cwd: tmpDir });
            if (exec.killed) {
              res.end(JSON.stringify({
                statusId: 5,
                statusLabel: "Time Limit Exceeded",
                stdout: exec.stdout,
                stderr: "Program exceeded 2000ms time limit (check for infinite loops).",
                compileOutput: "",
                time: (exec.timeMs / 1000).toFixed(3),
                memory: 0,
              }));
              return;
            }
            if (!exec.ok) {
              res.end(JSON.stringify({
                statusId: 11,
                statusLabel: `Runtime Error (exit ${exec.code})`,
                stdout: exec.stdout,
                stderr: exec.stderr,
                compileOutput: "",
                time: (exec.timeMs / 1000).toFixed(3),
                memory: 0,
              }));
              return;
            }

            res.end(JSON.stringify({
              statusId: 3,
              statusLabel: "Accepted",
              stdout: exec.stdout,
              stderr: exec.stderr,
              compileOutput: "",
              time: (exec.timeMs / 1000).toFixed(3),
              memory: 0,
            }));
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({
              statusId: -1,
              statusLabel: "Local Compiler Error",
              error: err?.message || "Unexpected local compiler error",
            }));
          } finally {
            if (tmpDir) {
              try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
            }
          }
        });
      });

      // Fast batch judge: compiles ONCE, runs ALL testcases in milliseconds!
      server.middlewares.use("/api/judge", (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: "Method not allowed" }));
          return;
        }
        let body = "";
        req.on("data", (chunk) => {
          body += chunk;
          if (body.length > 512 * 1024) req.destroy();
        });
        req.on("end", async () => {
          res.setHeader("Content-Type", "application/json");
          let tmpDir = null;
          try {
            const { sourceCode, testcases = [], cppStd = "c++17" } = JSON.parse(body || "{}");
            if (typeof sourceCode !== "string" || !sourceCode.trim()) {
              res.statusCode = 400;
              res.end(JSON.stringify({ compileError: "No source code provided." }));
              return;
            }
            const allowedStd = ["c++14", "c++17", "c++20"].includes(cppStd) ? cppStd : "c++17";
            tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "a2z-cpp-"));
            const cppPath = path.join(tmpDir, "solution.cpp");
            const exePath = path.join(tmpDir, process.platform === "win32" ? "solution.exe" : "solution");
            fs.writeFileSync(cppPath, sourceCode, "utf8");

            const compStart = Date.now();
            const comp = await runProcess(
              gpp,
              [`-std=${allowedStd}`, "-O0", "-pipe", cppPath, "-o", exePath],
              { timeout: 15000, cwd: tmpDir }
            );
            const compileMs = Date.now() - compStart;
            if (!comp.ok) {
              const cleanErr = (comp.stderr || comp.stdout || "Compilation failed")
                .split(tmpDir + path.sep)
                .join("");
              res.end(JSON.stringify({ compileError: cleanErr, compileMs, results: [] }));
              return;
            }

            const results = [];
            for (const tc of testcases) {
              const exec = await runProcess(exePath, [], { stdin: tc.input || "", timeout: 2000, cwd: tmpDir });
              if (exec.killed) {
                results.push({ statusId: 5, statusLabel: "Time Limit Exceeded", stdout: exec.stdout, stderr: "Exceeded 2000ms limit.", timeMs: exec.timeMs });
              } else if (!exec.ok) {
                results.push({ statusId: 11, statusLabel: `Runtime Error (exit ${exec.code})`, stdout: exec.stdout, stderr: exec.stderr, timeMs: exec.timeMs });
              } else {
                results.push({ statusId: 3, statusLabel: "Accepted", stdout: exec.stdout, stderr: exec.stderr, timeMs: exec.timeMs });
              }
            }
            res.end(JSON.stringify({ compileError: null, compileMs, results }));
          } catch (err) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: err?.message || "Unexpected local judge error" }));
          } finally {
            if (tmpDir) {
              try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
            }
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localCppJudgePlugin()],
  server: { host: "127.0.0.1" },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          motion: ["framer-motion"],
          monaco: ["@monaco-editor/react"],
          testcases: [
            "./src/data/testcasesPart1.js",
            "./src/data/testcasesPart2.js",
          ],
          judges: [
            "./src/data/judges/batch1.js",
            "./src/data/judges/batch2.js",
            "./src/data/judges/batch3.js",
            "./src/data/judges/batch4.js",
            "./src/data/judges/batch5.js",
            "./src/data/judges/batch6.js",
            "./src/data/judges/batch7.js",
          ],
        },
      },
    },
  },
});
