# ملف التشغيل في Streamlit: يدمج ملفات التطبيق في صفحة واحدة ويعرضها
from pathlib import Path
import streamlit as st

st.set_page_config(page_title="SkillBridge Oman", layout="wide")

folder = Path(__file__).parent
read = lambda name: (folder / name).read_text(encoding="utf-8")

page = read("index.html")
page = page.replace('<link rel="stylesheet" href="style.css">', f"<style>{read('style.css')}</style>")
for name in ["data.js", "logic.js", "assistant.js", "app.js"]:
    page = page.replace(f'<script src="{name}"></script>', f"<script>{read(name)}</script>")

st.iframe(page, height=850)
