#!/bin/bash
# Production redeploy, run on the server from the project directory: ./x-deploy.sh
# Runs inside main(), so `git pull` cannot change the script while it runs.
set -euo pipefail

main() {
    cd "$(dirname "$0")"

    if ! docker network inspect proxy >/dev/null 2>&1; then
        echo "Network 'proxy' not found; start the nginx-proxy stack first." >&2
        exit 1
    fi

    git pull --ff-only
    docker compose build --no-cache --pull web
    docker compose up -d --force-recreate --remove-orphans

    docker compose ps
    echo "Deployed $(git log --oneline -1). Follow the start-up with: docker compose logs -f web"
}

main "$@"
exit
