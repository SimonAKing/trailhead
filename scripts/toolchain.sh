#!/usr/bin/env bash
# Prints the tools Trailhead uses and the version of each.
check() { printf '  \e[32m✓\e[0m %-9s \e[1m%s\e[0m\n' "$1" "$2"; }

echo -e "\e[36mTrailhead toolchain\e[0m"
check Node.js "$(node -v)"
check npm "$(npm -v 2>/dev/null)"
check Python "$(python3 -V | cut -d' ' -f2)"
check SQLite "$(python3 -c 'import sqlite3; print(sqlite3.sqlite_version)')"
check PHP "$(php -r 'echo PHP_VERSION;')"
check Perl "$(perl -e 'printf "%vd", $^V')"
check Git "$(git --version | cut -d' ' -f3)"
check OpenSSH "$(ssh -V 2>&1 | cut -d_ -f2 | cut -d, -f1 | cut -d' ' -f1)"
check curl "$(curl --version | head -1 | cut -d' ' -f2)"
check jq "$(jq --version | cut -d- -f2)"
