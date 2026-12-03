#!/usr/bin/env bash
# Makes a slim public folder for one episode: links to only the fonts, sound
# effects and that episode's own files, so render bundles don't copy all of
# public/ (about 1 GB) every time.
#   PUBLIC_DIR=$(bash tools/slim_public.sh ep12 /some/dir)
set -euo pipefail
EP=$1
DIR=${2:-/tmp/pub-$EP}
PUB=$(cd "$(dirname "$0")/../public" && pwd)
mkdir -p "$DIR"
for d in fonts sfx "$EP" "$EP-voiceover"; do
	[ -e "$PUB/$d" ] && ln -sfn "$(readlink -f "$PUB/$d")" "$DIR/$d"
done
echo "$DIR"
