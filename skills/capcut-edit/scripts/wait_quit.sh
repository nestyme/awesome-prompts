#!/bin/zsh
# Wait until CapCut is fully quit (Cmd+Q), then run the given command. Run it in the background.
#   wait_quit.sh python3 build_x.py
until ! pgrep -f 'CapCut.app/Contents/MacOS/CapCut$' >/dev/null; do sleep 3; done
sleep 2
exec "$@"
