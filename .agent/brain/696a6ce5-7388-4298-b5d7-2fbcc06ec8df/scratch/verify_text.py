import os
import re

def check_text():
    raw_path = "raw-planning-data.md"
    js_path = "src/data/planningData.js"
    
    if not os.path.exists(raw_path) or not os.path.exists(js_path):
        print("Files missing")
        return

    with open(raw_path, 'r', encoding='utf-8') as f:
        raw_text = f.read()

    with open(js_path, 'r', encoding='utf-8') as f:
        js_text = f.read()

    # Extract sentences/bullet points from raw data
    # Remove markdown formatting and headers
    clean_raw = re.sub(r'#.*?\n', '', raw_text)
    clean_raw = re.sub(r'\* ', '', clean_raw)
    clean_raw = re.sub(r'- ', '', clean_raw)
    
    lines = [line.strip() for line in clean_raw.split('\n') if line.strip() and len(line.strip()) > 10]
    
    missing = []
    for line in lines:
        # Check if a significant portion of the line exists in JS (to handle minor quote differences)
        search_part = line[:50] 
        if search_part not in js_text:
            missing.append(line)

    if not missing:
        print("VERIFICATION SUCCESS: All planning text is integrated.")
    else:
        print(f"VERIFICATION FAILURE: {len(missing)} items missing.")
        for m in missing:
            print(f"- {m}")

if __name__ == "__main__":
    check_text()
