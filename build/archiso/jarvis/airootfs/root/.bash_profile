# JARVIS OS — start X11 session on first virtual terminal
if [ -z "$DISPLAY" ] && [ "$(tty)" = "/dev/tty1" ]; then
  exec startx
fi
