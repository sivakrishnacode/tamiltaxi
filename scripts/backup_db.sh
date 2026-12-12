#!/bin/sh
# Nightly database backup on the staging server (cron, as ubuntu): a pg_dump into /opt/tamiltaxi/backups (the newest 7
# are kept; the admin's Server health shows the newest entry there) and a copy to s3://$BACKUP_BUCKET/db/ (the bucket's
# lifecycle rule keeps 30 days). S3 credentials come from the instance role. BACKUP_BUCKET is read from .env; empty =
# local copy only. Install: copy to /opt/tamiltaxi/ and add to ubuntu's crontab (see using.tech.md 9b).
set -eu
cd "${TT_DIR:-/opt/tamiltaxi}"
bucket=$(sed -n 's/^BACKUP_BUCKET=//p' .env)
name="db-$(date -u +%Y%m%d-%H%M).dump"

docker compose exec -T postgres sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc' > "backups/$name.part"
mv "backups/$name.part" "backups/$name"
ls -1t backups/db-*.dump | tail -n +8 | xargs -r rm --

if [ -n "$bucket" ]; then
  docker run --rm -v "$PWD/backups:/b:ro" amazon/aws-cli s3 cp "/b/$name" "s3://$bucket/db/$name" --only-show-errors
fi
echo "$(date -u +%FT%TZ) backup ok: $name ($(du -h "backups/$name" | cut -f1))${bucket:+, copied to s3://$bucket/db/}"
