import os

from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))


def main():
    out = f'{ROOT}/og-image.png'
    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome')
        page = browser.new_page(viewport={'width': 1200, 'height': 630})
        page.goto(f'file://{HERE}/og-image.html')
        page.evaluate('document.fonts.ready')
        page.wait_for_timeout(300)
        page.screenshot(path=out)
        browser.close()
    print(os.path.relpath(out, ROOT))


if __name__ == '__main__':
    main()
