#!/usr/bin/env bash
set -euo pipefail

TMP_DIR="${PROMO_TMP:-/tmp/build_promo}"
ASSETS="${PROMO_ASSETS:-$TMP_DIR/assets}"
AUDIO="$TMP_DIR/soundtrack.wav"
OUT="${1:-scripts/build_promo/videos/orfografika-v2-30s.mp4}"

mkdir -p "$(dirname "$OUT")" "$TMP_DIR" "$ASSETS"

python3 "$(dirname "$0")/generate_audio.py"
python3 "$(dirname "$0")/generate_assets.py"

cat > "$TMP_DIR/filter.txt" <<'EOF'
[0:v]format=rgba[bg];
[1:v]format=rgba,colorchannelmixer=aa=0.55[orb1];
[2:v]format=rgba,colorchannelmixer=aa=0.50[orb2];
[3:v]format=rgba,colorchannelmixer=aa=0.40[orb3];
[bg][orb1]overlay=x='-180+140*sin(t*0.45)':y='-140+90*cos(t*0.35)':eval=frame[b1];
[b1][orb2]overlay=x='1120+130*cos(t*0.40)':y='280+120*sin(t*0.38)':eval=frame[b2];
[b2][orb3]overlay=x='540+190*sin(t*0.50+1.1)':y='460-90*cos(t*0.42)':eval=frame[base];

[4:v]format=rgba,fade=t=in:st=0:d=0.28:alpha=1,fade=t=out:st=2.50:d=0.28:alpha=1,setpts=PTS-STARTPTS+0.02/TB[s1h];
[5:v]format=rgba,fade=t=in:st=0:d=0.30:alpha=1,fade=t=out:st=1.40:d=0.28:alpha=1,setpts=PTS-STARTPTS+1.12/TB[s1s];
[6:v]format=rgba,fade=t=in:st=0:d=0.18:alpha=1,fade=t=out:st=2.28:d=0.27:alpha=1,setpts=PTS-STARTPTS+0.25/TB[c0];
[7:v]format=rgba,fade=t=in:st=0:d=0.18:alpha=1,fade=t=out:st=2.14:d=0.27:alpha=1,setpts=PTS-STARTPTS+0.39/TB[c1];
[8:v]format=rgba,fade=t=in:st=0:d=0.18:alpha=1,fade=t=out:st=2.00:d=0.27:alpha=1,setpts=PTS-STARTPTS+0.53/TB[c2];
[9:v]format=rgba,fade=t=in:st=0:d=0.18:alpha=1,fade=t=out:st=1.86:d=0.27:alpha=1,setpts=PTS-STARTPTS+0.67/TB[c3];
[10:v]format=rgba,fade=t=in:st=0:d=0.18:alpha=1,fade=t=out:st=1.72:d=0.27:alpha=1,setpts=PTS-STARTPTS+0.81/TB[c4];
[11:v]format=rgba,fade=t=in:st=0:d=0.18:alpha=1,fade=t=out:st=1.58:d=0.27:alpha=1,setpts=PTS-STARTPTS+0.95/TB[c5];

[base][s1h]overlay=x=210:y='155+42*pow(max(0,1-(t-0.02)/0.38),3)':eval=frame:enable='between(t,0.02,2.80)'[v1];
[v1][c0]overlay=x=402:y='412+30*pow(max(0,1-(t-0.25)/0.24),3)':eval=frame:enable='between(t,0.25,2.80)'[v2];
[v2][c1]overlay=x=810:y='412+30*pow(max(0,1-(t-0.39)/0.24),3)':eval=frame:enable='between(t,0.39,2.80)'[v3];
[v3][c2]overlay=x=1178:y='412+30*pow(max(0,1-(t-0.53)/0.24),3)':eval=frame:enable='between(t,0.53,2.80)'[v4];
[v4][c3]overlay=x=447:y='526+30*pow(max(0,1-(t-0.67)/0.24),3)':eval=frame:enable='between(t,0.67,2.80)'[v5];
[v5][c4]overlay=x=765:y='526+30*pow(max(0,1-(t-0.81)/0.24),3)':eval=frame:enable='between(t,0.81,2.80)'[v6];
[v6][c5]overlay=x=1143:y='526+30*pow(max(0,1-(t-0.95)/0.24),3)':eval=frame:enable='between(t,0.95,2.80)'[v7];
[v7][s1s]overlay=x=210:y='705+34*pow(max(0,1-(t-1.12)/0.34),3)':eval=frame:enable='between(t,1.12,2.80)'[v8];

[12:v]format=rgba,fade=t=in:st=0:d=0.25:alpha=1,fade=t=out:st=2.14:d=0.26:alpha=1,setpts=PTS-STARTPTS+2.80/TB[s2l];
[13:v]format=rgba,fade=t=in:st=0:d=0.28:alpha=1,fade=t=out:st=1.92:d=0.26:alpha=1,setpts=PTS-STARTPTS+3.02/TB[s2s];
[14:v]format=rgba,fade=t=in:st=0:d=0.22:alpha=1,fade=t=out:st=1.64:d=0.26:alpha=1,setpts=PTS-STARTPTS+3.30/TB[st1];
[15:v]format=rgba,fade=t=in:st=0:d=0.22:alpha=1,fade=t=out:st=1.19:d=0.26:alpha=1,setpts=PTS-STARTPTS+3.75/TB[st2];
[16:v]format=rgba,fade=t=in:st=0:d=0.22:alpha=1,fade=t=out:st=0.74:d=0.26:alpha=1,setpts=PTS-STARTPTS+4.20/TB[st3];

[v8][s2l]overlay=x=260:y='185+45*pow(max(0,1-(t-2.80)/0.34),3)':eval=frame:enable='between(t,2.80,5.20)'[v9];
[v9][s2s]overlay=x=310:y='510+26*pow(max(0,1-(t-3.02)/0.30),3)':eval=frame:enable='between(t,3.02,5.20)'[v10];
[v10][st1]overlay=x=310:y='650+48*pow(max(0,1-(t-3.30)/0.30),3)':eval=frame:enable='between(t,3.30,5.20)'[v11];
[v11][st2]overlay=x=755:y='650+48*pow(max(0,1-(t-3.75)/0.30),3)':eval=frame:enable='between(t,3.75,5.20)'[v12];
[v12][st3]overlay=x=1200:y='650+48*pow(max(0,1-(t-4.20)/0.30),3)':eval=frame:enable='between(t,4.20,5.20)'[v13];

[17:v]format=rgba,fade=t=in:st=0:d=0.22:alpha=1,fade=t=out:st=2.74:d=0.26:alpha=1,setpts=PTS-STARTPTS+5.20/TB[s3lbl];
[18:v]format=rgba,fade=t=in:st=0:d=0.22:alpha=1,fade=t=out:st=1.18:d=0.14:alpha=1,setpts=PTS-STARTPTS+5.20/TB[s3b];
[19:v]format=rgba,fade=t=in:st=0:d=0.16:alpha=1,fade=t=out:st=1.54:d=0.26:alpha=1,setpts=PTS-STARTPTS+6.40/TB[s3a];

[v13][s3lbl]overlay=x=470:y='116+22*pow(max(0,1-(t-5.20)/0.28),3)':eval=frame:enable='between(t,5.20,8.20)'[v14];
[v14][s3b]overlay=x=280:y='210+52*pow(max(0,1-(t-5.20)/0.34),3)':eval=frame:enable='between(t,5.20,6.52)'[v15];
[v15][s3a]overlay=x=280:y='210+12*pow(max(0,1-(t-6.40)/0.22),3)':eval=frame:enable='between(t,6.40,8.20)'[v16];

[20:v]format=rgba,fade=t=in:st=0:d=0.22:alpha=1,fade=t=out:st=6.45:d=0.30:alpha=1,setpts=PTS-STARTPTS+8.20/TB[s4lbl];
[21:v]format=rgba,fade=t=in:st=0:d=0.22:alpha=1,fade=t=out:st=0.96:d=0.14:alpha=1,setpts=PTS-STARTPTS+8.20/TB[s4b];
[22:v]format=rgba,fade=t=in:st=0:d=0.14:alpha=1,fade=t=out:st=5.48:d=0.32:alpha=1,setpts=PTS-STARTPTS+9.18/TB[s4w];
[23:v]format=rgba,fade=t=in:st=0:d=0.20:alpha=1,fade=t=out:st=1.42:d=0.24:alpha=1,setpts=PTS-STARTPTS+9.62/TB[s4p];

[v16][s4lbl]overlay=x=420:y='86+20*pow(max(0,1-(t-8.20)/0.28),3)':eval=frame:enable='between(t,8.20,14.95)'[v17];
[v17][s4b]overlay=x=280:y='168+52*pow(max(0,1-(t-8.20)/0.34),3)':eval=frame:enable='between(t,8.20,9.30)'[v18];
[v18][s4w]overlay=x='280+14*sin((t-9.18)*48)*exp(-(t-9.18)*9)':y=168:eval=frame:enable='between(t,9.18,14.98)'[v19];
[v19][s4p]overlay=x=480:y='932+38*pow(max(0,1-(t-9.62)/0.28),3)':eval=frame:enable='between(t,9.62,11.28)'[v20];

[24:v]format=rgba,fade=t=in:st=0:d=0.28:alpha=1,fade=t=out:st=3.50:d=0.32:alpha=1,setpts=PTS-STARTPTS+11.16/TB[s4dim];
[25:v]format=rgba,scale=w='trunc(iw*(0.72+0.28*(1-pow(max(0,1-t/0.40),3)))/2)*2':h='trunc(ih*(0.72+0.28*(1-pow(max(0,1-t/0.40),3)))/2)*2':eval=frame:flags=bilinear,fade=t=in:st=0:d=0.26:alpha=1,fade=t=out:st=3.48:d=0.30:alpha=1,setpts=PTS-STARTPTS+11.20/TB[s4spot];
[26:v]format=rgba,fade=t=in:st=0:d=0.24:alpha=1,fade=t=out:st=2.08:d=0.30:alpha=1,setpts=PTS-STARTPTS+12.60/TB[s4sp];

[v20][s4dim]overlay=x=0:y=0:eval=frame:enable='between(t,11.16,14.98)'[v20a];
[v20a][s4spot]overlay=x='(W-w)/2':y='(H-h)/2+16+110*pow(max(0,1-(t-11.20)/0.40),3)':eval=frame:enable='between(t,11.20,14.98)'[v20b];
[v20b][s4sp]overlay=x=370:y='676+26*pow(max(0,1-(t-12.60)/0.26),3)':eval=frame:enable='between(t,12.60,14.98)'[v20c];

[27:v]format=rgba,fade=t=in:st=0:d=0.18:alpha=1,fade=t=out:st=2.38:d=0.22:alpha=1,setpts=PTS-STARTPTS+15.00/TB[s5lbl];
[28:v]format=rgba,fade=t=in:st=0:d=0.11:alpha=1,fade=t=out:st=0.56:d=0.11:alpha=1,setpts=PTS-STARTPTS+15.00/TB[m1];
[29:v]format=rgba,fade=t=in:st=0:d=0.11:alpha=1,fade=t=out:st=0.56:d=0.11:alpha=1,setpts=PTS-STARTPTS+15.65/TB[m2];
[30:v]format=rgba,fade=t=in:st=0:d=0.11:alpha=1,fade=t=out:st=0.56:d=0.11:alpha=1,setpts=PTS-STARTPTS+16.30/TB[m3];
[31:v]format=rgba,fade=t=in:st=0:d=0.11:alpha=1,fade=t=out:st=0.53:d=0.14:alpha=1,setpts=PTS-STARTPTS+16.95/TB[m4];

[v20c][s5lbl]overlay=x=450:y=200:eval=frame:enable='between(t,15.00,17.60)'[v21];
[v21][m1]overlay=x='300+120*pow(max(0,1-(t-15.00)/0.18),3)':y=320:eval=frame:enable='between(t,15.00,15.67)'[v22];
[v22][m2]overlay=x='300+120*pow(max(0,1-(t-15.65)/0.18),3)':y=320:eval=frame:enable='between(t,15.65,16.32)'[v23];
[v23][m3]overlay=x='300+120*pow(max(0,1-(t-16.30)/0.18),3)':y=320:eval=frame:enable='between(t,16.30,16.97)'[v24];
[v24][m4]overlay=x='300+120*pow(max(0,1-(t-16.95)/0.18),3)':y=320:eval=frame:enable='between(t,16.95,17.62)'[v25];

[32:v]format=rgba,fade=t=in:st=0:d=0.22:alpha=1,fade=t=out:st=2.92:d=0.26:alpha=1,setpts=PTS-STARTPTS+17.62/TB[s6t];
[33:v]format=rgba,fade=t=in:st=0:d=0.24:alpha=1,fade=t=out:st=2.86:d=0.26:alpha=1,setpts=PTS-STARTPTS+17.68/TB[sb1];
[34:v]format=rgba,fade=t=in:st=0:d=0.24:alpha=1,fade=t=out:st=2.59:d=0.26:alpha=1,setpts=PTS-STARTPTS+17.95/TB[sb2];
[35:v]format=rgba,fade=t=in:st=0:d=0.24:alpha=1,fade=t=out:st=2.34:d=0.26:alpha=1,setpts=PTS-STARTPTS+18.20/TB[sb3];
[36:v]format=rgba,fade=t=in:st=0:d=0.18:alpha=1,fade=t=out:st=1.54:d=0.26:alpha=1,setpts=PTS-STARTPTS+19.00/TB[sto];

[v25][s6t]overlay=x=210:y='104+26*pow(max(0,1-(t-17.62)/0.28),3)':eval=frame:enable='between(t,17.62,20.80)'[v26];
[v26][sb1]overlay=x=162:y='248+44*pow(max(0,1-(t-17.68)/0.30),3)':eval=frame:enable='between(t,17.68,20.80)'[v27];
[v27][sb2]overlay=x=162:y='602+44*pow(max(0,1-(t-17.95)/0.30),3)':eval=frame:enable='between(t,17.95,20.80)'[v28];
[v28][sb3]overlay=x=1098:y='248+44*pow(max(0,1-(t-18.20)/0.30),3)':eval=frame:enable='between(t,18.20,20.80)'[v29];
[v29][sto]overlay=x='1098+42*pow(max(0,1-(t-19.00)/0.24),3)':y=724:eval=frame:enable='between(t,19.00,20.80)'[v30];

[37:v]format=rgba,fade=t=in:st=0:d=0.22:alpha=1,fade=t=out:st=3.12:d=0.26:alpha=1,setpts=PTS-STARTPTS+20.82/TB[cm_l];
[38:v]format=rgba,fade=t=in:st=0:d=0.28:alpha=1,fade=t=out:st=3.08:d=0.26:alpha=1,setpts=PTS-STARTPTS+20.86/TB[cm_h];
[39:v]format=rgba,fade=t=in:st=0:d=0.22:alpha=1,fade=t=out:st=2.50:d=0.26:alpha=1,setpts=PTS-STARTPTS+21.44/TB[cm_1];
[40:v]format=rgba,fade=t=in:st=0:d=0.22:alpha=1,fade=t=out:st=2.14:d=0.26:alpha=1,setpts=PTS-STARTPTS+21.80/TB[cm_2];
[41:v]format=rgba,fade=t=in:st=0:d=0.22:alpha=1,fade=t=out:st=1.78:d=0.26:alpha=1,setpts=PTS-STARTPTS+22.16/TB[cm_3];
[42:v]format=rgba,fade=t=in:st=0:d=0.18:alpha=1,fade=t=out:st=2.30:d=0.26:alpha=1,setpts=PTS-STARTPTS+21.64/TB[cm_a1];
[43:v]format=rgba,fade=t=in:st=0:d=0.18:alpha=1,fade=t=out:st=1.94:d=0.26:alpha=1,setpts=PTS-STARTPTS+22.00/TB[cm_a2];
[44:v]format=rgba,fade=t=in:st=0:d=0.26:alpha=1,fade=t=out:st=1.40:d=0.26:alpha=1,setpts=PTS-STARTPTS+22.54/TB[cm_p];

[v30][cm_l]overlay=x=370:y='116+20*pow(max(0,1-(t-20.82)/0.28),3)':eval=frame:enable='between(t,20.82,24.20)'[v30a];
[v30a][cm_h]overlay=x=160:y='196+30*pow(max(0,1-(t-20.86)/0.34),3)':eval=frame:enable='between(t,20.86,24.20)'[v30b];
[v30b][cm_1]overlay=x=176:y='430+46*pow(max(0,1-(t-21.44)/0.30),3)':eval=frame:enable='between(t,21.44,24.20)'[v30c];
[v30c][cm_a1]overlay=x=654:y=543:eval=frame:enable='between(t,21.64,24.20)'[v30d];
[v30d][cm_2]overlay=x=730:y='430+46*pow(max(0,1-(t-21.80)/0.30),3)':eval=frame:enable='between(t,21.80,24.20)'[v30e];
[v30e][cm_a2]overlay=x=1208:y=543:eval=frame:enable='between(t,22.00,24.20)'[v30f];
[v30f][cm_3]overlay=x=1284:y='430+46*pow(max(0,1-(t-22.16)/0.30),3)':eval=frame:enable='between(t,22.16,24.20)'[v30g];
[v30g][cm_p]overlay=x=490:y='792+34*pow(max(0,1-(t-22.54)/0.30),3)':eval=frame:enable='between(t,22.54,24.20)'[v30h];

[45:v]format=rgba,fade=t=in:st=0:d=0.28:alpha=1,fade=t=out:st=2.50:d=0.30:alpha=1,setpts=PTS-STARTPTS+24.20/TB[s7c];
[46:v]format=rgba,fade=t=in:st=0:d=0.28:alpha=1,fade=t=out:st=1.96:d=0.30:alpha=1,setpts=PTS-STARTPTS+24.74/TB[s7cr];

[v30h][s7c]overlay=x=210:y='162+38*pow(max(0,1-(t-24.20)/0.34),3)':eval=frame:enable='between(t,24.20,27.02)'[v31];
[v31][s7cr]overlay=x=510:y='820+26*pow(max(0,1-(t-24.74)/0.32),3)':eval=frame:enable='between(t,24.74,27.02)'[v32];

[47:v]format=rgba,scale=w='trunc(iw*(0.28+1.55*(1-pow(max(0,1-t/1.85),2.4)))/2)*2':h='trunc(ih*(0.28+1.55*(1-pow(max(0,1-t/1.85),2.4)))/2)*2':eval=frame:flags=bilinear,fade=t=in:st=0:d=0.12:alpha=1,fade=t=out:st=0.55:d=1.30:alpha=1,setpts=PTS-STARTPTS+27.00/TB[ep_ring];
[48:v]format=rgba,fade=t=in:st=0:d=0.18:alpha=1,fade=t=out:st=1.95:d=0.80:alpha=1,setpts=PTS-STARTPTS+27.02/TB[ep_beam];
[49:v]format=rgba,scale=w='trunc(iw*(0.84+0.16*(1-pow(max(0,1-t/0.55),3)))/2)*2':h='trunc(ih*(0.84+0.16*(1-pow(max(0,1-t/0.55),3)))/2)*2':eval=frame:flags=bilinear,fade=t=in:st=0:d=0.30:alpha=1,fade=t=out:st=2.36:d=0.64:alpha=1,setpts=PTS-STARTPTS+27.02/TB[ep_txt];

[v32][ep_ring]overlay=x='(W-w)/2':y='(H-h)/2':eval=frame:enable='between(t,27.00,28.90)'[v33];
[v33][ep_beam]overlay=x=0:y=466:eval=frame:enable='between(t,27.02,29.85)'[v34];
[v34][ep_txt]overlay=x='(W-w)/2':y='(H-h)/2+10':eval=frame:enable='between(t,27.02,30.00)'[v35];

[50:v]format=rgba[pbar];
[v35][pbar]overlay=x='-1920+1920*t/30':y=1074:eval=frame[vprog];
[vprog]fade=t=out:st=29.38:d=0.62:color=#060911,setsar=1,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[vout]
EOF

ffmpeg -y -hide_banner -loglevel warning \
  -loop 1 -framerate 30 -t 30.0 -i "$ASSETS/bg.png" \
  -loop 1 -framerate 30 -t 30.0 -i "$ASSETS/orb_sky.png" \
  -loop 1 -framerate 30 -t 30.0 -i "$ASSETS/orb_indigo.png" \
  -loop 1 -framerate 30 -t 30.0 -i "$ASSETS/orb_emerald.png" \
  -loop 1 -framerate 30 -t 2.80 -i "$ASSETS/s1_headline.png" \
  -loop 1 -framerate 30 -t 1.70 -i "$ASSETS/s1_sub.png" \
  -loop 1 -framerate 30 -t 2.57 -i "$ASSETS/s1_chip_0.png" \
  -loop 1 -framerate 30 -t 2.43 -i "$ASSETS/s1_chip_1.png" \
  -loop 1 -framerate 30 -t 2.29 -i "$ASSETS/s1_chip_2.png" \
  -loop 1 -framerate 30 -t 2.15 -i "$ASSETS/s1_chip_3.png" \
  -loop 1 -framerate 30 -t 2.01 -i "$ASSETS/s1_chip_4.png" \
  -loop 1 -framerate 30 -t 1.87 -i "$ASSETS/s1_chip_5.png" \
  -loop 1 -framerate 30 -t 2.42 -i "$ASSETS/s2_logo.png" \
  -loop 1 -framerate 30 -t 2.20 -i "$ASSETS/s2_sub.png" \
  -loop 1 -framerate 30 -t 1.92 -i "$ASSETS/s2_stat_1.png" \
  -loop 1 -framerate 30 -t 1.47 -i "$ASSETS/s2_stat_2.png" \
  -loop 1 -framerate 30 -t 1.02 -i "$ASSETS/s2_stat_3.png" \
  -loop 1 -framerate 30 -t 3.02 -i "$ASSETS/s3_label.png" \
  -loop 1 -framerate 30 -t 1.34 -i "$ASSETS/s3_card_before.png" \
  -loop 1 -framerate 30 -t 1.82 -i "$ASSETS/s3_card_after.png" \
  -loop 1 -framerate 30 -t 6.77 -i "$ASSETS/s4_label.png" \
  -loop 1 -framerate 30 -t 1.12 -i "$ASSETS/s4_card_before.png" \
  -loop 1 -framerate 30 -t 5.82 -i "$ASSETS/s4_card_wrong.png" \
  -loop 1 -framerate 30 -t 1.68 -i "$ASSETS/s4_recovery_pill.png" \
  -loop 1 -framerate 30 -t 3.84 -i "$ASSETS/s4_dim.png" \
  -loop 1 -framerate 30 -t 3.80 -i "$ASSETS/s4_spotlight.png" \
  -loop 1 -framerate 30 -t 2.40 -i "$ASSETS/s4_spotlight_pill.png" \
  -loop 1 -framerate 30 -t 2.62 -i "$ASSETS/s5_label.png" \
  -loop 1 -framerate 30 -t 0.69 -i "$ASSETS/s5_card_1.png" \
  -loop 1 -framerate 30 -t 0.69 -i "$ASSETS/s5_card_2.png" \
  -loop 1 -framerate 30 -t 0.69 -i "$ASSETS/s5_card_3.png" \
  -loop 1 -framerate 30 -t 0.69 -i "$ASSETS/s5_card_4.png" \
  -loop 1 -framerate 30 -t 3.20 -i "$ASSETS/s6_title.png" \
  -loop 1 -framerate 30 -t 3.14 -i "$ASSETS/s6_bento_1.png" \
  -loop 1 -framerate 30 -t 2.87 -i "$ASSETS/s6_bento_2.png" \
  -loop 1 -framerate 30 -t 2.62 -i "$ASSETS/s6_bento_3.png" \
  -loop 1 -framerate 30 -t 1.82 -i "$ASSETS/s6_toast.png" \
  -loop 1 -framerate 30 -t 3.40 -i "$ASSETS/s7_comm_label.png" \
  -loop 1 -framerate 30 -t 3.36 -i "$ASSETS/s7_comm_header.png" \
  -loop 1 -framerate 30 -t 2.78 -i "$ASSETS/s7_comm_1.png" \
  -loop 1 -framerate 30 -t 2.42 -i "$ASSETS/s7_comm_2.png" \
  -loop 1 -framerate 30 -t 2.06 -i "$ASSETS/s7_comm_3.png" \
  -loop 1 -framerate 30 -t 2.58 -i "$ASSETS/s7_comm_arrow.png" \
  -loop 1 -framerate 30 -t 2.22 -i "$ASSETS/s7_comm_arrow.png" \
  -loop 1 -framerate 30 -t 1.68 -i "$ASSETS/s7_comm_pill.png" \
  -loop 1 -framerate 30 -t 2.84 -i "$ASSETS/s7_content.png" \
  -loop 1 -framerate 30 -t 2.28 -i "$ASSETS/s7_credit.png" \
  -loop 1 -framerate 30 -t 1.90 -i "$ASSETS/s7_shockwave.png" \
  -loop 1 -framerate 30 -t 2.84 -i "$ASSETS/s7_beam.png" \
  -loop 1 -framerate 30 -t 3.00 -i "$ASSETS/s7_epic.png" \
  -f lavfi -t 30.0 -i "color=c=#38BDF8@0.92:s=1920x6:r=30" \
  -i "$AUDIO" \
  -filter_complex_script "$TMP_DIR/filter.txt" \
  -map "[vout]" -map 51:a \
  -c:v libx264 -profile:v main -level:v 4.0 -pix_fmt yuv420p -preset medium -crf 18 -g 60 -keyint_min 30 -sc_threshold 0 \
  -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -tag:v avc1 -brand mp42 \
  -c:a aac -profile:a aac_low -b:a 192k -ar 48000 -ac 2 \
  -movflags +faststart \
  -t 30.0 \
  "$OUT"

echo "Done! Rendered $OUT"
ls -lh "$OUT"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate,channels,sample_rate -of default=noprint_wrappers=1 "$OUT"
