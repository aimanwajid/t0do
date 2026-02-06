import requests
import json
from datetime import datetime
import time

# Test the backend API directly to ensure it's working
BASE_URL = "http://127.0.0.1:8000"

def test_backend_connection():
    """Test if the backend is accessible"""
    try:
        response = requests.get(BASE_URL)
        print(f"Backend connection: {response.status_code} - {response.json()}")
        return True
    except Exception as e:
        print(f"Backend connection failed: {e}")
        return False

def test_auth_flow():
    """Test the complete auth flow: register, login, access protected route"""
    try:
        # Create unique credentials to avoid conflicts
        timestamp = str(int(time.time()))
        email = f"test_{timestamp}@example.com"
        password = "password123"
        
        print(f"Using credentials: {email}")
        
        # Register a new user
        register_data = {
            "email": email,
            "password": password
        }
        
        register_response = requests.post(f"{BASE_URL}/api/auth/register", json=register_data)
        print(f"Registration response: {register_response.status_code}")
        if register_response.status_code != 200:
            print(f"Registration failed: {register_response.text}")
            return None
        
        print("User registered successfully.")
        
        # Login with the new user
        login_data = {
            "email": email,
            "password": password
        }
        
        login_response = requests.post(f"{BASE_URL}/api/auth/login", json=login_data)
        print(f"Login response: {login_response.status_code}")
        if login_response.status_code != 200:
            print(f"Login failed: {login_response.text}")
            return None
            
        token_data = login_response.json()
        token = token_data.get('access_token')
        print(f"Login successful. Token received: {token[:20]}...")
        
        # Check token expiration
        import base64
        import json
        try:
            header, payload, signature = token.split('.')
            payload += '=' * (4 - len(payload) % 4)
            decoded_payload = base64.urlsafe_b64decode(payload)
            payload_json = json.loads(decoded_payload)
            exp_timestamp = payload_json.get('exp')
            current_time = time.time()
            print(f"Token expires at: {datetime.fromtimestamp(exp_timestamp)}")
            print(f"Current time: {datetime.fromtimestamp(current_time)}")
            print(f"Time until expiration: {exp_timestamp - current_time} seconds")
        except Exception as e:
            print(f"Could not decode token to check expiration: {e}")
        
        # Test accessing protected route immediately
        headers = {
            "Authorization": f"Bearer {token}"
        }
        protected_response = requests.get(f"{BASE_URL}/api/auth/me", headers=headers)
        print(f"Protected route response: {protected_response.status_code}")
        print(f"Protected route response body: {protected_response.text}")
        
        if protected_response.status_code == 200:
            print("SUCCESS: Protected route accessed successfully!")
            return token
        else:
            print("FAILED: Could not access protected route")
            return None
        
    except Exception as e:
        print(f"Auth flow test failed: {e}")
        return None

if __name__ == "__main__":
    print("Testing backend authentication system...")
    
    # Test backend connection
    if test_backend_connection():
        # Test the complete auth flow
        token = test_auth_flow()
        
        if token:
            print("\nAll tests passed! Authentication system is working correctly.")
        else:
            print("\nSome tests failed.")
    
    print("\nTest completed.")