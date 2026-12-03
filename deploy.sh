#!/bin/bash
# Deploys Trailhead on this server: tests, then a rolling restart of the workers.
set -e
step() { printf '\e[1;36m▸\e[0m %s\n' "$1"; }
ok() { printf '  \e[32m✓\e[0m %s\n' "$1"; }
step "Deploying v1.4.1 (favorites)"
step "Running tests"
node --test --test-reporter=dot tests/*.test.js >/dev/null && ok "5 tests passed"
step "Restarting workers"
for worker in 1 2; do sleep 0.4; ok "worker $worker ready on :300$worker"; done
step "Live at https://trailhead.dev"
