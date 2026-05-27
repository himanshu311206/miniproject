from flask import Flask, render_template
import requests

app = Flask(__name__)

API_KEY = "a718cea25ab5418e92ebf3a1c8a5c027"

@app.route('/')
def home():
    url = f"https://newsapi.org/v2/top-headlines?country=in&apiKey={a718cea25ab5418e92ebf3a1c8a5c027}"
    response = requests.get(url)
    data = response.json()

    articles = data.get("articles", [])
    return render_template("index.html", articles=articles)

if __name__ == "__main__":
    app.run(debug=True)