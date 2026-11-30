#!/usr/bin/env python3
import sys
import json
import zipfile
import re
import io
import os

def fill_docx(template_path, data):
    with open(template_path, 'rb') as f:
        in_buf = io.BytesIO(f.read())
    out_buf = io.BytesIO()

    sub_date = data.get('submissionDate') or '26 Nov 2026'
    biz_name = data.get('name') or ''
    full_address = data.get('fullAddress') or data.get('city') or 'Tangerang, Banten, Indonesia'
    hours = str(data.get('hours') or 8)
    kit_qty = str(data.get('kitQuantity') or 1)
    email = data.get('email') or f"contact@{re.sub(r'[^a-z0-9]', '', biz_name.lower()) or 'merchant'}.id"
    holder = data.get('accountHolder') or biz_name
    title = data.get('title') or 'Director'

    with zipfile.ZipFile(in_buf, 'r') as zin, zipfile.ZipFile(out_buf, 'w', zipfile.ZIP_DEFLATED) as zout:
        for item in zin.infolist():
            content = zin.read(item.filename)
            if item.filename == 'word/document.xml':
                text = content.decode('utf-8')

                # Fix any Word run tags split inside {{...}}
                text = re.sub(r'\{\{[^}]*\}\}?', lambda m: re.sub(r'<[^>]+>', '', m.group(0)), text)

                # Replace placeholders
                text = re.sub(r'\{\{Submission-Date\}*\}', sub_date, text)
                text = text.replace('{{Submission-Date}}', sub_date)
                text = text.replace('{{Submission-Date}', sub_date)
                text = text.replace('{{Business-Name}}', biz_name)
                text = text.replace('{{Full-Address}}', full_address)
                text = text.replace('{{Target-Hours}}', hours)
                text = text.replace('{{Kit-Quantity}}', kit_qty)
                text = text.replace('{{Email}}', email)
                text = text.replace('{{Account-Holder-Name}}', holder)
                text = text.replace('{{Title}}', title)

                content = text.encode('utf-8')
            zout.writestr(item, content)

    return out_buf.getvalue()

if __name__ == '__main__':
    if len(sys.argv) < 3:
        sys.stderr.write("Usage: generate_docx.py <mono|multicam> <json_string_or_file>\n")
        sys.exit(1)

    doc_type = sys.argv[1].lower()
    raw_data = sys.argv[2]
    if os.path.exists(raw_data):
        with open(raw_data, 'r', encoding='utf-8') as f:
            data = json.load(f)
    else:
        data = json.loads(raw_data)

    base_dir = os.path.dirname(os.path.abspath(__file__))
    tpl_filename = 'mono.docx' if 'mono' in doc_type else 'multicam.docx'
    tpl_path = os.path.join(base_dir, 'templates', tpl_filename)

    filled_bytes = fill_docx(tpl_path, data)
    sys.stdout.buffer.write(filled_bytes)
