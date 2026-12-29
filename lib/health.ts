const EVERY = 60_000;
const TIMEOUT = 10_000;
const store = globalThis as typeof globalThis & { healthTimer?: NodeJS.Timeout };

/** Calls HEALTH_CHECK_URL when the server starts, then once a minute. Off while the variable is empty. */
export function startHealthCheck() {
  clearInterval(store.healthTimer); // a dev reload must not leave a second timer running
  const url = process.env.HEALTH_CHECK_URL?.trim();
  if (!url) return;
  if (!/^https?:\/\//i.test(url) || !URL.canParse(url)) {
    console.error("[health] HEALTH_CHECK_URL must be a full http(s) address. Health check is off.");
    return;
  }

  let healthy: boolean | undefined;
  const check = async () => {
    let problem = "";
    try {
      const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(TIMEOUT) });
      await res.body?.cancel();
      if (!res.ok) problem = `status ${res.status}`;
    } catch (e) {
      problem = e instanceof Error && e.name === "TimeoutError" ? "no reply in 10 seconds" : "could not connect";
    }
    // Every failure is logged, but success only when it is news, to keep the log readable.
    if (problem) console.error(`[health] failed: ${problem}`);
    else if (!healthy) console.log("[health] ok");
    healthy = !problem;
  };
  void check();
  store.healthTimer = setInterval(check, EVERY);
  store.healthTimer.unref();
}
