import os
import cv2
import numpy as np
import random

# CONFIGURATION
INPUT_PATH = r"D:\COLLEGE\EXTRA INFORMATION\RESEARCH DAY 2026\input_rgb"
# Output folders for Pix2Pix training
OUTPUT_RGB = r"D:\COLLEGE\EXTRA INFORMATION\RESEARCH DAY 2026\dataset\train\rgb"
OUTPUT_FRED = r"D:\COLLEGE\EXTRA INFORMATION\RESEARCH DAY 2026\dataset\train\fred_vision"

os.makedirs(OUTPUT_RGB, exist_ok=True)
os.makedirs(OUTPUT_FRED, exist_ok=True)
def generate_fred_honeybee_vision(img):
    """
    Generate "Cinematic UVIVF" (Craig Burrows Style)
    - Bioluminescent electric blue and magenta highlights
    - Pitch black background (8k high contrast)
    - Ethereal multi-layer light emission (Haze/Glow)
    """
    img = cv2.resize(img, (256, 256))
    
    # 1. Pitch Black Background (Aggressive isolating mask)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    _, mask = cv2.threshold(gray, 30, 255, cv2.THRESH_BINARY)
    img_isolated = cv2.bitwise_and(img, img, mask=mask)
    
    # 2. Extract Channels for Color Mapping
    b, g, r = cv2.split(img_isolated)
    
    # 3. Create Bioluminescent Layers
    # Electric Blue derived from Blue highlights
    # Magenta/Violet synth from Red/Blue interaction
    electric_blue = np.clip(b.astype(np.float32) * 1.5, 0, 255).astype(np.uint8)
    magenta = np.clip(r.astype(np.float32) * 0.8 + b.astype(np.float32) * 1.2, 0, 255).astype(np.uint8)
    
    # Reconstruct with "Bee Color" logic but cinematic palette
    # Display B <- Electric Blue, Display G <- Original Blue, Display R <- Magenta
    bee_base = cv2.merge([electric_blue, b, magenta])

    # 4. Multi-Layer Ethereal Glow (Light Emission)
    inner_glow = cv2.GaussianBlur(bee_base, (15, 15), 0)
    outer_haze = cv2.GaussianBlur(bee_base, (61, 61), 0)
    
    # Blend: Base (40%) + Inner Glow (40%) + Outer Haze (20%)
    glowing_result = cv2.addWeighted(bee_base, 0.4, inner_glow, 0.4, 0)
    glowing_result = cv2.addWeighted(glowing_result, 1.0, outer_haze, 0.2, 0)

    # 5. Final Polishing (Documentary Contrast & Saturation)
    hsv = cv2.cvtColor(glowing_result, cv2.COLOR_BGR2HSV)
    hsv[:, :, 1] = np.clip(hsv[:, :, 1].astype(np.float32) * 1.8, 0, 255).astype(np.uint8)
    hsv[:, :, 2] = np.clip(hsv[:, :, 2].astype(np.float32) * 1.2, 0, 255).astype(np.uint8)
    
    return cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)

# MAIN EXECUTION
print("🚀 Generating FReD Bee Vision dataset (Training Pairs)...")
count = 0
for file in os.listdir(INPUT_PATH):
    if not file.lower().endswith(('.jpg', '.jpeg', '.png')): continue
    
    path = os.path.join(INPUT_PATH, file)
    img = cv2.imread(path)
    if img is None: continue
    
    img = cv2.resize(img, (256, 256))
    cv2.imwrite(os.path.join(OUTPUT_RGB, f"img_{count:04d}.jpg"), img)
    cv2.imwrite(os.path.join(OUTPUT_FRED, f"img_{count:04d}.jpg"), generate_fred_honeybee_vision(img))
    
    count += 1
    if count % 20 == 0: print(f"Processed {count} images...")

print(f"✅ Done! {count} image pairs saved to {os.path.basename(os.path.dirname(OUTPUT_RGB))}")
