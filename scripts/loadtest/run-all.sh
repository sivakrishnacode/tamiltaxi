#!/bin/sh
# Runs plans one after another on the generator, restarting the target's API and Caddy (and emptying Redis) before
# each so one plan's leftovers don't skew the next. TARGET = the target's private IP; KEY = an SSH key it accepts.
# Usage: TARGET=172.31.x.x KEY=~/.ssh/lt_key ./run-all.sh plans/a.json plans/b.json
set -u
STATS="ssh -i $KEY ubuntu@$TARGET sh /opt/lt/stack/stats.sh"
for plan in "$@"; do
  name=$(basename "$plan" .json)
  ssh -i "$KEY" "ubuntu@$TARGET" 'docker exec tamiltaxi-redis-1 redis-cli FLUSHALL >/dev/null && cd /opt/lt/stack && docker compose -p tamiltaxi restart api caddy >/dev/null 2>&1 && sleep 30'
  ulimit -n 200000
  node --max-old-space-size=3000 run.mjs --api https://lt-api.test --plan "$plan" --stats "$STATS" --out "results-$name.json" > "run-$name.log" 2>&1
done
echo ALL_DONE >> run-all.log
