from flask import Flask, render_template, request, jsonify
import joblib
import numpy as np

app = Flask(__name__)

# Load the trained model
try:
    model = joblib.load('model.joblib')
except FileNotFoundError:
    print("Error: model.joblib not found. Please run iris_classification.py first.")
    exit(1)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        features = [
            float(data['sepal_length']),
            float(data['sepal_width']),
            float(data['petal_length']),
            float(data['petal_width'])
        ]
        
        # Predict
        prediction = model.predict([features])[0]
        # Map prediction to species name (0: setosa, 1: versicolor, 2: virginica)
        species_map = {0: 'setosa', 1: 'versicolor', 2: 'virginica'}
        result = species_map.get(prediction, "Unknown")
        
        return jsonify({'species': result})
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True)
