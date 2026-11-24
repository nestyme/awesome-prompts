"""Baked visual effects (CapCut library filters/transitions/effects are not on disk, so "fancy" looks are
rendered with ffmpeg into short clips that the draft then uses as ordinary video). All outputs are 1080x1920
H.264 by default. Put results next to the draft via Draft.video_material() (it copies them into Resources/ext).

  python3 fx.py grade  in.mov out.mov                       # soft clean grade, keeps audio + timing
  python3 fx.py card   bg.mp4 t0 panel.mp4 out.mp4 [--y -0.5] [--w 940] [--hflip-bg]
                                                            # screen panel as a rounded card with shadow,
                                                            # slide+fade in/out, over bg[t0:t0+len(panel)]
  python3 fx.py zoomout in.mp4 out.mp4 [--from 1.12] [--secs 0.5]   # hook punch: start zoomed, settle
  python3 fx.py pushin  in.mp4 out.mp4 [--amount 0.045]             # slow Ken Burns push-in
  python3 fx.py slides  out.mp4 a.mp4 b.mp4 [c.mp4 …] [--xf 0.3] [--kind smoothleft]   # push-in + xfade
  python3 fx.py flash   in.mp4 out.mp4 [--secs 0.18]                # white flash in
"""
import os, subprocess, sys

W, H = 1080, 1920
ENC = ['-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-pix_fmt', 'yuv420p']
GRADE = ("curves=master='0/0.03 0.25/0.23 0.75/0.78 1/0.98',eq=saturation=1.07,"
         "colortemperature=temperature=6200:mix=0.8,vignette=PI/7")


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        sys.exit(r.stderr[-2000:])


def dur(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p],
                                capture_output=True, text=True).stdout)


def opt(k, d):
    return type(d)(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d


def grade(src, out):
    run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-map', '0:v:0', '-map', '0:a:0?', '-vf', GRADE, *ENC,
         '-c:a', 'copy', '-movflags', '+faststart', out])


def card(bg, t0, panel, out, y=-0.5, cw=940, radius=34, hflip_bg=False):
    pw, ph = map(int, subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                                      'stream=width,height', '-of', 'csv=p=0', panel], capture_output=True,
                                     text=True).stdout.strip().split(','))
    ch = int(cw * ph / pw) // 2 * 2
    mask = out + '.mask.png'
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', f'color=black:s={cw}x{ch},format=gray', '-vf',
         f"geq=lum='if(gt(hypot(max(0,abs(X-{cw}/2)-({cw}/2-{radius})),max(0,abs(Y-{ch}/2)-({ch}/2-{radius}))),{radius}),0,255)'",
         '-frames:v', '1', mask])
    D = dur(panel)
    cx, cy0 = (W - cw) // 2, int(H / 2 - y * H / 2 - ch / 2)
    ease_in, ease_out = "(1-pow(1-min(t/0.28,1),3))", f"(pow(max(0,(t-{D - 0.18})/0.18),2))"
    yy = f"{cy0}+70*(1-{ease_in})+40*{ease_out}"
    f = (f"[0:v]trim={t0}:{t0 + D},setpts=PTS-STARTPTS,scale={W}:{H}{',hflip' if hflip_bg else ''}[bg];"
         f"[2:v]format=gray,scale={cw}:{ch},split=2[mA][mB];"
         f"[1:v]scale={cw}:{ch},format=rgba[pc];[pc][mA]alphamerge,"
         f"fade=in:st=0:d=0.22:alpha=1,fade=out:st={D - 0.18}:d=0.18:alpha=1[card];"
         f"[mB]pad={cw + 120}:{ch + 120}:60:60:black,boxblur=26:2,lutyuv=y='val*0.42'[shm];"
         f"color=black:s={cw + 120}x{ch + 120}:d={D},format=rgba[blk];[blk][shm]alphamerge,"
         f"fade=in:st=0:d=0.22:alpha=1,fade=out:st={D - 0.18}:d=0.18:alpha=1[shadow];"
         f"[bg][shadow]overlay=x={cx - 60}:y='{yy}+14-60':eval=frame:shortest=1[b1];"
         f"[b1][card]overlay=x={cx}:y='{yy}':eval=frame:shortest=1,format=yuv420p[out]")
    run(['ffmpeg', '-v', 'error', '-y', '-i', bg, '-i', panel, '-loop', '1', '-t', str(D), '-i', mask,
         '-filter_complex', f, '-map', '[out]', '-t', str(D), *ENC, '-an', out])
    os.remove(mask)


def zoomout(src, out, z=1.12, secs=0.5):
    e = f"(1+{z - 1}*pow(max(0,1-t/{secs}),2))"
    run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf',
         f"scale=w='{W}*{e}':h='{H}*{e}':eval=frame,crop={W}:{H},setsar=1", *ENC, '-an', out])


def pushin_filter(D, amount=0.045):
    return f"scale=w='{W}*(1+{amount}*t/{D})':h='{H}*(1+{amount}*t/{D})':eval=frame,crop={W}:{H},setsar=1,fps=30,format=yuv420p"


def pushin(src, out, amount=0.045):
    run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', pushin_filter(dur(src), amount), *ENC, '-an', out])


def slides(out, clips, xf=0.3, kind='smoothleft', amount=0.045):
    ds = [dur(c) for c in clips]
    f = [f"[{i}:v]{pushin_filter(D, amount)}[c{i}]" for i, D in enumerate(ds)]
    last, off = 'c0', 0.0
    for i in range(1, len(clips)):
        off += ds[i - 1] - xf
        f.append(f'[{last}][c{i}]xfade=transition={kind}:duration={xf}:offset={off:.3f}[x{i}]')
        last = f'x{i}'
    run(['ffmpeg', '-v', 'error', '-y', *sum([['-i', c] for c in clips], []), '-filter_complex', ';'.join(f),
         '-map', f'[{last}]', *ENC, '-an', out])
    starts, t = [0.0], 0.0
    for D in ds[:-1]:
        t += D - xf; starts.append(round(t, 3))
    print('clip starts in', out, starts)


def flash(src, out, secs=0.18):
    run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', f'fade=in:st=0:d={secs}:color=white', *ENC, '-an', out])


if __name__ == '__main__':
    cmd, a, skip = sys.argv[1], [], False
    for x in sys.argv[2:]:
        if skip:
            skip = False
        elif x.startswith('--'):
            skip = x != '--hflip-bg'
        else:
            a.append(x)
    if cmd == 'grade':
        grade(a[0], a[1])
    elif cmd == 'card':
        card(a[0], float(a[1]), a[2], a[3], opt('--y', -0.5), opt('--w', 940), hflip_bg='--hflip-bg' in sys.argv)
    elif cmd == 'zoomout':
        zoomout(a[0], a[1], opt('--from', 1.12), opt('--secs', 0.5))
    elif cmd == 'pushin':
        pushin(a[0], a[1], opt('--amount', 0.045))
    elif cmd == 'slides':
        slides(a[0], a[1:], opt('--xf', 0.3), opt('--kind', 'smoothleft'))
    elif cmd == 'flash':
        flash(a[0], a[1], opt('--secs', 0.18))
    else:
        sys.exit(__doc__)
    print('ok')
