import os
from pymongo import MongoClient
from pymongo.errors import ServerSelectionTimeoutError
import logging

logger = logging.getLogger(__name__)

class DatabaseConnection:
    _instance = None
    _client = None
    _db = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(DatabaseConnection, cls).__new__(cls)
        return cls._instance

    def __init__(self):
        if self._client is None:
            self.connect()

    def connect(self):
        """Establish connection to MongoDB"""
        try:
            mongodb_uri = os.getenv('MONGODB_URI', 'mongodb://localhost:27017')
            db_name = os.getenv('DB_NAME', 'public_health_chatbot')

            self._client = MongoClient(mongodb_uri, serverSelectionTimeoutMS=5000)
            self._db = self._client[db_name]

            # Test the connection
            self._client.admin.command('ping')
            logger.info("Connected to MongoDB successfully")

        except ServerSelectionTimeoutError:
            logger.error("Failed to connect to MongoDB. Check your connection string and ensure MongoDB is running.")
            raise
        except Exception as e:
            logger.error(f"Error connecting to MongoDB: {str(e)}")
            raise

    def get_db(self):
        """Get the database instance"""
        if self._db is None:
            self.connect()
        return self._db

    def close(self):
        """Close the database connection"""
        if self._client:
            self._client.close()
            logger.info("MongoDB connection closed")


def initialize_db():
    """Initialize database and create collections if needed"""
    try:
        db = get_database()

        # Create collections if they don't exist
        if 'faqs' not in db.list_collection_names():
            db.create_collection('faqs')
            logger.info("Created 'faqs' collection")

        if 'conversations' not in db.list_collection_names():
            db.create_collection('conversations')
            logger.info("Created 'conversations' collection")

        if 'disease_knowledge_base' not in db.list_collection_names():
            db.create_collection('disease_knowledge_base')
            # Insert default disease data
            insert_default_diseases(db)
            logger.info("Created 'disease_knowledge_base' collection and inserted default data")

        if 'outbreak_alerts' not in db.list_collection_names():
            db.create_collection('outbreak_alerts')
            logger.info("Created 'outbreak_alerts' collection")

    except Exception as e:
        logger.error(f"Error initializing database: {str(e)}")
        raise


def insert_default_diseases(db):
    """Insert default disease data into the knowledge base"""
    diseases = [
        {
            "disease": "dengue",
            "symptoms": ["high fever", "headache", "joint pain", "skin rash", "muscle pain"],
            "prevention": ["avoid mosquito bites", "remove stagnant water", "use insect repellent", "wear protective clothing"],
            "vaccination": "No specific vaccine for dengue, but dengvaxia is available in some regions",
            "treatment": "Rest, fluids, and pain relief medication"
        },
        {
            "disease": "malaria",
            "symptoms": ["fever", "chills", "sweating", "headache", "muscle aches"],
            "prevention": ["use mosquito nets", "take antimalarial medication", "use insect repellent"],
            "vaccination": "Malaria vaccine (RTS,S/Mosquirix) is available",
            "treatment": "Antimalarial drugs such as artemisinin-based combination therapy"
        },
        {
            "disease": "covid-19",
            "symptoms": ["fever", "cough", "fatigue", "loss of taste/smell", "difficulty breathing"],
            "prevention": ["get vaccinated", "wear masks", "practice social distancing", "maintain hygiene"],
            "vaccination": "COVID-19 vaccines are available (Pfizer, Moderna, AstraZeneca, etc.)",
            "treatment": "Supportive care, antiviral medications available"
        },
        {
            "disease": "measles",
            "symptoms": ["high fever", "cough", "runny nose", "red eyes", "rash"],
            "prevention": ["MMR vaccination", "avoid contact with infected persons"],
            "vaccination": "MMR vaccine recommended",
            "treatment": "Vitamin A supplementation and supportive care"
        },
        {
            "disease": "tuberculosis",
            "symptoms": ["persistent cough", "chest pain", "blood in sputum", "fever", "night sweats"],
            "prevention": ["BCG vaccination for infants", "avoid prolonged exposure to infected persons"],
            "vaccination": "BCG vaccine recommended",
            "treatment": "Long-term antibiotic therapy (6+ months)"
        }
    ]

    try:
        db.disease_knowledge_base.insert_many(diseases)
        logger.info("Inserted default disease data")
    except Exception as e:
        logger.error(f"Error inserting default diseases: {str(e)}")


def get_database():
    """Get the database instance (singleton pattern)"""
    db_connection = DatabaseConnection()
    return db_connection.get_db()


def close_database():
    """Close the database connection"""
    db_connection = DatabaseConnection()
    db_connection.close()
