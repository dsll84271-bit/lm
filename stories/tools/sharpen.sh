#!/bin/sh
# Makes a narration clearer and more present (free, local):
# rumble cut, a little presence (3.5 kHz) and air (10 kHz), gentle compression, YouTube loudness.
#   sharpen.sh in.wav out.wav
ffmpeg -v error -y -i "$1" -af "highpass=f=70,equalizer=f=3500:t=q:w=1.2:g=3,equalizer=f=10000:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=2.5:attack=10:release=120,loudnorm=I=-16:TP=-1.5:LRA=9" -ar 24000 "$2"
