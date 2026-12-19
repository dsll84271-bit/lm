#!/bin/sh
# Makes a TTS narration sound recorded rather than generated (free, local):
# a faint room-tone bed (so silences are never digitally dead), a touch of low-mid warmth,
# gentle compression like a real mic chain, a very small room, and YouTube loudness.
#   humanize.sh in.wav out.wav
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1")
ffmpeg -v error -y -i "$1" -f lavfi -t "$D" -i "anoisesrc=color=brown:amplitude=0.0035:seed=3" -filter_complex \
"[1]highpass=f=60,lowpass=f=3000[room];[0]highpass=f=75,equalizer=f=220:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.2:g=1.5,acompressor=threshold=-22dB:ratio=2:attack=15:release=150,aecho=0.85:0.5:18|31:0.07|0.04[v];[v][room]amix=inputs=2:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=10" -ar 24000 "$2"
