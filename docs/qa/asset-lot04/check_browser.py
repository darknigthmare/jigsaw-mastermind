"""Exercise the lot 04 assets through the real game UI; no saved-state injection.

From the repository root:
    python3 docs/qa/asset-lot04/check_browser.py --chromium /tmp/chromium

Requires Python Playwright, Chromium and the project's installed npm dependencies.
The script starts/stops its own local Vite server and writes evidence beside itself.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import signal
import subprocess
import tempfile
import time
import urllib.request
from datetime import datetime, timezone

from playwright.sync_api import sync_playwright, expect

REPO = Path(__file__).resolve().parents[3]
OUT = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--chromium', help='Chromium executable; otherwise use Playwright installation')
parser.add_argument('--port', type=int, default=5186)
args = parser.parse_args()
BASE_URL = f'http://127.0.0.1:{args.port}'
MANIFEST = json.loads((REPO / 'docs/film-assets-manifest.json').read_text())
ASSETS = {asset['id']: asset for asset in MANIFEST['assets']}
LOT04 = [
    'saw-i-bathroom-phone', 'saw-i-bathroom-phone-cover', 'saw-i-bathroom-phone-antenna',
    'saw-i-toilet-cistern-lid', 'saw-i-toilet-open-cistern',
    'saw-i-bathroom-chain-segment', 'saw-i-gordon-ankle-cuff', 'saw-i-gordon-padlock',
]
assert len(ASSETS) == 69 and len(MANIFEST['groups']) == 19
assert all(asset_id in ASSETS for asset_id in LOT04)
SOURCES = [
    'docs/film-assets-manifest.json', 'src/data/filmAssets.ts',
    'src/services/filmAssetInspection.ts', 'src/services/filmSetExploration.ts',
    'src/components/common/TheatreScene.tsx', 'src/components/common/TheatreScene.css',
    'src/components/common/FilmAssetInspector.tsx', 'src/components/common/FilmAssetInspector.css',
    'src/components/common/FilmSetExplorer.tsx', 'src/components/common/FilmSetExplorer.css',
    'src/views/TheatreMode.tsx', 'src/context/AppContext.tsx',
    'src/services/preloadedData.ts', 'src/services/db.ts',
    'docs/qa/asset-lot04/check_browser.py',
]
source_hashes = {path: hashlib.sha256((REPO / path).read_bytes()).hexdigest() for path in SOURCES}
asset_hashes = {}
for asset_id in LOT04:
    asset = ASSETS[asset_id]
    actual = hashlib.sha256((REPO / 'public' / asset['src']).read_bytes()).hexdigest()
    assert actual == asset['sha256'], asset_id
    asset_hashes[asset_id] = actual

report = {
    'testedAt': datetime.now(timezone.utc).isoformat(),
    'assetCount': len(ASSETS), 'collectionCount': len(MANIFEST['groups']),
    'lotAssetIds': LOT04, 'assetHashes': asset_hashes, 'sourceHashes': source_hashes,
    'scope': 'Saw I bathroom: eight new lot 04 PNGs, each on light and dark backgrounds on desktop and mobile; six new inspection links; five set markers and three offscreen objects; focus, keyboard/touch, Escape, overflow and saved response/score invariance. Actual UI controls, no simulation state injected.',
    'limits': 'Local Chromium/Vite verification. The other seven-stage campaign flow remains covered by lot 03; not repeated here. Technical verification does not certify 1:1 visual fidelity, perfect cutouts, animation, rigs, external deployment or all 69 assets in this lot.',
    'runs': [], 'screenshots': [],
}
CAPTURES = {
    ('desktop', 'saw-i-bathroom-phone', 'Clair'): 'v60-phone-clair-desktop.png',
    ('desktop', 'saw-i-bathroom-phone-cover', 'Sombre'): 'v60-cover-sombre-desktop.png',
    ('desktop', 'saw-i-gordon-padlock', 'Sombre'): 'gordon-padlock-sombre-desktop.png',
    ('mobile', 'saw-i-gordon-ankle-cuff', 'Clair'): 'gordon-cuff-clair-mobile.png',
    ('mobile', 'saw-i-toilet-open-cistern', 'Clair'): 'toilet-open-cistern-clair-mobile.png',
}
MARKERS = [
    ('Urinoir', 'saw-i-urinal'), ('Toilettes', 'saw-i-toilet'),
    ('Baignoire', 'saw-i-bathtub'), ('Lavabo', 'saw-i-sink'),
    ('Plafonnier', 'saw-i-fluorescent-light'),
]
OFFSCREEN = ['saw-i-bathroom-clock', 'saw-i-bathroom-phone', 'saw-i-gordon-ankle-cuff']
NEW_LINKS = [
    ('Registre d’entretien', 'saw-i-bathroom-phone'),
    ('Grille de dalles', 'saw-i-toilet-cistern-lid'),
    ('Grille de dalles', 'saw-i-toilet-open-cistern'),
    ('Chaîne au tuyau', 'saw-i-gordon-ankle-cuff'),
    ('Chaîne au tuyau', 'saw-i-gordon-padlock'),
    ('Chaîne au tuyau', 'saw-i-bathroom-chain-segment'),
]


def stable_state(page):
    # Normal elapsed time/text playback is not an inspection side effect.
    return page.evaluate("""() => {
      const s = JSON.parse(localStorage.getItem('jigsaw_active_sim'));
      return Object.fromEntries(['currentTestIndex','decisions','scores','puzzleInput',
        'puzzleAttempts','isPuzzleActive','isPuzzleSolved','isFinished','isPlayingTape']
        .map(k => [k,s[k]]));
    }""")


def press(locator, run):
    if run['label'] == 'mobile':
        locator.tap()
    else:
        locator.click()


def decode_image(locator, asset):
    result = locator.evaluate('''async img => {
      await img.decode();
      const r=img.getBoundingClientRect();
      return {path:new URL(img.currentSrc).pathname, naturalWidth:img.naturalWidth,
        naturalHeight:img.naturalHeight, renderedWidth:r.width, renderedHeight:r.height,
        objectFit:getComputedStyle(img).objectFit};
    }''')
    assert result['path'] == '/' + asset['src'], (asset['id'], result)
    assert (result['naturalWidth'], result['naturalHeight']) == (asset['width'], asset['height']), (asset['id'], result)
    assert result['renderedWidth'] > 0 and result['renderedHeight'] > 0, asset['id']
    return result


def check_preview(page, asset, focused=False):
    expect(page.get_by_role('combobox', name='Collection', exact=True)).to_have_value(asset['groupId'])
    expect(page.locator('.film-assets__caption h4')).to_have_text(asset['title'])
    if focused:
        expect(page.locator('.film-assets__caption h4')).to_be_focused()
    role_name = {'primary':'Vue d’ensemble', 'part':'Pièces', 'variant':'Variantes'}[asset['role']]
    button = page.get_by_role('button', name=re.compile('^' + re.escape(role_name) + r' \('))
    if button.count():
        expect(button).to_have_attribute('aria-pressed', 'true')
    return decode_image(page.locator('.film-assets__image'), asset)


def capture(page, run, name, target):
    # These targets fit within the viewport. Never capture the whole tall panel
    # across the fixed Theatre scroll clip, which would add blank strips.
    assert target.bounding_box()['height'] < page.viewport_size['height'], name
    target.scroll_into_view_if_needed()
    target.screenshot(path=str(OUT / name), animations='disabled')
    report['screenshots'].append({'file': name, 'run': run['label'],
        'sha256': hashlib.sha256((OUT / name).read_bytes()).hexdigest()})


def diagnostics(page):
    result = page.evaluate('''() => {
      const visible = el => { const r=el.getBoundingClientRect(); return r.width>0 && r.height>0; };
      const selectors=['.theatre-mode','.theatre-scene','.film-set-explorer',
        '.film-set-explorer__objects','.film-assets','.film-assets__image-stage'];
      const containers=selectors.flatMap(s=>[...document.querySelectorAll(s)])
        .filter(visible).map(el=>({className:el.className,client:el.clientWidth,scroll:el.scrollWidth}));
      const broken=[...document.images].filter(img=>visible(img)&&img.complete&&!img.naturalWidth).map(img=>img.src);
      return {viewportWidth:innerWidth,documentWidth:document.documentElement.scrollWidth,containers,broken};
    }''')
    assert result['documentWidth'] <= result['viewportWidth'] + 2, result
    assert all(c['scroll'] <= c['client'] + 2 for c in result['containers']), result
    assert not result['broken'], result
    return result


def inspect_new_links(page, run):
    for zone, asset_id in NEW_LINKS:
        asset = ASSETS[asset_id]
        press(page.get_by_role('button', name=f'Examiner {zone}', exact=True), run)
        origin = page.get_by_role('button', name=f'Ouvrir le visuel : {asset["title"]}', exact=True)
        press(origin, run)
        check_preview(page, asset, focused=True)
        press(page.get_by_role('button', name='Revenir au point d’inspection', exact=True), run)
        expect(origin).to_be_focused()
        run['inspectionLinks'].append({'zone': zone, 'assetId': asset_id})


def inspect_lot(page, run):
    for asset_id in LOT04:
        asset = ASSETS[asset_id]
        page.get_by_role('combobox', name='Collection', exact=True).select_option(asset['groupId'])
        role_name = {'primary':'Vue d’ensemble','part':'Pièces','variant':'Variantes'}[asset['role']]
        role_button = page.get_by_role('button', name=re.compile('^' + re.escape(role_name) + r' \('))
        if role_button.count(): press(role_button, run)
        press(page.get_by_role('button', name='Voir ' + asset['title'], exact=True), run)
        decoded = check_preview(page, asset)
        backgrounds = []
        for name, rgb in [('Clair','rgb(231, 233, 226)'),('Sombre','rgb(8, 11, 9)')]:
            press(page.get_by_role('button', name=name, exact=True), run)
            expect(page.get_by_role('button', name=name, exact=True)).to_have_attribute('aria-pressed', 'true')
            style=page.locator('.film-assets__image-stage').evaluate('el => ({background:getComputedStyle(el).backgroundColor, image:getComputedStyle(el).backgroundImage})')
            assert style == {'background':rgb,'image':'none'}, (asset_id,name,style)
            backgrounds.append({'name':name,**style})
            check_preview(page, asset)
            target_name = CAPTURES.get((run['label'],asset_id,name))
            if target_name:
                capture(page,run,target_name,page.locator('.film-assets__preview'))
        run['assets'].append({'id':asset_id,**decoded,'backgrounds':backgrounds})
    run['checks'].append({'phase':'lot-previews',**diagnostics(page)})


def inspect_set(page, run):
    press(page.get_by_role('button', name='Explorer le décor', exact=True), run)
    heading = page.get_by_role('heading', name='Salle de bains de Saw (2004)', exact=True)
    expect(heading).to_be_focused()
    backdrop=page.locator('.film-set-explorer__visual > img')
    decode_image(backdrop,ASSETS['saw-i-bathroom-empty-set'])
    layout=page.locator('.film-set-explorer').evaluate('''el => {
      const box=n=>{const r=n.getBoundingClientRect();return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height};};
      return {visual:box(el.querySelector('.film-set-explorer__visual')),
        image:box(el.querySelector('.film-set-explorer__visual > img')),
        points:[...el.querySelectorAll('.film-set-explorer__point')].map(b=>({label:b.getAttribute('aria-label'),...box(b)}))};
    }''')
    assert len(layout['points']) == 5
    assert abs(layout['image']['width']/layout['image']['height']-1712/919)<0.01
    for marker in layout['points']:
        visual=layout['visual']
        assert marker['width']>=44 and marker['height']>=44, marker
        assert marker['left']>=visual['left'] and marker['right']<=visual['right'] and marker['top']>=visual['top'] and marker['bottom']<=visual['bottom'], (marker,visual)
    offscreen=page.get_by_role('group',name='Objets hors champ',exact=True)
    assert offscreen.get_by_role('button').count()==3
    if run['label']=='desktop':
        capture(page,run,'bathroom-explorer-desktop.png',page.locator('.film-set-explorer__visual'))
    else:
        capture(page,run,'bathroom-objects-mobile.png',page.locator('.film-set-explorer__objects'))

    for label,asset_id in MARKERS:
        origin=page.get_by_role('button',name=f'Repère du décor : {label}',exact=True)
        if run['label']=='desktop':
            origin.focus()
            page.keyboard.press('Enter')
        else:
            origin.tap()
        check_preview(page,ASSETS[asset_id],focused=True)
        press(page.get_by_role('button',name='Revenir au point d’inspection',exact=True),run)
        expect(origin).to_be_focused()
        run['setObjects'].append({'id':asset_id,'placement':'visible-marker'})
    for asset_id in OFFSCREEN:
        asset=ASSETS[asset_id]
        origin=offscreen.get_by_role('button',name=f'Ouvrir depuis le décor : {asset["title"]}',exact=True)
        press(origin,run)
        check_preview(page,asset,focused=True)
        press(page.get_by_role('button',name='Revenir au point d’inspection',exact=True),run)
        expect(origin).to_be_focused()
        run['setObjects'].append({'id':asset_id,'placement':'offscreen-list'})

    # A fresh explicit request provides an unambiguous return target.
    asset=ASSETS['saw-i-bathroom-phone']
    origin=offscreen.get_by_role('button',name=f'Ouvrir depuis le décor : {asset["title"]}',exact=True)
    press(origin,run)
    preview_heading=page.locator('.film-assets__caption h4')
    for key in ['c','1','2','Space']: preview_heading.press(key)
    assert page.get_by_role('dialog').count()==0
    press(page.get_by_role('button',name='Agrandir l’aperçu',exact=True),run)
    expect(page.get_by_role('button',name='Réduire l’aperçu',exact=True)).to_have_attribute('aria-expanded','true')
    preview_heading.focus()
    preview_heading.press('Escape')
    expand=page.get_by_role('button',name='Agrandir l’aperçu',exact=True)
    expect(expand).to_be_focused()
    expand.press('Escape')
    expect(origin).to_be_focused()
    origin.press('Escape')
    expect(page.get_by_role('button',name='Explorer le décor',exact=True)).to_be_focused()
    assert page.locator('.film-set-explorer__point').count()==0
    press(page.get_by_role('button',name='Explorer le décor',exact=True),run)
    expect(heading).to_be_focused()
    for key in ['c','1','2','Space']: heading.press(key)
    heading.press('Escape')
    expect(page.get_by_role('button',name='Explorer le décor',exact=True)).to_be_focused()
    run['setLayout']=layout
    run['keyboardVerified']=True
    run['checks'].append({'phase':'set-exploration',**diagnostics(page)})


def main():
    with tempfile.TemporaryFile(mode='w+') as log:
        server=subprocess.Popen(['npm','run','dev','--','--host','127.0.0.1','--port',str(args.port),'--strictPort'],cwd=REPO,stdout=log,stderr=subprocess.STDOUT,start_new_session=True)
        try:
            for _ in range(100):
                try:
                    urllib.request.urlopen(BASE_URL,timeout=1)
                    break
                except Exception:
                    if server.poll() is not None:
                        log.seek(0)
                        raise RuntimeError(log.read())
                    time.sleep(.1)
            with sync_playwright() as playwright:
                launch={'headless':True,'args':['--no-sandbox','--disable-dev-shm-usage','--no-zygote']}
                if args.chromium: launch['executable_path']=args.chromium
                browser=playwright.chromium.launch(**launch)
                report['browser']=f'Chromium {browser.version} / Playwright Python'
                for label,viewport in [('desktop',{'width':1440,'height':900}),('mobile',{'width':390,'height':844})]:
                    context=browser.new_context(viewport=viewport,reduced_motion='reduce',has_touch=label=='mobile')
                    page=context.new_page()
                    page.set_default_timeout(12000)
                    events={'pageErrors':[],'consoleErrors':[],'networkErrors':[]}
                    run={'label':label,'viewport':viewport,'assets':[],'inspectionLinks':[],'setObjects':[],'checks':[],'events':events}
                    page.on('pageerror',lambda error:events['pageErrors'].append(str(error)))
                    page.on('console',lambda message:events['consoleErrors'].append(message.text) if message.type=='error' else None)
                    page.on('requestfailed',lambda request:events['networkErrors'].append({'url':request.url,'failure':request.failure}) if request.failure!='net::ERR_ABORTED' else None)
                    page.on('response',lambda response:events['networkErrors'].append({'url':response.url,'status':response.status}) if response.status>=400 else None)
                    page.goto(BASE_URL,wait_until='networkidle')
                    card=page.get_by_role('heading',name='Saw I Trials',exact=True).locator('xpath=../../..')
                    card.get_by_role('button',name='SIMULATE (THEATRE MODE)',exact=True).click()
                    pause=page.get_by_title('Pause Tape',exact=True)
                    if pause.count(): press(pause,run)
                    original_image=page.locator('.theatre-scene__image').get_attribute('src')
                    before=stable_state(page)
                    inspect_new_links(page,run)
                    inspect_lot(page,run)
                    inspect_set(page,run)
                    after=stable_state(page)
                    assert before==after, (label,before,after)
                    assert page.locator('.theatre-scene__image').get_attribute('src')==original_image
                    assert not any(events.values()), (label,events)
                    run['stateBefore']=before
                    run['stateAfter']=after
                    run['responseAndScoresUnchanged']=True
                    report['runs'].append(run)
                    print(json.dumps({'run':label,'assets':len(run['assets']),'backgroundStates':sum(len(a['backgrounds']) for a in run['assets']),'newInspectionLinks':len(run['inspectionLinks']),'setObjects':len(run['setObjects']),'errors':events}),flush=True)
                    context.close()
                browser.close()
            assert all(hashlib.sha256((REPO/path).read_bytes()).hexdigest()==sha for path,sha in source_hashes.items()), 'Sources changed while QA was running'
            report['allLot04AssetsRendered']=True
            report['finishedAt']=datetime.now(timezone.utc).isoformat()
            (OUT/'browser-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
            print(json.dumps({'complete':True,'screenshots':len(report['screenshots']),'runs':len(report['runs'])}),flush=True)
        finally:
            if server.poll() is None:
                os.killpg(server.pid,signal.SIGTERM)
                server.wait(timeout=5)


if __name__=='__main__':
    main()
