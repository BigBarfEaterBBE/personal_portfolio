import os
import re

# Define folder
folder_path = "edited_light_frames"

def get_sort_key(filename):
    # Extracts id number after Default- or at end of filename
    match = re.search(r'Default(?:-(\d+))?', filename)
    if match and match.group(1):
        return int(match.group(1))
    return 0 # Handles "Default"

# Get and sort files
files = [f for f in os.listdir(folder_path) if f.lower().endswith('.png')]
sorted_files = sorted(files, key = get_sort_key)

# Rename files
for index, old_name in enumerate(sorted_files, start=1):
    # frame_{xxx} starting frame = 1
    new_name = f"frame_{index:03d}.png"

    old_path = os.path.join(folder_path, old_name)
    new_path = os.path.join(folder_path, new_name)

    os.rename(old_path, new_path)

print("Renaming complete")