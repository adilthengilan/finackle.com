import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';

const mode = process.argv[2] === 'start' ? 'start' : 'dev';
const rawArgs = process.argv.slice(3);

const mappedArgs = [];
let portValue = process.env.PORT || '3000';
let hostValue = '0.0.0.0';
let hasPort = false;
let hasHostname = false;

for (let i = 0; i < rawArgs.length; i += 1) {
  const arg = rawArgs[i];

  if (arg === '--host') {
    const next = rawArgs[i + 1];
    if (next && !next.startsWith('-')) {
      hostValue = next;
      i += 1;
    } else {
      hostValue = '0.0.0.0';
    }
    mappedArgs.push('-H', hostValue);
    hasHostname = true;
    continue;
  }

  if (arg.startsWith('--host=')) {
    hostValue = arg.slice('--host='.length) || '0.0.0.0';
    mappedArgs.push('-H', hostValue);
    hasHostname = true;
    continue;
  }

  if (arg === '-H' || arg === '--hostname') {
    hasHostname = true;
    mappedArgs.push(arg);
    if (rawArgs[i + 1] && !rawArgs[i + 1].startsWith('-')) {
      hostValue = rawArgs[i + 1];
      mappedArgs.push(hostValue);
      i += 1;
    }
    continue;
  }

  if (arg.startsWith('--hostname=')) {
    hasHostname = true;
    hostValue = arg.slice('--hostname='.length) || '0.0.0.0';
    mappedArgs.push(arg);
    continue;
  }

  if (arg === '-p' || arg === '--port') {
    hasPort = true;
    mappedArgs.push(arg);
    if (rawArgs[i + 1] && !rawArgs[i + 1].startsWith('-')) {
      portValue = rawArgs[i + 1];
      mappedArgs.push(portValue);
      i += 1;
    }
    continue;
  }

  if (arg.startsWith('--port=')) {
    hasPort = true;
    portValue = arg.slice('--port='.length) || '3000';
    mappedArgs.push('-p', portValue);
    continue;
  }

  mappedArgs.push(arg);
}

if (!hasPort) {
  mappedArgs.push('-p', portValue);
}
if (!hasHostname) {
  mappedArgs.push('-H', hostValue);
}

const targetPort = Number.parseInt(portValue, 10) || 3000;
const appDir = process.cwd();

function isPortOpen(port, host) {
  return new Promise((resolve) => {
    const tester = net
      .createServer()
      .once('error', (err) => {
        resolve(err && 'code' in err && err.code === 'EADDRINUSE');
      })
      .once('listening', () => {
        tester.close(() => resolve(false));
      })
      .listen(port, host);
  });
}

function findStaleNextPids() {
  const pids = [];
  if (!fs.existsSync('/proc')) return pids;

  const entries = fs.readdirSync('/proc');
  for (const entry of entries) {
    if (!/^\d+$/.test(entry)) continue;
    const pid = Number.parseInt(entry, 10);
    if (pid === process.pid || pid === process.ppid) continue;

    try {
      const cmd = fs.readFileSync(`/proc/${entry}/cmdline`, 'utf8').replace(/\0/g, ' ').trim();
      if (!cmd) continue;
      const isNextDev = cmd.includes(`${appDir}/node_modules/.bin/next`) && cmd.includes(' dev');
      const isNextWorker = cmd.includes(`${appDir}/.next-dev/`);
      const isNextServer = cmd.startsWith('next-server');

      if (isNextDev || isNextWorker || isNextServer) {
        pids.push(pid);
      }
    } catch {
      // Process may have exited or belong to another user
    }
  }
  return pids;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function ensurePortFree() {
  if (mode !== 'dev') return;

  const stalePids = findStaleNextPids();
  for (const pid of stalePids) {
    try {
      process.kill(pid, 'SIGTERM');
    } catch {
      // Ignore already exited PIDs
    }
  }

  const busy = await isPortOpen(targetPort, hostValue);
  if (busy || stalePids.length > 0) {
    for (let attempt = 0; attempt < 15; attempt += 1) {
      await sleep(150);
      if (!(await isPortOpen(targetPort, hostValue)) && findStaleNextPids().length === 0) {
        break;
      }
      if (attempt === 7) {
        for (const pid of findStaleNextPids()) {
          try {
            process.kill(pid, 'SIGKILL');
          } catch {
            // Ignore
          }
        }
      }
    }
  }

  // Remove any leftover lockfile from an unclean shutdown if no Next process is active
  const devLockPath = path.join(appDir, '.next-dev', 'dev', 'lock');
  if (fs.existsSync(devLockPath) && findStaleNextPids().length === 0) {
    try {
      fs.unlinkSync(devLockPath);
    } catch {
      // Ignore
    }
  }
}

await ensurePortFree();

const nextBin = path.resolve(appDir, 'node_modules', '.bin', 'next');
const child = spawn(nextBin, [mode, ...mappedArgs], {
  stdio: 'inherit',
  env: process.env,
});

function cleanupAndForward(sig) {
  try {
    child.kill(sig);
  } catch {
    // Ignore
  }
  if (mode === 'dev') {
    for (const pid of findStaleNextPids()) {
      if (pid === child.pid) continue;
      try {
        process.kill(pid, sig);
      } catch {
        // Ignore
      }
    }
  }
}

for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(sig, () => {
    cleanupAndForward(sig);
  });
}

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});
