
from flask import Flask 
from flask_cors import CORS 
from routes.products import products_bp 
from routes.receipts import receipts_bp 
from routes.delivery import delivery_bp 
app = Flask(__name__) 
CORS(app) 
app.register_blueprint(products_bp) 
app.register_blueprint(receipts_bp) 
app.register_blueprint(delivery_bp) 
if __name__ == "__main__": 
    app.run(debug=True)