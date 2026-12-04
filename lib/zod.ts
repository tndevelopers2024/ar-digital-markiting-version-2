import { z } from "zod";

// The Content-Security-Policy in next.config.ts blocks eval. Without this,
// Zod probes for eval with `new Function("")` when the first schema is built,
// and browsers report that as a policy violation even though Zod falls back.
// Import `z` from here, not from "zod", so this runs before any schema exists.
z.config({ jitless: true });

export { z };
