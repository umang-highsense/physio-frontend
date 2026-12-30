// Production start: port 3005, unless the host (such as Render) assigns its own through PORT.
process.env.PORT ||= "3005";
process.argv.push("start");
await import("next/dist/bin/next");
