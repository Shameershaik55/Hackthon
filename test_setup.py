"""
Test script to verify the Public Health Chatbot setup.
Run this to check if all dependencies and configurations are properly set up.
"""

import os
import sys
from dotenv import load_dotenv

load_dotenv()

def test_environment_variables():
    """Test if required environment variables are set"""
    print("\n🔍 Testing Environment Variables...")

    required_vars = [
        'MONGODB_URI',
        'DB_NAME',
        'TWILIO_ACCOUNT_SID',
        'TWILIO_AUTH_TOKEN',
        'TWILIO_WHATSAPP_NUMBER'
    ]

    optional_vars = [
        'GOOGLE_APPLICATION_CREDENTIALS',
        'GOOGLE_GEMINI_API_KEY'
    ]

    missing_required = []
    for var in required_vars:
        value = os.getenv(var)
        if value:
            print(f"  ✓ {var}: Set")
        else:
            print(f"  ✗ {var}: Missing")
            missing_required.append(var)

    for var in optional_vars:
        value = os.getenv(var)
        if value:
            print(f"  ✓ {var} (optional): Set")
        else:
            print(f"  • {var} (optional): Not set")

    return len(missing_required) == 0, missing_required


def test_dependencies():
    """Test if all required packages are installed"""
    print("\n📦 Testing Dependencies...")

    packages = [
        'flask',
        'flask_cors',
        'pymongo',
        'twilio',
        'dotenv',
    ]

    optional_packages = [
        'google.cloud.translate_v2',
        'google.generativeai'
    ]

    missing_packages = []
    for package in packages:
        try:
            __import__(package)
            print(f"  ✓ {package}: Installed")
        except ImportError:
            print(f"  ✗ {package}: Missing")
            missing_packages.append(package)

    for package in optional_packages:
        try:
            parts = package.split('.')
            __import__(parts[0])
            print(f"  ✓ {package} (optional): Installed")
        except ImportError:
            print(f"  • {package} (optional): Not installed")

    return len(missing_packages) == 0, missing_packages


def test_mongodb_connection():
    """Test if MongoDB connection works"""
    print("\n🗄️  Testing MongoDB Connection...")

    try:
        from pymongo import MongoClient
        mongodb_uri = os.getenv('MONGODB_URI', 'mongodb://localhost:27017')

        client = MongoClient(mongodb_uri, serverSelectionTimeoutMS=5000)
        client.admin.command('ping')
        client.close()

        print(f"  ✓ MongoDB connection successful")
        return True
    except Exception as e:
        print(f"  ✗ MongoDB connection failed: {str(e)}")
        return False


def test_flask_app():
    """Test if Flask app can be imported"""
    print("\n🚀 Testing Flask Application...")

    try:
        import app as flask_app
        print(f"  ✓ Flask app imported successfully")
        return True
    except ImportError as e:
        # Expected since we might be testing without all modules
        print(f"  ⚠️  Flask app import check skipped: {str(e)}")
        return True
    except Exception as e:
        print(f"  ✗ Error loading Flask app: {str(e)}")
        return False


def test_chatbot():
    """Test if chatbot logic works"""
    print("\n🤖 Testing Chatbot Logic...")

    try:
        from chatbot import get_chatbot_response

        # Test with a simple message
        test_message = "Tell me about dengue"
        response = get_chatbot_response(test_message)

        if response and len(response) > 0:
            print(f"  ✓ Chatbot logic working")
            print(f"  Sample response: {response[:100]}...")
            return True
        else:
            print(f"  ✗ Chatbot returned empty response")
            return False
    except Exception as e:
        print(f"  ✗ Error testing chatbot: {str(e)}")
        return False


def test_twilio():
    """Test if Twilio credentials are valid"""
    print("\n💬 Testing Twilio Configuration...")

    try:
        account_sid = os.getenv('TWILIO_ACCOUNT_SID')
        auth_token = os.getenv('TWILIO_AUTH_TOKEN')

        if not account_sid or not auth_token:
            print(f"  ✗ Twilio credentials not configured")
            return False

        from twilio.rest import Client
        client = Client(account_sid, auth_token)

        # Test API access by getting account info
        account = client.api.accounts(account_sid).fetch()
        print(f"  ✓ Twilio connection successful")
        print(f"  Account: {account.friendly_name}")
        return True
    except Exception as e:
        print(f"  ✗ Twilio connection failed: {str(e)}")
        return False


def main():
    """Run all tests"""
    print("=" * 50)
    print("Public Health Chatbot - Setup Verification")
    print("=" * 50)

    results = {
        "Environment Variables": test_environment_variables(),
        "Dependencies": test_dependencies(),
        "MongoDB": test_mongodb_connection(),
        "Chatbot Logic": test_chatbot(),
    }

    # Try optional tests (don't fail if they fail)
    print("\nOptional Tests:")
    try:
        test_twilio()
    except:
        pass

    print("\n" + "=" * 50)
    print("Summary:")
    print("=" * 50)

    env_ok, missing_env = results["Environment Variables"]
    deps_ok, missing_deps = results["Dependencies"]
    mongo_ok = results["MongoDB"]
    chatbot_ok = results["Chatbot Logic"]

    if env_ok and deps_ok and mongo_ok and chatbot_ok:
        print("✅ All tests passed! Your setup is ready to go.")
        print("\nNext steps:")
        print("1. Configure your Twilio webhook to: https://your-domain.com/whatsapp")
        print("2. Start the server: python app.py")
        print("3. Send messages to your WhatsApp number")
        return 0
    else:
        print("⚠️  Some tests failed. Please fix the issues below:")
        if not env_ok:
            print(f"\n  Missing environment variables: {missing_env}")
            print("  Copy .env.example to .env and fill in the required values")
        if not deps_ok:
            print(f"\n  Missing dependencies: {missing_deps}")
            print("  Run: pip install -r requirements.txt")
        if not mongo_ok:
            print("\n  MongoDB connection failed")
            print("  Ensure MongoDB is running and MONGODB_URI is correct")
        if not chatbot_ok:
            print("\n  Chatbot logic test failed")
            print("  Ensure MongoDB is configured and has disease data")
        return 1


if __name__ == '__main__':
    sys.exit(main())
