#!/bin/bash
# Remotion's --color-space bt709 writes BT.601 pixels with a BT.709 tag, so brand colours shift (red #EB1700 plays as #FE2A00).
# This re-encodes a finished film once: read the pixels as BT.601, write true BT.709 with full BT.709 tags, keep the audio.
# usage: fix-color-matrix.sh in.mp4 out.mp4
set -e
ffmpeg -nostdin -v error -y -i "$1" \
  -vf "scale=in_color_matrix=bt601:out_color_matrix=bt709:in_range=tv:out_range=tv,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv" \
  -c:v libx264 -crf 12 -preset slow -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv \
  -c:a copy -movflags +faststart "$2"
# Run it once per film: running it on an already fixed file shifts the colours a second time.
