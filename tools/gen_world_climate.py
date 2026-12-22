#!/usr/bin/env python3
"""Writes world-time/cities.js: the city list of เวลารอบโลก plus each city's monthly
mean temperature 2001–2025 (NASA POWER climatology), used when
the live temperature can't be fetched. Edit CITIES, then re-run; cached in tools/.climate-cache.json."""
import json, time, subprocess, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
CACHE = ROOT / 'tools' / '.climate-cache.json'
# id, city, country, flag, landmark emoji, lat, lon, IANA zone
CITIES = """
bkk|กรุงเทพฯ|ไทย|🇹🇭|🛕|13.75|100.50|Asia/Bangkok
cnx|เชียงใหม่|ไทย|🇹🇭|⛰️|18.79|98.98|Asia/Bangkok
hkt|ภูเก็ต|ไทย|🇹🇭|🏝️|7.88|98.39|Asia/Bangkok
tyo|โตเกียว|ญี่ปุ่น|🇯🇵|🗼|35.68|139.69|Asia/Tokyo
spk|ซัปโปโร|ญี่ปุ่น|🇯🇵|⛄|43.06|141.35|Asia/Tokyo
sel|โซล|เกาหลีใต้|🇰🇷|🏯|37.57|126.98|Asia/Seoul
bjs|ปักกิ่ง|จีน|🇨🇳|🧱|39.90|116.41|Asia/Shanghai
sha|เซี่ยงไฮ้|จีน|🇨🇳|🏙️|31.23|121.47|Asia/Shanghai
hkg|ฮ่องกง|จีน|🇭🇰|🚢|22.32|114.17|Asia/Hong_Kong
mnl|มะนิลา|ฟิลิปปินส์|🇵🇭|🌴|14.60|120.98|Asia/Manila
han|ฮานอย|เวียดนาม|🇻🇳|🛵|21.03|105.85|Asia/Ho_Chi_Minh
vte|เวียงจันทน์|ลาว|🇱🇦|🛕|17.98|102.63|Asia/Vientiane
pnh|พนมเปญ|กัมพูชา|🇰🇭|🛕|11.56|104.92|Asia/Phnom_Penh
rgn|ย่างกุ้ง|พม่า|🇲🇲|🛕|16.84|96.17|Asia/Yangon
kul|กัวลาลัมเปอร์|มาเลเซีย|🇲🇾|🏙️|3.14|101.69|Asia/Kuala_Lumpur
sin|สิงคโปร์|สิงคโปร์|🇸🇬|🦁|1.35|103.82|Asia/Singapore
jkt|จาการ์ตา|อินโดนีเซีย|🇮🇩|🌋|-6.21|106.85|Asia/Jakarta
dps|บาหลี|อินโดนีเซีย|🇮🇩|🏄|-8.65|115.22|Asia/Makassar
del|นิวเดลี|อินเดีย|🇮🇳|🕌|28.61|77.21|Asia/Kolkata
bom|มุมไบ|อินเดีย|🇮🇳|🚂|19.08|72.88|Asia/Kolkata
ktm|กาฐมาณฑุ|เนปาล|🇳🇵|🏔️|27.72|85.32|Asia/Kathmandu
pbh|ทิมพู|ภูฏาน|🇧🇹|🐉|27.47|89.64|Asia/Thimphu
dac|ธากา|บังกลาเทศ|🇧🇩|🛺|23.81|90.41|Asia/Dhaka
dxb|ดูไบ|ยูเออี|🇦🇪|🐪|25.20|55.27|Asia/Dubai
thr|เตหะราน|อิหร่าน|🇮🇷|⛰️|35.69|51.39|Asia/Tehran
ist|อิสตันบูล|ตุรกี|🇹🇷|🕌|41.01|28.98|Europe/Istanbul
mow|มอสโก|รัสเซีย|🇷🇺|🏰|55.76|37.62|Europe/Moscow
vvo|วลาดีวอสตอก|รัสเซีย|🇷🇺|🐅|43.12|131.89|Asia/Vladivostok
lon|ลอนดอน|อังกฤษ|🇬🇧|🎡|51.51|-0.13|Europe/London
par|ปารีส|ฝรั่งเศส|🇫🇷|🗼|48.86|2.35|Europe/Paris
ber|เบอร์ลิน|เยอรมนี|🇩🇪|🐻|52.52|13.41|Europe/Berlin
rom|โรม|อิตาลี|🇮🇹|🏛️|41.90|12.50|Europe/Rome
mad|มาดริด|สเปน|🇪🇸|⚽|40.42|-3.70|Europe/Madrid
lis|ลิสบอน|โปรตุเกส|🇵🇹|⛵|38.72|-9.14|Europe/Lisbon
ams|อัมสเตอร์ดัม|เนเธอร์แลนด์|🇳🇱|🌷|52.37|4.90|Europe/Amsterdam
zrh|ซูริก|สวิตเซอร์แลนด์|🇨🇭|🏔️|47.38|8.54|Europe/Zurich
vie|เวียนนา|ออสเตรีย|🇦🇹|🎻|48.21|16.37|Europe/Vienna
ath|เอเธนส์|กรีซ|🇬🇷|🏛️|37.98|23.73|Europe/Athens
sto|สตอกโฮล์ม|สวีเดน|🇸🇪|⛵|59.33|18.07|Europe/Stockholm
osl|ออสโล|นอร์เวย์|🇳🇴|⛷️|59.91|10.75|Europe/Oslo
hel|เฮลซิงกิ|ฟินแลนด์|🇫🇮|🎅|60.17|24.94|Europe/Helsinki
rek|เรคยาวิก|ไอซ์แลนด์|🇮🇸|🌋|64.15|-21.94|Atlantic/Reykjavik
cai|ไคโร|อียิปต์|🇪🇬|🐫|30.04|31.24|Africa/Cairo
cmn|คาซาบลังกา|โมร็อกโก|🇲🇦|🕌|33.57|-7.59|Africa/Casablanca
acc|อักกรา|กานา|🇬🇭|🥁|5.60|-0.19|Africa/Accra
los|ลากอส|ไนจีเรีย|🇳🇬|🌊|6.52|3.38|Africa/Lagos
nbo|ไนโรบี|เคนยา|🇰🇪|🦒|-1.29|36.82|Africa/Nairobi
cpt|เคปทาวน์|แอฟริกาใต้|🇿🇦|🐧|-33.92|18.42|Africa/Johannesburg
tnr|อันตานานาริโว|มาดากัสการ์|🇲🇬|🐒|-18.88|47.51|Indian/Antananarivo
nyc|นิวยอร์ก|อเมริกา|🇺🇸|🗽|40.71|-74.01|America/New_York
chi|ชิคาโก|อเมริกา|🇺🇸|🏙️|41.88|-87.63|America/Chicago
den|เดนเวอร์|อเมริกา|🇺🇸|🏔️|39.74|-104.99|America/Denver
lax|ลอสแอนเจลิส|อเมริกา|🇺🇸|🎬|34.05|-118.24|America/Los_Angeles
anc|แองเคอเรจ|อเมริกา|🇺🇸|🐻|61.22|-149.90|America/Anchorage
hnl|โฮโนลูลู|อเมริกา|🇺🇸|🌺|21.31|-157.86|Pacific/Honolulu
yyz|โทรอนโต|แคนาดา|🇨🇦|🍁|43.65|-79.38|America/Toronto
yvr|แวนคูเวอร์|แคนาดา|🇨🇦|🐳|49.28|-123.12|America/Vancouver
mex|เม็กซิโกซิตี|เม็กซิโก|🇲🇽|🌮|19.43|-99.13|America/Mexico_City
hav|ฮาวานา|คิวบา|🇨🇺|🚗|23.11|-82.37|America/Havana
bog|โบโกตา|โคลอมเบีย|🇨🇴|☕|4.71|-74.07|America/Bogota
lim|ลิมา|เปรู|🇵🇪|🦙|-12.05|-77.04|America/Lima
mao|มาเนาส์|บราซิล|🇧🇷|🐒|-3.12|-60.02|America/Manaus
rio|รีโอเดจาเนโร|บราซิล|🇧🇷|⚽|-22.91|-43.17|America/Sao_Paulo
eze|บัวโนสไอเรส|อาร์เจนตินา|🇦🇷|💃|-34.60|-58.38|America/Argentina/Buenos_Aires
scl|ซันติอาโก|ชิลี|🇨🇱|🏔️|-33.45|-70.67|America/Santiago
goh|นุก|กรีนแลนด์|🇬🇱|🧊|64.18|-51.69|America/Nuuk
syd|ซิดนีย์|ออสเตรเลีย|🇦🇺|🦘|-33.87|151.21|Australia/Sydney
per|เพิร์ท|ออสเตรเลีย|🇦🇺|🐨|-31.95|115.86|Australia/Perth
akl|โอ๊คแลนด์|นิวซีแลนด์|🇳🇿|🥝|-36.85|174.76|Pacific/Auckland
suv|ซูวา|ฟิจิ|🇫🇯|🥥|-18.14|178.44|Pacific/Fiji
cxi|คิริติมาติ|คิริบาส|🇰🇮|🐠|1.87|-157.36|Pacific/Kiritimati
ppg|ปาโกปาโก|อเมริกันซามัว|🇦🇸|🐢|-14.28|-170.70|Pacific/Pago_Pago
mcm|สถานีวิจัยแมคเมอร์โด|แอนตาร์กติกา|🇦🇶|🐧|-77.85|166.67|Antarctica/McMurdo
"""
cache = json.loads(CACHE.read_text()) if CACHE.exists() else {}
def climate(lat, lon):
    url = ('https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=T2M&community=RE'
           '&longitude=%s&latitude=%s&format=JSON' % (lon, lat))
    for attempt in range(5):
        try:
            # curl rather than urllib: urllib hangs on this host's IPv6 address
            d = json.loads(subprocess.run(['curl', '-sf', '-m', '60', url], capture_output=True, check=True).stdout)
            t = d['properties']['parameter']['T2M']
            return [round(t[m]) for m in 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split()]
        except Exception as e:
            print('  retry', e, flush=True); time.sleep(10)
    raise SystemExit('gave up')
rows = []
for line in CITIES.strip().split('\n'):
    cid, name, country, flag, icon, lat, lon, tz = line.split('|')
    key = lat + ',' + lon
    if key not in cache:
        cache[key] = climate(lat, lon); CACHE.write_text(json.dumps(cache)); print(cid, cache[key], flush=True); time.sleep(1)
    rows.append([cid, name, country, flag, icon, float(lat), float(lon), tz, cache[key]])
(ROOT / 'world-time' / 'cities.js').write_text(
    '/* Generated by tools/gen_world_climate.py — don\'t edit by hand.\n'
    '   [id, city, country, flag, icon, lat, lon, IANA zone, mean °C Jan…Dec 2001–2025 (NASA POWER)] */\n'
    'window.CITIES = [\n' + ''.join(json.dumps(r, ensure_ascii=False) + ',\n' for r in rows) + '];\n')
print(len(rows), 'cities')
