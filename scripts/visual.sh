#!/bin/sh
# Runs the visual tests in the official Playwright image on linux/amd64 (Apple `container`),
# the same image as the `visual` CI job, so local screenshots match CI.
#
#   pnpm test:visual            compare against the baselines
#   pnpm test:visual:update     write new baselines
#
# Needs `container system start` once per boot. Extra arguments go to `playwright test`.
set -eu

cd "$(dirname "$0")/.."

version=$(node -p "require('@playwright/test/package.json').version")
image="mcr.microsoft.com/playwright:v${version}-noble"

pnpm build:demo

# node_modules comes from macOS: only the pure-JS Playwright packages are used inside the
# container, and the browsers ship with the image.
exec container run --rm --platform linux/amd64 --cpus 8 --memory 8g \
  --volume "$PWD:/work" --workdir /work \
  --env CI=1 \
  "$image" \
  node node_modules/@playwright/test/cli.js test "$@"
