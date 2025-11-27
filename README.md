# Iris Flower Classification

A machine learning project that classifies Iris flowers into three species (Setosa, Versicolor, Virginica) based on their sepal and petal measurements. This project includes a Python script for model training and a Flask web application for the user interface.

## Project Structure

- `iris_classification.py`: Script to load data, train the Logistic Regression model, and save it.
- `app.py`: Flask backend to serve the web application and handle API requests.
- `model.joblib`: The trained machine learning model (generated after running the training script).
- `templates/index.html`: The frontend HTML structure.
- `static/style.css`: Modern styling for the application.
- `static/script.js`: Frontend logic for handling user input and displaying results.

## Prerequisites

- Python 3.x
- pip (Python package installer)

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/21108144-code/iris-flower-classification
   cd "Iris Flower Classification"
   ```

2. Install the required packages:
   ```bash
   pip install pandas scikit-learn flask numpy joblib
   ```

## Usage

### 1. Train the Model

First, train the model to generate the `model.joblib` file:

```bash
python iris_classification.py
```

You should see output indicating the model accuracy and that the model was saved successfully.

### 2. Run the Web Application

Start the Flask server:

```bash
python app.py
```

### 3. Access the Interface

Open your web browser and go to:
`http://127.0.0.1:5000`

Enter the Sepal Length, Sepal Width, Petal Length, and Petal Width to get a prediction.

## Dataset

The project uses the standard Iris dataset provided by Scikit-learn, which corresponds to the [Iris Dataset on Kaggle](https://www.kaggle.com/datasets/saurabh00007/iriscsv).
