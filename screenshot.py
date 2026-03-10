from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    page.goto('http://localhost:3001')
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(1500)

    # Scroll through each section and screenshot
    sections = ['#about', '#specialties', '#services', '#testimonials', '#contact']
    for i, sel in enumerate(sections):
        page.evaluate(f'document.querySelector("{sel}").scrollIntoView({{behavior: "instant", block: "start"}})')
        page.wait_for_timeout(800)
        page.screenshot(path=f'/tmp/section-{i}.png', full_page=False)

    browser.close()
