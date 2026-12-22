#!/usr/bin/env node

// bin/refmark.mjs - Run the refmark command and exit with its status.

import { main } from '../src/cli.mjs';

process.exitCode = await main(process.argv.slice(2));
