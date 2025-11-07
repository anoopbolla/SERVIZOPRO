from flask import Flask
from extensions import db
from flask_cors import CORS

# Initialize Flask app
app = Flask(__name__)  # <- use name not name

CORS(app, origins=["http://localhost:3001"])

# ✅ MySQL connection using SQLAlchemy + PyMySQL
# Password has @ so we encode it as %40
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://servizo_user:servizoprodb%40@localhost/servizo'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize DB
db.init_app(app)

# Import models AFTER db.init_app() to avoid circular import
from models import User, Wallet, Order

# Create all tables
with app.app_context():
    db.create_all()
    print("✅ All tables created successfully!")

# Import and register Blueprints AFTER creating tables
from routes.auth import auth_bp
from routes.admin import admin_bp
from routes.chatbot import chatbot_bp
from routes.emailer import emailer_bp
from routes.payment import payment_bp
from routes.wallet import wallet_bp
from routes.order import order_bp

# Register blueprints
app.register_blueprint(auth_bp, url_prefix='/auth')
app.register_blueprint(admin_bp, url_prefix='/admin')
app.register_blueprint(chatbot_bp, url_prefix='/chatbot')
app.register_blueprint(emailer_bp, url_prefix='/emailer')
app.register_blueprint(payment_bp, url_prefix='/payment')
app.register_blueprint(wallet_bp, url_prefix='/wallet')
app.register_blueprint(order_bp, url_prefix='/order')

# Example route to check server
@app.route('/')
def home():
    return "Servizo Backend Connected Successfully!"

# Run the app
if __name__ == '__main__':  # <- use name not name
    app.run(debug=True)