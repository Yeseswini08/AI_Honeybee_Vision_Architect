import os
import cv2
import numpy as np
import base64
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app) # Enable CORS for React frontend

def generate_fred_honeybee_vision(img):
    """
    Generate "Cinematic UVIVF" (Craig Burrows Style)
    Identical to the dataset creation logic for consistency.
    """
    # 1. Pitch Black Background
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    _, mask = cv2.threshold(gray, 30, 255, cv2.THRESH_BINARY)
    img_isolated = cv2.bitwise_and(img, img, mask=mask)
    
    # 2. Extract Channels for Color Mapping
    b, g, r = cv2.split(img_isolated)
    
    # 3. Create Bioluminescent Layers
    electric_blue = np.clip(b.astype(np.float32) * 1.5, 0, 255).astype(np.uint8)
    magenta = np.clip(r.astype(np.float32) * 0.8 + b.astype(np.float32) * 1.2, 0, 255).astype(np.uint8)
    
    # B <- Electric Blue, G <- Original Blue, R <- Magenta
    bee_base = cv2.merge([electric_blue, b, magenta])

    # 4. Multi-Layer Ethereal Glow
    inner_glow = cv2.GaussianBlur(bee_base, (15, 15), 0)
    outer_haze = cv2.GaussianBlur(bee_base, (61, 61), 0)
    
    glowing_result = cv2.addWeighted(bee_base, 0.4, inner_glow, 0.4, 0)
    glowing_result = cv2.addWeighted(glowing_result, 1.0, outer_haze, 0.2, 0)

    # 5. Final Polishing
    hsv = cv2.cvtColor(glowing_result, cv2.COLOR_BGR2HSV)
    hsv[:, :, 1] = np.clip(hsv[:, :, 1].astype(np.float32) * 1.8, 0, 255).astype(np.uint8)
    hsv[:, :, 2] = np.clip(hsv[:, :, 2].astype(np.float32) * 1.2, 0, 255).astype(np.uint8)
    
    return cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)

def analyze_uv_patterns(processed_img):
    """
    ML-inspired pattern detection for pollination suitability.
    Analyzes the 'Bullseye' nectar guide concentration.
    """
    gray_uv = cv2.cvtColor(processed_img, cv2.COLOR_BGR2GRAY)
    h, w = gray_uv.shape
    
    # 1. Calculate Centrality (Bullseye Concentration)
    # Define a central ROI (30% of the image)
    ch, cw = int(h * 0.3), int(w * 0.3)
    center_roi = gray_uv[h//2 - ch//2 : h//2 + ch//2, w//2 - cw//2 : w//2 + cw//2]
    
    avg_center = np.mean(center_roi)
    avg_total = np.mean(gray_uv)
    
    # Ratio of center intensity to total image intensity
    # Strong bullseyes have higher central concentration
    ratio = avg_center / (avg_total + 1e-6)
    
    # 2. Derive Metrics
    suitability = np.clip(ratio * 35, 10, 100) # Pollination Suitability score
    success_rate = np.clip(suitability * 0.95 + 10, 20, 98) # Success Prediction
    
    # 3. Determine Verdict and Detailed Recommendations
    if suitability > 75:
        verdict = "Perfect"
        desc = "Strong centripetal bullseye detected. Optimal for A. mellifera."
        recs = [
            {
                'icon': 'CheckCircle2', 
                'title': 'Preserve existing pollinator-friendly conditions', 
                'desc': 'Maintain pesticide-free environments and natural soil quality to sustain high pollination performance.',
            },
            {
                'icon': 'Orbit', 
                'title': 'Expand planting coverage in surrounding areas', 
                'desc': 'Increase the number of similar high-performing plant species to extend pollinator-support zones.',
            },
            {
                'icon': 'Sparkles', 
                'title': 'Use as reference species for future landscape planning', 
                'desc': 'Prioritize these plants as model species when designing pollinator-friendly gardens, parks, and smart urban green spaces.',
            }
        ]
    elif suitability > 50:
        verdict = "Optimal"
        desc = "Well-defined nectar guides. High pollination efficiency predicted."
        recs = [
            {
                'icon': 'Zap', 
                'title': 'Increase cluster planting density', 
                'desc': 'Grouping the same species together improves visibility and foraging efficiency for bees.',
            },
            {
                'icon': 'Info', 
                'title': 'Enhance habitat support nearby', 
                'desc': 'Add pollinator-friendly shrubs or nesting zones close to optimal plants to increase visitation frequency.',
            },
            {
                'icon': 'CheckCircle2', 
                'title': 'Maintain pesticide-free micro-environments', 
                'desc': 'Reducing chemical exposure improves pollinator health and increases effective pollination success.',
            }
        ]
    else:
        verdict = "Sub-optimal"
        desc = "Diffuse UV patterns. Potential reduction in honeybee site-fidelity."
        recs = [
            {
                'icon': 'RefreshCw', 
                'title': 'Introduce native pollinator-friendly companion plants', 
                'desc': 'Add native flowering species with strong UV nectar guides near low-performing plants to improve',
            },
            {
                'icon': 'Star', 
                'title': 'Replace low UV-reflective ornamental varieties', 
                'desc': 'Substitute decorative hybrid flowers with species known to support bee navigation and nectar detection.',
            },
            {
                'icon': 'Orbit', 
                'title': 'Improve seasonal flowering continuity', 
                'desc': 'Ensure overlapping bloom cycles so bees can consistently locate nectar sources across time.',
            }
        ]
        
    return {
        'suitability': int(suitability),
        'success_rate': int(success_rate),
        'verdict': verdict,
        'description': desc,
        'recommendations': recs
    }

@app.route('/process', methods=['POST'])
def process_image():
    try:
        data = request.json
        image_data = data.get('image')
        if not image_data:
            return jsonify({'error': 'No image provided'}), 400

        # Decode base64 image
        header, encoded = image_data.split(",", 1)
        nparr = np.frombuffer(base64.b64decode(encoded), np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        # 1. Process image (Reconstruction)
        processed_img = generate_fred_honeybee_vision(img)

        # 2. Analyze patterns (ML Verdict)
        analysis = analyze_uv_patterns(processed_img)

        # 3. Decode back to base64
        _, buffer = cv2.imencode('.jpg', processed_img)
        processed_base64 = base64.b64encode(buffer).decode('utf-8')

        return jsonify({
            'reconstructed': f"data:image/jpeg;base64,{processed_base64}",
            'analysis': analysis
        })

    except Exception as e:
        print(f"Error: {e}")
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("🚀 UV Reconstruction Engine starting on port 5000...")
    app.run(host='0.0.0.0', port=5000)
