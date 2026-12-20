#!/usr/bin/env bash
set -euo pipefail

TMP_DIR="${PROMO_V3_TMP:-/tmp/build_promo_v3}"
ASSETS="${PROMO_V3_ASSETS:-$TMP_DIR/assets}"
SEGS="$TMP_DIR/segs"
AUDIO="${PROMO_V3_AUDIO:-$TMP_DIR/soundtrack.wav}"
OUT="${1:-scripts/build_promo/videos/orfografika-v3-25s.mp4}"

mkdir -p "$(dirname "$OUT")" "$TMP_DIR" "$ASSETS" "$SEGS"

if [ "${SKIP_GEN:-0}" != "1" ]; then
  python3 "$(dirname "$0")/generate_audio.py"
  python3 "$(dirname "$0")/generate_assets.py"
fi

ENC=(-c:v libx264 -preset ultrafast -crf 10 -pix_fmt yuv420p -r 30 -an)

# Seg 1: 0.00 - 2.40s (72 frames) Cold open strobe hook
ffmpeg -y -hide_banner -loglevel error \
  -loop 1 -framerate 30 -t 2.4 -i "$ASSETS/bg_stripes_dark.png" \
  -loop 1 -framerate 30 -t 0.8 -i "$ASSETS/c1_ege.png" \
  -loop 1 -framerate 30 -t 0.8 -i "$ASSETS/c2_stop.png" \
  -loop 1 -framerate 30 -t 0.8 -i "$ASSETS/c3_brand.png" \
  -f lavfi -t 2.4 -i "color=c=#0B0B0F:s=1920x1080:r=30" \
  -f lavfi -t 0.1 -i "color=c=#F4F3EE:s=1920x1080:r=30" \
  -filter_complex "\
[4:v]format=rgba[d];[0:v]format=rgba[st];\
[d][st]overlay=x='-mod(t*220,128)':y=0:eval=frame[bg];\
[1:v]format=rgba,scale=w='trunc(iw*(1.28-0.28*(1-pow(min(1,max(0,1-t/0.22)),3)))/2)*2':h='trunc(ih*(1.28-0.28*(1-pow(min(1,max(0,1-t/0.22)),3)))/2)*2':eval=frame:flags=bilinear[c1];\
[2:v]format=rgba,setpts=PTS-STARTPTS+0.8/TB[c2];\
[3:v]format=rgba,scale=w='trunc(iw*(1.18-0.18*(1-pow(min(1,max(0,1-t/0.22)),3)))/2)*2':h='trunc(ih*(1.18-0.18*(1-pow(min(1,max(0,1-t/0.22)),3)))/2)*2':eval=frame:flags=bilinear,setpts=PTS-STARTPTS+1.6/TB[c3];\
[5:v]format=rgba,colorchannelmixer=aa=0.72,setpts=PTS-STARTPTS+1.58/TB[fw];\
[bg][c1]overlay=x='(W-w)/2+16*sin(t*72)*exp(-t*10)':y='(H-h)/2':eval=frame:eof_action=pass[v1];\
[v1][c2]overlay=x='-1800*pow(min(1,max(0,1-(t-0.8)/0.16)),3)':y=0:eval=frame:eof_action=pass[v2];\
[v2][c3]overlay=x='(W-w)/2':y='(H-h)/2':eval=frame:eof_action=pass[v3];\
[v3][fw]overlay=0:0:eof_action=pass:enable='between(t,1.58,1.66)'[vout]" \
  -map "[vout]" -frames:v 72 "${ENC[@]}" "$SEGS/s1.mp4"
echo "s1 ok"

# Seg 2: 2.40 - 4.80s (72 frames) 6-word rapid blitz (0.40s each)
ffmpeg -y -hide_banner -loglevel error \
  -loop 1 -framerate 30 -t 0.4 -i "$ASSETS/blitz_0.png" \
  -loop 1 -framerate 30 -t 0.4 -i "$ASSETS/blitz_1.png" \
  -loop 1 -framerate 30 -t 0.4 -i "$ASSETS/blitz_2.png" \
  -loop 1 -framerate 30 -t 0.4 -i "$ASSETS/blitz_3.png" \
  -loop 1 -framerate 30 -t 0.4 -i "$ASSETS/blitz_4.png" \
  -loop 1 -framerate 30 -t 0.4 -i "$ASSETS/blitz_5.png" \
  -loop 1 -framerate 30 -t 2.4 -i "$ASSETS/marquee_volt.png" \
  -loop 1 -framerate 30 -t 2.4 -i "$ASSETS/marquee_dark.png" \
  -f lavfi -t 2.4 -i "color=c=#0B0B0F:s=1920x1080:r=30" \
  -filter_complex "\
[0:v]format=rgba[b0];\
[1:v]format=rgba,setpts=PTS-STARTPTS+0.4/TB[b1];\
[2:v]format=rgba,setpts=PTS-STARTPTS+0.8/TB[b2];\
[3:v]format=rgba,setpts=PTS-STARTPTS+1.2/TB[b3];\
[4:v]format=rgba,setpts=PTS-STARTPTS+1.6/TB[b4];\
[5:v]format=rgba,setpts=PTS-STARTPTS+2.0/TB[b5];\
[8:v]format=rgba[bg];\
[bg][b0]overlay=x='90*pow(min(1,max(0,1-t/0.12)),3)':y=0:eval=frame:eof_action=pass[v0];\
[v0][b1]overlay=x='-90*pow(min(1,max(0,1-(t-0.4)/0.12)),3)':y=0:eval=frame:eof_action=pass[v1];\
[v1][b2]overlay=x=0:y='70*pow(min(1,max(0,1-(t-0.8)/0.12)),3)':eval=frame:eof_action=pass[v2];\
[v2][b3]overlay=x='90*pow(min(1,max(0,1-(t-1.2)/0.12)),3)':y=0:eval=frame:eof_action=pass[v3];\
[v3][b4]overlay=x='-90*pow(min(1,max(0,1-(t-1.6)/0.12)),3)':y=0:eval=frame:eof_action=pass[v4];\
[v4][b5]overlay=x=0:y='-70*pow(min(1,max(0,1-(t-2.0)/0.12)),3)':eval=frame:eof_action=pass[v5];\
[v5][6:v]overlay=x='-mod((t+2.4)*420,1920)':y=0:eval=frame[v6];\
[v6][7:v]overlay=x='-1920+mod((t+2.4)*420,1920)':y=1028:eval=frame[vout]" \
  -map "[vout]" -frames:v 72 "${ENC[@]}" "$SEGS/s2.mp4"
echo "s2 ok"

# Seg 3: 4.80 - 6.40s (48 frames) Task filter flex
ffmpeg -y -hide_banner -loglevel error \
  -loop 1 -framerate 30 -t 1.6 -i "$ASSETS/bg_stripes_dark.png" \
  -loop 1 -framerate 30 -t 1.6 -i "$ASSETS/flt_head.png" \
  -loop 1 -framerate 30 -t 1.6 -i "$ASSETS/flt_tile_0.png" \
  -loop 1 -framerate 30 -t 1.6 -i "$ASSETS/flt_tile_1.png" \
  -loop 1 -framerate 30 -t 1.6 -i "$ASSETS/flt_tile_2.png" \
  -loop 1 -framerate 30 -t 1.6 -i "$ASSETS/flt_tile_3.png" \
  -loop 1 -framerate 30 -t 1.6 -i "$ASSETS/flt_tile_4.png" \
  -loop 1 -framerate 30 -t 1.6 -i "$ASSETS/flt_tile_5.png" \
  -loop 1 -framerate 30 -t 1.6 -i "$ASSETS/flt_tile_6.png" \
  -loop 1 -framerate 30 -t 1.6 -i "$ASSETS/flt_tile_7.png" \
  -loop 1 -framerate 30 -t 1.6 -i "$ASSETS/marquee_volt.png" \
  -loop 1 -framerate 30 -t 1.6 -i "$ASSETS/marquee_dark.png" \
  -f lavfi -t 1.6 -i "color=c=#0B0B0F:s=1920x1080:r=30" \
  -filter_complex "\
[12:v]format=rgba[d];[d][0:v]overlay=x='-mod((t+4.8)*220,128)':y=0:eval=frame[bg];\
[bg][1:v]overlay=x='-600*pow(min(1,max(0,1-t/0.18)),3)':y=90:eval=frame[v0];\
[v0][2:v]overlay=x=115:y='410+120*pow(min(1,max(0,1-(t-0.06)/0.16)),3)':eval=frame:enable='gte(t,0.06)'[v1];\
[v1][3:v]overlay=x=545:y='410+120*pow(min(1,max(0,1-(t-0.14)/0.16)),3)':eval=frame:enable='gte(t,0.14)'[v2];\
[v2][4:v]overlay=x=975:y='410+120*pow(min(1,max(0,1-(t-0.22)/0.16)),3)':eval=frame:enable='gte(t,0.22)'[v3];\
[v3][5:v]overlay=x=1405:y='410+120*pow(min(1,max(0,1-(t-0.30)/0.16)),3)':eval=frame:enable='gte(t,0.30)'[v4];\
[v4][6:v]overlay=x=115:y='670+120*pow(min(1,max(0,1-(t-0.38)/0.16)),3)':eval=frame:enable='gte(t,0.38)'[v5];\
[v5][7:v]overlay=x=545:y='670+120*pow(min(1,max(0,1-(t-0.46)/0.16)),3)':eval=frame:enable='gte(t,0.46)'[v6];\
[v6][8:v]overlay=x=975:y='670+120*pow(min(1,max(0,1-(t-0.54)/0.16)),3)':eval=frame:enable='gte(t,0.54)'[v7];\
[v7][9:v]overlay=x=1405:y='670+120*pow(min(1,max(0,1-(t-0.62)/0.16)),3)':eval=frame:enable='gte(t,0.62)'[v8];\
[v8][10:v]overlay=x='-mod((t+4.8)*420,1920)':y=0:eval=frame[v9];\
[v9][11:v]overlay=x='-1920+mod((t+4.8)*420,1920)':y=1028:eval=frame[vout]" \
  -map "[vout]" -frames:v 48 "${ENC[@]}" "$SEGS/s3.mp4"
echo "s3 ok"

# Seg 4a: 6.40 - 7.60s (36 frames) Hero word setup (расст_лать)
ffmpeg -y -hide_banner -loglevel error \
  -loop 1 -framerate 30 -t 1.2 -i "$ASSETS/bg_stripes_dark.png" \
  -loop 1 -framerate 30 -t 1.2 -i "$ASSETS/h_setup.png" \
  -loop 1 -framerate 30 -t 1.2 -i "$ASSETS/marquee_volt.png" \
  -loop 1 -framerate 30 -t 1.2 -i "$ASSETS/marquee_dark.png" \
  -f lavfi -t 1.2 -i "color=c=#0B0B0F:s=1920x1080:r=30" \
  -filter_complex "\
[4:v]format=rgba[d];[d][0:v]overlay=x='-mod((t+6.4)*220,128)':y=0:eval=frame[bg];\
[bg][1:v]overlay=x=150:y='170+140*pow(min(1,max(0,1-t/0.18)),3)':eval=frame[v1];\
[v1][2:v]overlay=x='-mod((t+6.4)*420,1920)':y=0:eval=frame[v2];\
[v2][3:v]overlay=x='-1920+mod((t+6.4)*420,1920)':y=1028:eval=frame[vout]" \
  -map "[vout]" -frames:v 36 "${ENC[@]}" "$SEGS/s4a.mp4"
echo "s4a ok"

# Seg 4b: 7.60 - 8.60s (30 frames) Mistake hit + violent shake + RGB glitch!
ffmpeg -y -hide_banner -loglevel error \
  -loop 1 -framerate 30 -t 1.0 -i "$ASSETS/bg_stripes_dark.png" \
  -loop 1 -framerate 30 -t 1.0 -i "$ASSETS/h_wrong.png" \
  -loop 1 -framerate 30 -t 1.0 -i "$ASSETS/marquee_volt.png" \
  -loop 1 -framerate 30 -t 1.0 -i "$ASSETS/marquee_dark.png" \
  -f lavfi -t 1.0 -i "color=c=#0B0B0F:s=1920x1080:r=30" \
  -f lavfi -t 0.14 -i "color=c=#FF2E4D:s=1920x1080:r=30" \
  -filter_complex "\
[4:v]format=rgba[d];[d][0:v]overlay=x='-mod((t+7.6)*220,128)':y=0:eval=frame[bg];\
[bg][1:v]overlay=x='150+34*sin(t*85)*exp(-t*6)':y='170+10*cos(t*65)*exp(-t*7)':eval=frame[v1];\
[5:v]format=rgba,colorchannelmixer=aa=0.52[fr];\
[v1][fr]overlay=0:0:eof_action=pass:enable='between(t,0,0.12)'[v2];\
[v2][2:v]overlay=x='-mod((t+7.6)*420,1920)':y=0:eval=frame[v3];\
[v3][3:v]overlay=x='-1920+mod((t+7.6)*420,1920)':y=1028:eval=frame[v4];\
[v4]rgbashift=rh=-22:bh=22:rv=5:bv=-5:enable='between(t,0,0.36)'[vout]" \
  -map "[vout]" -frames:v 30 "${ENC[@]}" "$SEGS/s4b.mp4"
echo "s4b ok"

# Seg 4c: 8.60 - 12.80s (126 frames) Zoom-slam rule spotlight (расстИлать)
ffmpeg -y -hide_banner -loglevel error \
  -loop 1 -framerate 30 -t 4.2 -i "$ASSETS/bg_stripes_dark.png" \
  -loop 1 -framerate 30 -t 4.2 -i "$ASSETS/h_spotlight.png" \
  -loop 1 -framerate 30 -t 4.2 -i "$ASSETS/marquee_volt.png" \
  -loop 1 -framerate 30 -t 4.2 -i "$ASSETS/marquee_dark.png" \
  -f lavfi -t 4.2 -i "color=c=#0B0B0F:s=1920x1080:r=30" \
  -filter_complex "\
[4:v]format=rgba[d];[d][0:v]overlay=x='-mod((t+8.6)*140,128)':y=0:eval=frame[bg];\
[1:v]format=rgba,scale=w='trunc(iw*(0.62+0.38*(1-pow(min(1,max(0,1-t/0.24)),3)))/2)*2':h='trunc(ih*(0.62+0.38*(1-pow(min(1,max(0,1-t/0.24)),3)))/2)*2':eval=frame:flags=bilinear[sp];\
[bg][sp]overlay=x='(W-w)/2':y='(H-h)/2+60*pow(min(1,max(0,1-t/0.24)),3)':eval=frame[v1];\
[v1][2:v]overlay=x='-mod((t+8.6)*420,1920)':y=0:eval=frame[v2];\
[v2][3:v]overlay=x='-1920+mod((t+8.6)*420,1920)':y=1028:eval=frame[vout]" \
  -map "[vout]" -frames:v 126 "${ENC[@]}" "$SEGS/s4c.mp4"
echo "s4c ok"

# Seg 5: 12.80 - 15.20s (72 frames) Smart repeat split
ffmpeg -y -hide_banner -loglevel error \
  -loop 1 -framerate 30 -t 2.4 -i "$ASSETS/sr_full.png" \
  -loop 1 -framerate 30 -t 2.4 -i "$ASSETS/marquee_volt.png" \
  -loop 1 -framerate 30 -t 2.4 -i "$ASSETS/marquee_dark.png" \
  -f lavfi -t 2.4 -i "color=c=#0B0B0F:s=1920x1080:r=30" \
  -f lavfi -t 0.1 -i "color=c=#F4F3EE:s=1920x1080:r=30" \
  -filter_complex "\
[3:v]format=rgba[bg];\
[bg][0:v]overlay=x='1920*pow(min(1,max(0,1-t/0.18)),3)':y=0:eval=frame[v1];\
[4:v]format=rgba,colorchannelmixer=aa=0.65[fw];\
[v1][fw]overlay=0:0:eof_action=pass:enable='between(t,0,0.07)'[v2];\
[v2][1:v]overlay=x='-mod((t+12.8)*420,1920)':y=0:eval=frame[v3];\
[v3][2:v]overlay=x='-1920+mod((t+12.8)*420,1920)':y=1028:eval=frame[vout]" \
  -map "[vout]" -frames:v 72 "${ENC[@]}" "$SEGS/s5.mp4"
echo "s5 ok"

# Seg 6: 15.20 - 17.60s (72 frames) Community base (stark paper white)
ffmpeg -y -hide_banner -loglevel error \
  -loop 1 -framerate 30 -t 2.4 -i "$ASSETS/cm_head.png" \
  -loop 1 -framerate 30 -t 2.4 -i "$ASSETS/cm_step_0.png" \
  -loop 1 -framerate 30 -t 2.4 -i "$ASSETS/cm_step_1.png" \
  -loop 1 -framerate 30 -t 2.4 -i "$ASSETS/cm_step_2.png" \
  -loop 1 -framerate 30 -t 2.4 -i "$ASSETS/cm_bar.png" \
  -loop 1 -framerate 30 -t 2.4 -i "$ASSETS/marquee_volt.png" \
  -loop 1 -framerate 30 -t 2.4 -i "$ASSETS/marquee_dark.png" \
  -f lavfi -t 2.4 -i "color=c=#F4F3EE:s=1920x1080:r=30" \
  -filter_complex "\
[7:v]format=rgba[bg];\
[bg][0:v]overlay=x='80*pow(min(1,max(0,1-t/0.16)),3)':y=86:eval=frame[v0];\
[v0][1:v]overlay=x=90:y='412+160*pow(min(1,max(0,1-(t-0.04)/0.16)),3)':eval=frame:enable='gte(t,0.04)'[v1];\
[v1][2:v]overlay=x=690:y='412+160*pow(min(1,max(0,1-(t-0.40)/0.16)),3)':eval=frame:enable='gte(t,0.40)'[v2];\
[v2][3:v]overlay=x=1290:y='412+160*pow(min(1,max(0,1-(t-0.80)/0.16)),3)':eval=frame:enable='gte(t,0.80)'[v3];\
[v3][4:v]overlay=x=90:y='852+140*pow(min(1,max(0,1-(t-1.16)/0.16)),3)':eval=frame:enable='gte(t,1.16)'[v4];\
[v4][5:v]overlay=x='-mod((t+15.2)*420,1920)':y=0:eval=frame[v5];\
[v5][6:v]overlay=x='-1920+mod((t+15.2)*420,1920)':y=1028:eval=frame[vout]" \
  -map "[vout]" -frames:v 72 "${ENC[@]}" "$SEGS/s6.mp4"
echo "s6 ok"

# Seg 7: 17.60 - 20.00s (72 frames) Triple beat-stab countdown
ffmpeg -y -hide_banner -loglevel error \
  -loop 1 -framerate 30 -t 0.8 -i "$ASSETS/cd_1.png" \
  -loop 1 -framerate 30 -t 0.8 -i "$ASSETS/cd_2.png" \
  -loop 1 -framerate 30 -t 0.8 -i "$ASSETS/cd_3.png" \
  -f lavfi -t 2.4 -i "color=c=#0B0B0F:s=1920x1080:r=30" \
  -filter_complex "\
[0:v]format=rgba,scale=w='trunc(iw*(1.20-0.20*(1-pow(min(1,max(0,1-t/0.18)),3)))/2)*2':h='trunc(ih*(1.20-0.20*(1-pow(min(1,max(0,1-t/0.18)),3)))/2)*2':eval=frame:flags=bilinear[c1];\
[1:v]format=rgba,scale=w='trunc(iw*(1.20-0.20*(1-pow(min(1,max(0,1-t/0.18)),3)))/2)*2':h='trunc(ih*(1.20-0.20*(1-pow(min(1,max(0,1-t/0.18)),3)))/2)*2':eval=frame:flags=bilinear,setpts=PTS-STARTPTS+0.8/TB[c2];\
[2:v]format=rgba,scale=w='trunc(iw*(1.22-0.22*(1-pow(min(1,max(0,1-t/0.18)),3)))/2)*2':h='trunc(ih*(1.22-0.22*(1-pow(min(1,max(0,1-t/0.18)),3)))/2)*2':eval=frame:flags=bilinear,setpts=PTS-STARTPTS+1.6/TB[c3];\
[3:v]format=rgba[bg];\
[bg][c1]overlay=x='(W-w)/2':y='(H-h)/2':eval=frame:eof_action=pass[v1];\
[v1][c2]overlay=x='(W-w)/2':y='(H-h)/2':eval=frame:eof_action=pass[v2];\
[v2][c3]overlay=x='(W-w)/2':y='(H-h)/2':eval=frame:eof_action=pass[vout]" \
  -map "[vout]" -frames:v 72 "${ENC[@]}" "$SEGS/s7.mp4"
echo "s7 ok"

# Seg 8: 20.00 - 25.00s (150 frames) Epic finale + creator credit + post-credit stinger
ffmpeg -y -hide_banner -loglevel error \
  -loop 1 -framerate 30 -t 5.0 -i "$ASSETS/bg_stripes_dark.png" \
  -loop 1 -framerate 30 -t 0.8 -i "$ASSETS/fin_shock.png" \
  -loop 1 -framerate 30 -t 2.8 -i "$ASSETS/fin_brand.png" \
  -loop 1 -framerate 30 -t 2.2 -i "$ASSETS/fin_stinger.png" \
  -loop 1 -framerate 30 -t 5.0 -i "$ASSETS/fin_credit.png" \
  -f lavfi -t 5.0 -i "color=c=#0B0B0F:s=1920x1080:r=30" \
  -f lavfi -t 0.12 -i "color=c=#D8FF2A:s=1920x1080:r=30" \
  -filter_complex "\
[5:v]format=rgba[d];[d][0:v]overlay=x='-mod((t+20)*200,128)':y=0:eval=frame[bg];\
[1:v]format=rgba,split=2[sha][shb];\
[sha]scale=w='trunc(iw*(0.28+1.85*(1-pow(min(1,max(0,1-t/0.75)),2.2)))/2)*2':h='trunc(ih*(0.28+1.85*(1-pow(min(1,max(0,1-t/0.75)),2.2)))/2)*2':eval=frame:flags=bilinear,fade=t=out:st=0.42:d=0.33:alpha=1[sh1];\
[shb]scale=w='trunc(iw*(0.28+1.95*(1-pow(min(1,max(0,1-t/0.78)),2.2)))/2)*2':h='trunc(ih*(0.28+1.95*(1-pow(min(1,max(0,1-t/0.78)),2.2)))/2)*2':eval=frame:flags=bilinear,fade=t=out:st=0.42:d=0.36:alpha=1,setpts=PTS-STARTPTS+2.8/TB[sh2];\
[2:v]format=rgba,scale=w='trunc(iw*(0.86+0.14*(1-pow(min(1,max(0,1-t/0.24)),3)))/2)*2':h='trunc(ih*(0.86+0.14*(1-pow(min(1,max(0,1-t/0.24)),3)))/2)*2':eval=frame:flags=bilinear[fb];\
[3:v]format=rgba,scale=w='trunc(iw*(1.18-0.18*(1-pow(min(1,max(0,1-t/0.22)),3)))/2)*2':h='trunc(ih*(1.18-0.18*(1-pow(min(1,max(0,1-t/0.22)),3)))/2)*2':eval=frame:flags=bilinear,setpts=PTS-STARTPTS+2.8/TB[fs];\
[6:v]format=rgba,colorchannelmixer=aa=0.65,split=2[fl1][fl2];\
[fl2]setpts=PTS-STARTPTS+2.8/TB[fl2s];\
[bg][sh1]overlay=x='(W-w)/2':y='(H-h)/2':eval=frame:eof_action=pass[v1];\
[v1][fb]overlay=x='(W-w)/2':y='(H-h)/2':eval=frame:eof_action=pass[v2];\
[v2][sh2]overlay=x='(W-w)/2':y='(H-h)/2':eval=frame:eof_action=pass[v3];\
[v3][fs]overlay=x='(W-w)/2':y='(H-h)/2':eval=frame:eof_action=pass[v4];\
[v4][4:v]overlay=x=440:y='904+90*pow(min(1,max(0,1-(t-0.16)/0.22)),3)':eval=frame:enable='gte(t,0.16)'[v5];\
[v5][fl1]overlay=0:0:eof_action=pass:enable='between(t,0,0.08)'[v6];\
[v6][fl2s]overlay=0:0:eof_action=pass:enable='between(t,2.8,2.88)'[v7];\
[v7]fade=t=out:st=4.62:d=0.38:color=#0B0B0F[vout]" \
  -map "[vout]" -frames:v 150 "${ENC[@]}" "$SEGS/s8.mp4"
echo "s8 ok"

# Final concat + progress bar + universal MP4 encode with 150 BPM audio
cat > "$SEGS/concat.txt" <<EOF
file '$SEGS/s1.mp4'
file '$SEGS/s2.mp4'
file '$SEGS/s3.mp4'
file '$SEGS/s4a.mp4'
file '$SEGS/s4b.mp4'
file '$SEGS/s4c.mp4'
file '$SEGS/s5.mp4'
file '$SEGS/s6.mp4'
file '$SEGS/s7.mp4'
file '$SEGS/s8.mp4'
EOF

ffmpeg -y -hide_banner -loglevel warning \
  -f concat -safe 0 -i "$SEGS/concat.txt" \
  -f lavfi -t 25.0 -i "color=c=#D8FF2A:s=1920x8:r=30" \
  -i "$AUDIO" \
  -filter_complex "[0:v][1:v]overlay=x='-1920+1920*t/25':y=1072:eval=frame,setsar=1,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[vout]" \
  -map "[vout]" -map 2:a \
  -c:v libx264 -profile:v main -level:v 4.0 -pix_fmt yuv420p -preset medium -crf 18 -g 60 -keyint_min 30 -sc_threshold 0 \
  -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -tag:v avc1 -brand mp42 \
  -c:a aac -profile:a aac_low -b:a 192k -ar 48000 -ac 2 \
  -movflags +faststart \
  -t 25.0 \
  "$OUT"

echo "Done! Rendered $OUT"
ls -lh "$OUT"
ffprobe -v error -show_entries format=duration,size,format_name:format_tags=major_brand,compatible_brands:stream=codec_name,profile,level,pix_fmt,color_range,color_space,color_primaries,color_transfer,sample_aspect_ratio,width,height,r_frame_rate,sample_rate,channels "$OUT"
