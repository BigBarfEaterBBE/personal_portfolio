import os
from PIL import Image

folder_path = "walkup_frames"

def convert_x_to_y(directory, x, y):
    # Finds files with .x file type and changes to .y file type
    for filename in os.listdir(directory):
        if filename.lower().endswith('.' + str(x)):
            # Split file name & extension
            name, _ = os.path.splitext(filename)

            x_path = os.path.join(directory, filename)
            y_path = os.path.join(directory, f"{name}." + str(y))

            try:
                # Open .x image and save as .y
                with Image.open(x_path) as img:
                    img.save(y_path, str(y))

                # Delete original .x file
                os.remove(x_path)
            except Exception as e:
                print(f"Error converting {filename}: {e}")

def fix_my_big_fat_mistake(directory):
    # Finds files with without .
    for filename in os.listdir(directory):
        if "." not in filename:
            # Remove last four characters (webp)
            name = filename[:-4]

            old_path = os.path.join(directory, filename)
            new_path = os.path.join(directory, f"{name}.webp")

            try:
                with Image.open(old_path) as img:
                    img.save(new_path, "webp")
                
                os.remove(old_path)
            except Exception as e:
                print(f"Error converting {filename}: {e}")

convert_x_to_y(folder_path, "png", "webp")
# fix_my_big_fat_mistake(folder_path)