#!/bin/sh
# Makes viewer.js and assets/ from the foils, masks and rules in foild-core: build.sh path/to/foild-core
set -eu
core=$(cd "${1:-../foild-core}" && pwd)
cd "$(dirname "$0")"
"$core/gradlew" -q -p "$core" -Pweb compileProductionExecutableKotlinJs
rm -rf assets
cp -r "$core/assets" assets
rm assets/patterns/mana.webp
{
  echo "/* $(cat NOTICE). PolyForm Noncommercial License 1.0.0, see LICENSE.md. */"
  echo '(() => {'
  cat "$core/build/compileSync/js/main/productionExecutable/kotlin/foild.js" \
    "$core"/web/*.js src/viewer.js
  echo '})();'
} > viewer.js
