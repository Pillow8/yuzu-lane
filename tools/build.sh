#!/bin/zsh
set -e
cd "${0:A:h:h}"
mkdir -p logs proof
cat src/*.js >logs/scene.js
node_modules/.bin/esbuild logs/scene.js --bundle --minify --outfile=dist/lane.js
