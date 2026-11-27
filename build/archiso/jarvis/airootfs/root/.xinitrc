#!/bin/sh
# JARVIS OS X11 session
export LANG=ru_RU.UTF-8
export XDG_CONFIG_HOME="$HOME/.config"

xsetroot -solid '#04070b'

# session can be switched: echo openbox|i3 > ~/.jarvis-session
SESSION="$(cat "$HOME/.jarvis-session" 2>/dev/null || echo openbox)"

if [ "$SESSION" = "i3" ]; then
  exec i3
fi

exec openbox-session
