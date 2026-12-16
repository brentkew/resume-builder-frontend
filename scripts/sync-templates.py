"""Copy the app's resume template previews to the website (as small WebP) and write templatesData.js.

Run from C:/xampp/htdocs after adding or changing templates in the app (needs Pillow):
    python resume-builder-frontend/scripts/sync-templates.py resume-builder-admin resume-builder-frontend
"""
import json, os, re, sys
from PIL import Image

app, site = sys.argv[1], sys.argv[2]
# resumeTemplatesConfig.js lists the templates (in order); each entry is in
# src/admin/templates/<id>/config.js, or <base id>/variations/<name>.js for a colour variation.
index = open(os.path.join(app, "src/config/resumeTemplatesConfig.js"), encoding="utf-8").read()
paths = re.findall(r'^import \w+ from "\.\./admin/templates/(\w+/(?:config|variations/\w+))";', index, re.M)

out_dir = os.path.join(site, "public/resume-templates")
os.makedirs(out_dir, exist_ok=True)
rows = []
for path in paths:
    chunk = open(os.path.join(app, "src/admin/templates", path + ".js"), encoding="utf-8").read()
    chunk = chunk.replace("\r\n", "\n")
    m = re.search(r'^  id: "(\w+)"', chunk, re.M)
    def field(name):
        f = re.search(r'^  %s: "([^"]*)"' % name, chunk, re.M)
        return f.group(1) if f else None
    tags = re.search(r'^  tags: \[([^\]]*)\]', chunk, re.M)
    preview = field("preview")
    if not preview:
        continue
    src = os.path.join(app, "public", preview.lstrip("/"))
    name = os.path.splitext(os.path.basename(preview))[0] + ".webp"
    im = Image.open(src).convert("RGB")
    im.thumbnail((520, 800), Image.LANCZOS)
    im.save(os.path.join(out_dir, name), "WEBP", quality=80, method=6)
    rows.append({
        "id": m.group(1),
        "name": field("name"),
        "category": field("category") or "Professional",
        "description": field("description") or "",
        "layout": field("layout") or "",
        # "photo": the template shows a photo by default (defaultCustomization.photo.showPhoto),
        # the same rule as the app's "With photo" filter (hasTemplatePhoto in templateUtils.js).
        "tags": (re.findall(r'"([^"]+)"', tags.group(1)) if tags else [])
        + (["photo"] if re.search(r'photo: \{[^}]*showPhoto: true', chunk) else []),
        "preview": "/resume-templates/" + name,
    })

js = ("// Generated from resume-builder-admin/src/admin/templates/<id>/config.js — do not edit by hand.\n"
      "// Re-run the sync script after adding templates to the app.\n"
      "export const TEMPLATES = " + json.dumps(rows, indent=2, ensure_ascii=False) + ";\n")
open(os.path.join(site, "src/pages/Templates/templatesData.js"), "w", encoding="utf-8").write(js)
print(len(rows), "templates")
