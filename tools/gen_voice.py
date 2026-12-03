#!/usr/bin/env python3
"""Record every line a game can speak with Azure Thai TTS → <game>/voice/*.mp3 + map.js.

  python3 tools/gen_voice.py solar-system [--voice th-TH-NiwatNeural]

The game lists its own lines: `<game>/index.html?lines` prints them (VoiceClips.lines()),
read here via headless Chrome. Clip ids hash voice+text, so only new/changed lines
are synthesized and stale clips are deleted. Needs AZURE_SPEECH_* in tools/.tts-keys.
After running, bump CACHE in sw.js.
"""
import argparse, hashlib, html, json, os, re, subprocess, sys, urllib.parse
from xml.sax.saxutils import escape

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tts_compare import load_keys, post

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
# Non-Thai lines (["en", "A"]) — native voices, slower for small learners.
VOICES = {
    'en': ('en-US', 'en-US-JennyNeural', '-15%'),
    'zh': ('zh-CN', 'zh-CN-XiaoxiaoNeural', '-20%'),
    'ja': ('ja-JP', 'ja-JP-NanamiNeural', '-20%'),
}
# Greetings in the flags game — a native voice per language/accent, keyed by the full tag.
for _loc, _voice in [('en-GB', 'SoniaNeural'), ('en-AU', 'NatashaNeural'), ('en-CA', 'ClaraNeural'),
                     ('lo-LA', 'KeomanyNeural'), ('km-KH', 'SreymomNeural'), ('my-MM', 'NilarNeural'),
                     ('ms-MY', 'YasminNeural'), ('id-ID', 'GadisNeural'), ('vi-VN', 'HoaiMyNeural'),
                     ('fil-PH', 'BlessicaNeural'), ('ko-KR', 'SunHiNeural'), ('hi-IN', 'SwaraNeural'),
                     ('ne-NP', 'HemkalaNeural'), ('tr-TR', 'EmelNeural'), ('fr-FR', 'DeniseNeural'),
                     ('de-DE', 'KatjaNeural'), ('de-CH', 'LeniNeural'), ('it-IT', 'ElsaNeural'),
                     ('es-ES', 'ElviraNeural'), ('es-AR', 'ElenaNeural'), ('sv-SE', 'SofieNeural'),
                     ('fi-FI', 'SelmaNeural'), ('el-GR', 'AthinaNeural'), ('nl-NL', 'ColetteNeural'),
                     ('uk-UA', 'PolinaNeural'), ('ru-RU', 'SvetlanaNeural'), ('pt-BR', 'FranciscaNeural'),
                     ('zu-ZA', 'ThandoNeural'), ('en-SG', 'LunaNeural'), ('en-NG', 'EzinneNeural'),
                     ('en-NZ', 'MollyNeural'), ('pt-PT', 'RaquelNeural'), ('mn-MN', 'YesuiNeural'),
                     ('bn-BD', 'NabanitaNeural'), ('ur-PK', 'UzmaNeural'), ('si-LK', 'ThiliniNeural'),
                     ('ar-AE', 'FatimaNeural'), ('ar-QA', 'AmalNeural'), ('ar-EG', 'SalmaNeural'),
                     ('ar-MA', 'MounaNeural'), ('nl-BE', 'DenaNeural'), ('ga-IE', 'OrlaNeural'),
                     ('de-AT', 'IngridNeural'), ('pl-PL', 'AgnieszkaNeural'), ('da-DK', 'ChristelNeural'),
                     ('nb-NO', 'PernilleNeural'), ('is-IS', 'GudrunNeural'), ('cs-CZ', 'VlastaNeural'),
                     ('es-MX', 'DaliaNeural'), ('es-CL', 'CatalinaNeural'), ('es-PE', 'CamilaNeural'),
                     ('es-CO', 'SalomeNeural'), ('sw-KE', 'ZuriNeural'), ('am-ET', 'MekdesNeural'),
                     ('hu-HU', 'NoemiNeural'), ('ro-RO', 'AlinaNeural'), ('bg-BG', 'KalinaNeural'),
                     ('et-EE', 'AnuNeural'), ('lv-LV', 'EveritaNeural'), ('lt-LT', 'OnaNeural'),
                     ('hy-AM', 'AnahitNeural'), ('ka-GE', 'EkaNeural'), ('az-AZ', 'BanuNeural'),
                     ('bs-BA', 'VesnaNeural'), ('mk-MK', 'MarijaNeural'), ('mt-MT', 'GraceNeural'),
                     ('sq-AL', 'AnilaNeural'), ('hr-HR', 'GabrijelaNeural'), ('sk-SK', 'ViktoriaNeural'),
                     ('sl-SI', 'PetraNeural'), ('kk-KZ', 'AigulNeural'), ('uz-UZ', 'MadinaNeural'),
                     ('ar-JO', 'SanaNeural'), ('ar-KW', 'NouraNeural'), ('ar-BH', 'LailaNeural'),
                     ('ar-YE', 'MaryamNeural'), ('ar-LB', 'LaylaNeural'), ('ar-DZ', 'AminaNeural'),
                     ('ar-TN', 'ReemNeural'), ('ar-LY', 'ImanNeural'), ('so-SO', 'UbaxNeural'),
                     ('sw-TZ', 'RehemaNeural'), ('es-CU', 'BelkysNeural'), ('es-PA', 'MargaritaNeural'),
                     ('es-HN', 'KarlaNeural'), ('es-VE', 'PaolaNeural'), ('es-UY', 'ValentinaNeural'),
                     ('es-BO', 'SofiaNeural'), ('es-CR', 'MariaNeural')]:
    VOICES[_loc.lower()] = (_loc, f'{_loc}-{_voice}', '-10%')


def game_lines(game):
    url = 'file://' + urllib.parse.quote(os.path.join(ROOT, game, 'index.html')) + '?lines'
    dom = subprocess.run([CHROME, '--headless', '--virtual-time-budget=3000', '--dump-dom', url],
                         capture_output=True, text=True, timeout=120).stdout
    m = re.search(r'<pre id="voice-lines">(.*?)</pre>', dom, re.S)
    if not m:
        sys.exit(f'{game}/index.html?lines printed nothing — does it call VoiceClips.lines()?')
    return json.loads(html.unescape(m.group(1)))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('game')
    ap.add_argument('--voice', default='th-TH-PremwadeeNeural')
    ap.add_argument('--rate', default='-8%')
    a = ap.parse_args()
    keys = load_keys()
    url = f"https://{keys['AZURE_SPEECH_REGION']}.tts.speech.microsoft.com/cognitiveservices/v1"
    hdr = {'Ocp-Apim-Subscription-Key': keys['AZURE_SPEECH_KEY'], 'Content-Type': 'application/ssml+xml',
           'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'kidslen-tts'}

    lines = game_lines(a.game)
    out = os.path.join(ROOT, a.game, 'voice')
    os.makedirs(out, exist_ok=True)
    voices = dict(VOICES, th=('th-TH', a.voice, a.rate))
    vmap, made = {}, 0
    for line in lines:
        lang, t = line if isinstance(line, list) else ('th', line)
        loc, voice, rate = voices[lang]
        cid = hashlib.sha1(f'{voice}|{rate}|{t}'.encode()).hexdigest()[:10]
        vmap[t if lang == 'th' else f'{lang}|{t}'] = cid
        path = os.path.join(out, cid + '.mp3')
        if os.path.exists(path) and os.path.getsize(path) > 0:   # an empty file = a failed earlier run → redo
            continue
        body = escape(t)
        if re.fullmatch(r'[A-Za-z]', t):          # a lone letter → its name ("ay"), not the word "a"
            body = f"<say-as interpret-as='characters'>{body}</say-as>"
        ssml = (f"<speak version='1.0' xml:lang='{loc}'><voice name='{voice}'>"
                f"<prosody rate='{rate}'>{body}</prosody></voice></speak>")
        audio = post(url, hdr, ssml.encode('utf-8'))   # download first: a failed request must not leave an empty clip
        with open(path, 'wb') as f:
            f.write(audio)
        made += 1
        print(f'  + {lang} {t}')
    keep = {c + '.mp3' for c in vmap.values()}
    stale = [f for f in os.listdir(out) if f.endswith('.mp3') and f not in keep]
    for f in stale:
        os.remove(os.path.join(out, f))
    with open(os.path.join(out, 'map.js'), 'w', encoding='utf-8') as f:
        f.write(f'// generated by tools/gen_voice.py ({a.voice}) — do not edit\n'
                f'window.VOICE_MAP = {json.dumps(vmap, ensure_ascii=False, indent=0)};\n')
    size = sum(os.path.getsize(os.path.join(out, f)) for f in keep)
    print(f'{len(lines)} lines · {made} new · {len(stale)} removed · {size // 1024} KB → {out}')


if __name__ == '__main__':
    main()
