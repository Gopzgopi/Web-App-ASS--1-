from flask import Flask, request, jsonify, send_file
from flask_pymongo import PyMongo
from bson import ObjectId
from flask_cors import CORS
import os
import requests
import csv
import io
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

app.config["MONGO_URI"] = os.getenv("MONGO_URI")
mongo = PyMongo(app)
weather_collection = mongo.db.weather

OPENWEATHER_KEY = os.getenv("OPENWEATHER_KEY")

# ---------- CRUD Routes ----------

@app.route("/weather", methods=["POST"])
def create_weather():
    data = request.json
    location = data.get("location")
    start_date = data.get("startDate")
    end_date = data.get("endDate")

    if not location or not start_date or not end_date:
        return jsonify({"error": "Missing fields"}), 400

    # Fetch weather from OpenWeather API
    url = f"http://api.openweathermap.org/data/2.5/weather?q={location}&appid={OPENWEATHER_KEY}&units=metric"
    r = requests.get(url)
    if r.status_code != 200:
        return jsonify({"error": "Invalid location"}), 400

    weather_data = r.json()
    record = {
        "location": location,
        "startDate": start_date,
        "endDate": end_date,
        "temperature": weather_data["main"]["temp"],
        "description": weather_data["weather"][0]["description"]
    }
    inserted = weather_collection.insert_one(record)
    record["_id"] = str(inserted.inserted_id)
    return jsonify(record), 201

@app.route("/weather", methods=["GET"])
def get_weather():
    records = []
    for doc in weather_collection.find():
        doc["_id"] = str(doc["_id"])
        records.append(doc)
    return jsonify(records)

@app.route("/weather/<id>", methods=["PUT"])
def update_weather(id):
    data = request.json
    update_data = {}
    if "location" in data:
        update_data["location"] = data["location"]
    if "startDate" in data:
        update_data["startDate"] = data["startDate"]
    if "endDate" in data:
        update_data["endDate"] = data["endDate"]
    if "description" in data:
        update_data["description"] = data["description"]

    weather_collection.update_one({"_id": ObjectId(id)}, {"$set": update_data})
    return jsonify({"message": "Record updated"})

@app.route("/weather/<id>", methods=["DELETE"])
def delete_weather(id):
    weather_collection.delete_one({"_id": ObjectId(id)})
    return jsonify({"message": "Record deleted"})

@app.route("/export", methods=["GET"])
def export_data():
    format_type = request.args.get("format", "json")
    records = []
    for doc in weather_collection.find():
        doc["_id"] = str(doc["_id"])
        records.append(doc)

    if format_type == "csv":
        output = io.StringIO()
        writer = csv.DictWriter(output, fieldnames=records[0].keys())
        writer.writeheader()
        writer.writerows(records)
        output.seek(0)
        return send_file(io.BytesIO(output.getvalue().encode()), mimetype="text/csv", as_attachment=True, download_name="weather.csv")
    return jsonify(records)

if __name__ == "__main__":
    app.run(debug=True)