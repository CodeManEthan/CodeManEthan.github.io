"""The site's palette and faces, once. Base.astro's tokens must equal TOKENS
(scripts/contrast.py asserts it), and make_og.py draws from the same values.
Source: the light editorial redesign, December 2026."""

PAGE = "#FFFFFF"      # page background
SURFACE = "#F5F5F3"   # About band, screenshot mats, Try this box
INK = "#15171A"       # body text, headings, the running-head rule, outlined button borders
MUTED = "#5B6168"     # roles, tech lines, nav, footer
RULE = "#E3E3DF"      # hairlines and frame borders (decorative, never the only cue)
SHOT_EDGE = "#8C9097" # the thin line round a screenshot, so a white page in it keeps its edges
ACCENT = "#1F3A8A"    # the primary button, link hover, focus ring
ACCENT_HOVER = "#172C6B"  # the primary button on hover
PRESS = "#F0F2F8"     # an outlined button's background on hover
OPEN = "#2F8F5B"      # the open-to-work dot

TOKENS = {
    "--page": PAGE,
    "--surface": SURFACE,
    "--ink": INK,
    "--muted": MUTED,
    "--rule": RULE,
    "--shot-edge": SHOT_EDGE,
    "--accent": ACCENT,
    "--accent-hover": ACCENT_HOVER,
    "--press": PRESS,
    "--open": OPEN,
}

# The site self-hosts these from npm (@fontsource-variable/*); make_og.py reads the same files.
FONT_DIR = "node_modules/@fontsource-variable"
FONT_DISPLAY = f"{FONT_DIR}/newsreader/files/newsreader-latin-opsz-normal.woff2"
FONT_TEXT = f"{FONT_DIR}/inter/files/inter-latin-wght-normal.woff2"


def rgb(hex_colour: str) -> tuple[int, int, int]:
    h = hex_colour.lstrip("#")
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))
