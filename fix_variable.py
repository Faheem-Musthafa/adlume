import os
import re

dir_path = "/home/faheem/Development/adlume/src/components"

for root, dirs, files in os.walk(dir_path):
    for file in files:
        if file.endswith('.jsx'):
            filepath = os.path.join(root, file)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # replace "const sans-serif" with "const SANS"
            new_content = re.sub(r'const\s+sans-serif', 'const SANS', content)
            # replace "...sans-serif" with "...SANS"
            new_content = re.sub(r'\.\.\.sans-serif', '...SANS', new_content)
            
            if new_content != content:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"Fixed {filepath}")
