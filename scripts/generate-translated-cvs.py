#!/usr/bin/env python3
"""Generate machine-translated CV PDFs from the existing English CV content."""

from __future__ import annotations

import sys
from pathlib import Path

import arabic_reshaper
from bidi.algorithm import get_display
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(Path(__file__).resolve().parent))
OUTPUT_DIR = ROOT / "public" / "cv" / "translated"

FONTS = {
    "latin": "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf",
    "zh-CN": "/usr/share/fonts/truetype/droid/DroidSansFallbackFull.ttf",
    "ja": "/usr/share/fonts/truetype/takao-gothic/TakaoGothic.ttf",
    "ko": "/usr/share/fonts/truetype/nanum/NanumGothic.ttf",
    "ar": "/usr/share/fonts/truetype/noto/NotoSansArabic-Regular.ttf",
    "hi": "/usr/share/fonts/truetype/noto/NotoSansDevanagari-Regular.ttf",
}

LABELS = {
    "zh-CN": "机器翻译 — 本文根据现有英文简历自动翻译，不能替代原始英文文件。",
    "ja": "機械翻訳 — 既存の英語CVをもとに翻訳しています。英語の原本の代わりにはなりません。",
    "ar": "ترجمة آلية — تستند هذه النسخة إلى السيرة الذاتية الإنجليزية الحالية وليست بديلاً عن الملف الأصلي.",
    "es": "Traducción automática — basada en el CV original en inglés. No sustituye el archivo original.",
    "fr": "Traduction automatique — fondée sur le CV anglais existant. Ne remplace pas le fichier original.",
    "pt": "Tradução automática — baseada no CV original em inglês. Não substitui o ficheiro original.",
    "ko": "기계 번역 — 기존 영어 CV를 바탕으로 번역했습니다. 영어 원본을 대체하지 않습니다.",
    "de": "Maschinelle Übersetzung — basiert auf dem bestehenden englischen Lebenslauf und ersetzt die Originaldatei nicht.",
    "hi": "मशीन अनुवाद — यह प्रति मौजूदा अंग्रेज़ी CV पर आधारित है और मूल अंग्रेज़ी फ़ाइल का विकल्प नहीं है।",
    "it": "Traduzione automatica — basata sul CV inglese esistente. Non sostituisce il file originale.",
}

def shape(text: str, locale: str) -> str:
    if locale != "ar":
        return text
    return get_display(arabic_reshaper.reshape(text))


def char_font(char: str, locale: str) -> str:
    code = ord(char)
    if code < 0x0250 or char in "—–‘’“”•·…":
        return "CV-latin"
    if locale in {"zh-CN", "ja", "ko"}:
        return f"CV-{locale}"
    if locale == "ar":
        return "CV-ar"
    if locale == "hi":
        return "CV-hi"
    return "CV-latin"


def text_width(text: str, locale: str, size: float) -> float:
    return sum(pdfmetrics.stringWidth(char, char_font(char, locale), size) for char in text)


def wrap(text: str, locale: str, size: float, width: float) -> list[str]:
    if not text:
        return [""]
    if " " not in text:
        lines: list[str] = []
        current = ""
        for char in text:
            trial = current + char
            if current and text_width(trial, locale, size) > width:
                lines.append(current)
                current = char
            else:
                current = trial
        if current:
            lines.append(current)
        return lines or [""]
    words = text.split()
    lines = []
    current = words[0]
    for word in words[1:]:
        trial = f"{current} {word}"
        if text_width(trial, locale, size) <= width:
            current = trial
        else:
            lines.append(current)
            current = word
    lines.append(current)
    return lines


def draw_mixed(page: canvas.Canvas, text: str, locale: str, size: float, x: float, y: float, right_align: bool) -> None:
    if right_align:
        x = x - text_width(text, locale, size)
    for char in text:
        font_name = char_font(char, locale)
        page.setFont(font_name, size)
        page.drawString(x, y, char)
        x += pdfmetrics.stringWidth(char, font_name, size)


def draw_cv(path: Path, locale: str, lines: list[str]) -> None:
    page = canvas.Canvas(str(path), pagesize=A4)
    width, height = A4
    left = 48
    right = width - 48
    usable = right - left
    y = height - 48
    page.setFillColorRGB(0.75, 0.15, 0.1)
    for banner_line in wrap(shape(LABELS[locale], locale), locale, 9, usable):
        draw_mixed(page, banner_line, locale, 9, right if locale == "ar" else left, y, locale == "ar")
        y -= 13
    y -= 8
    page.setFillColorRGB(0.1, 0.1, 0.1)
    for index, raw in enumerate(lines):
        size = 13 if index == 0 else 9.5
        leading = 16 if index == 0 else 13
        wrapped = wrap(shape(raw, locale), locale, size, usable)
        for line in wrapped:
            if y < 48:
                page.showPage()
                y = height - 48
                page.setFillColorRGB(0.1, 0.1, 0.1)
            draw_mixed(page, line, locale, size, right if locale == "ar" else left, y, locale == "ar")
            y -= leading
        if index == 0:
            y -= 4
    page.save()


def register_fonts() -> None:
    pdfmetrics.registerFont(TTFont("CV-latin", FONTS["latin"]))
    pdfmetrics.registerFont(TTFont("CV-zh-CN", FONTS["zh-CN"]))
    pdfmetrics.registerFont(TTFont("CV-ja", FONTS["ja"]))
    pdfmetrics.registerFont(TTFont("CV-ko", FONTS["ko"]))
    pdfmetrics.registerFont(TTFont("CV-ar", FONTS["ar"]))
    pdfmetrics.registerFont(TTFont("CV-hi", FONTS["hi"]))


def main() -> None:
    from translated_cv_content import AI_TRANSLATIONS, ICT_TRANSLATIONS

    register_fonts()
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for locale, lines in AI_TRANSLATIONS.items():
        draw_cv(OUTPUT_DIR / f"Wanyoike-Mark-AI-Engineer-CV.{locale}.machine-translated.pdf", locale, lines)
    for locale, lines in ICT_TRANSLATIONS.items():
        draw_cv(OUTPUT_DIR / f"Wanyoike-Mark-ICT-Support-CV.{locale}.machine-translated.pdf", locale, lines)
    print(f"Wrote translated CVs to {OUTPUT_DIR}")


if __name__ == "__main__":
    main()
