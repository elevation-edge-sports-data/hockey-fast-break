import { createReadStream, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { privateLogoRel } from "./src/game/zipLogos.ts";
import { UNIFORMS } from "./src/game/uniforms.ts";
// @ts-expect-error JS helper alongside the TS vite config
import { deleteFormationFile, saveFormationFile } from "./scripts/formation-save.mjs";
// @ts-expect-error JS helper alongside the TS vite config
import { deleteReplayFile, saveReplayFile } from "./scripts/replay-save.mjs";
import { extname, isAbsolute, join, relative } from "node:path";
import type { Plugin } from "vite";
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";
// @ts-expect-error JS plugin alongside the TS vite config
import { appEnvPlugin } from "./scripts/app-env-plugin.mjs";
// @ts-expect-error JS plugin alongside the TS vite config
import { poseOverridesDataPlugin, poseOverridesPlugin } from "./scripts/pose-overrides-plugin.mjs";

const ARCHIVE_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
};

const SAVE_LIMITS: Record<string, number> = {
  "/api/formations": 1_000_000,
  "/api/replays": 32_000_000,
};

/** TEMP. Dev-only sink for the upright goalie shape dump in sim.ts. */
function goalieShapesDumpPlugin(): Plugin {
  return {
    name: "hfb-goalie-shapes-dump",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathOnly = (req.url ?? "").split("?", 1)[0] ?? "";
        if (pathOnly !== "/api/goalie-shapes-dump" || req.method !== "POST") {
          next();
          return;
        }
        const chunks: Buffer[] = [];
        let tooBig = false;
        req.on("data", (chunk: Buffer) => {
          chunks.push(chunk);
          if (chunks.reduce((n, part) => n + part.length, 0) > 2_000_000) tooBig = true;
        });
        req.on("end", () => {
          if (tooBig) {
            res.statusCode = 413;
            res.end("too large");
            return;
          }
          try {
            const text = Buffer.concat(chunks).toString("utf8");
            JSON.parse(text);
            const dir = join(server.config.root, "artifacts");
            mkdirSync(dir, { recursive: true });
            writeFileSync(join(dir, "goalie-shapes-dump.json"), text.endsWith("\n") ? text : `${text}\n`);
            res.statusCode = 204;
            res.end();
          } catch {
            res.statusCode = 400;
            res.end("bad dump");
          }
        });
      });
    },
  };
}

function formationsSavePlugin(): Plugin {
  return {
    name: "hfb-formations-save",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathOnly = (req.url ?? "").split("?", 1)[0] ?? "";
        // DELETE unlinks the repo file. The eager glob still lists it until a Vite restart.
        if (
          (pathOnly === "/api/replays" || pathOnly === "/api/formations") &&
          req.method === "DELETE"
        ) {
          const chunks: Buffer[] = [];
          let tooBig = false;
          req.on("data", (chunk: Buffer) => {
            chunks.push(chunk);
            if (chunks.reduce((n, part) => n + part.length, 0) > 64_000) tooBig = true;
          });
          req.on("end", () => {
            if (tooBig) {
              res.statusCode = 413;
              res.end("too large");
              return;
            }
            try {
              const body = JSON.parse(Buffer.concat(chunks).toString("utf8")) as { name?: unknown };
              const name =
                pathOnly === "/api/replays"
                  ? deleteReplayFile(server.config.root, body.name)
                  : deleteFormationFile(server.config.root, body.name);
              res.statusCode = 200;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({ name }));
            } catch {
              res.statusCode = 400;
              res.setHeader("Content-Type", "text/plain");
              res.end(pathOnly === "/api/replays" ? "bad replay" : "bad formation");
            }
          });
          return;
        }
        const limit = SAVE_LIMITS[pathOnly];
        if (!limit || req.method !== "POST") {
          next();
          return;
        }
        const chunks: Buffer[] = [];
        let tooBig = false;
        req.on("data", (chunk: Buffer) => {
          chunks.push(chunk);
          if (chunks.reduce((n, part) => n + part.length, 0) > limit) tooBig = true;
        });
        req.on("end", () => {
          if (tooBig) {
            res.statusCode = 413;
            res.end("too large");
            return;
          }
          try {
            const body = JSON.parse(Buffer.concat(chunks).toString("utf8")) as {
              name?: unknown;
              frame?: unknown;
              frames?: unknown;
              from?: unknown;
            };
            const name =
              pathOnly === "/api/replays"
                ? saveReplayFile(server.config.root, body.name, body.frames, body.from)
                : saveFormationFile(server.config.root, body.name, body.frame, body.from);
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ name }));
          } catch {
            res.statusCode = 400;
            res.setHeader("Content-Type", "text/plain");
            res.end(pathOnly === "/api/replays" ? "bad replay" : "bad formation");
          }
        });
      });
    },
  };
}

function privateLogosPlugin(): Plugin {
  return {
    name: "hfb-private-logos",
    apply: "serve",
    configureServer(server) {
      const root = join(server.config.root, "private-logos", "logos");
      server.middlewares.use((req, res, next) => {
        try {
          const rel = privateLogoRel(req.url ?? "", UNIFORMS.length);
          if (rel === null) {
            const pathOnly = (req.url ?? "").split("?", 1)[0] ?? "";
            if (pathOnly === "/__private-logos" || pathOnly.startsWith("/__private-logos/")) {
              res.statusCode = 404;
              res.end("not found");
              return;
            }
            next();
            return;
          }
          const file = join(root, rel);
          const fromRoot = relative(root, file);
          if (fromRoot.startsWith("..") || isAbsolute(fromRoot) || !existsSync(file) || !statSync(file).isFile()) {
            res.statusCode = 404;
            res.end("not found");
            return;
          }
          res.statusCode = 200;
          res.setHeader("Content-Type", "image/png");
          if (req.method === "HEAD") {
            res.end();
            return;
          }
          createReadStream(file).pipe(res);
        } catch {
          next();
        }
      });
    },
  };
}

function versionArchivePlugin(): Plugin {
  return {
    name: "hfb-version-archive",
    apply: "serve",
    configureServer(server) {
      const archiveRoot = join(server.config.root, "docs", "archive");
      server.middlewares.use((req, res, next) => {
        try {
          const pathOnly = decodeURIComponent((req.url ?? "").split("?", 1)[0] ?? "");
          if (pathOnly !== "/archive" && !pathOnly.startsWith("/archive/")) {
            next();
            return;
          }
          let rel = pathOnly.slice("/archive".length).replace(/^\/+/, "");
          if (rel === "" || rel.endsWith("/")) rel += "index.html";
          const file = join(archiveRoot, rel);
          const fromRoot = relative(archiveRoot, file);
          if (fromRoot.startsWith("..") || isAbsolute(fromRoot)) {
            next();
            return;
          }
          if (!existsSync(file) || !statSync(file).isFile()) {
            next();
            return;
          }
          res.statusCode = 200;
          res.setHeader(
            "Content-Type",
            ARCHIVE_TYPES[extname(file).toLowerCase()] ?? "application/octet-stream",
          );
          createReadStream(file).pipe(res);
        } catch {
          next();
        }
      });
    },
  };
}

// `0.0.0.0:8080` is the live-preview contract — don't change host/port.
// The dev server starts once `src/router.tsx` and `src/routes/` exist — see
// AGENTS.md § "First scaffold".
export default defineConfig(({ command, isPreview }) => ({
  server: {
    host: "0.0.0.0",
    port: 8080,
    strictPort: true,
  },
  preview: {
    host: "127.0.0.1",
    port: 8081,
    strictPort: true,
  },
  resolve: { tsconfigPaths: true },
  plugins: [
    privateLogosPlugin(),
    versionArchivePlugin(),
    goalieShapesDumpPlugin(),
    formationsSavePlugin(),
    poseOverridesDataPlugin(),
    poseOverridesPlugin(),
    appEnvPlugin(),
    tailwindcss(),
    tanstackStart(),
    ...(command === "build" || isPreview
      ? [
          nitro({
            preset: "vercel",
            // Nitro v3 defaults serverDir to false, which drops ./server on deploy.
            serverDir: "./server",
          }),
        ]
      : []),
    viteReact(),
  ],
}));
