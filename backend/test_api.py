import requests
import jwt
import time

# Create a mock JWT token for testing
SECRET_KEY = "your-super-secret-jwt-key-here-make-it-long-and-random"
FAKE_USER_ID = "test_user_123"

# Create a JWT token
payload = {
    "sub": FAKE_USER_ID,
    "exp": int(time.time()) + 3600  # Expires in 1 hour
}
token = jwt.encode(payload, SECRET_KEY, algorithm="HS256")

headers = {
    "Authorization": f"Bearer {token}",
    "Content-Type": "application/json"
}

# Test the root endpoint
print("Testing root endpoint...")
try:
    response = requests.get("http://127.0.0.1:8000/")
    print(f"Root endpoint response: {response.status_code} - {response.json()}")
except Exception as e:
    print(f"Error connecting to root endpoint: {e}")

# Test the GET tasks endpoint
print("\nTesting GET tasks endpoint...")
try:
    response = requests.get(f"http://127.0.0.1:8000/api/{FAKE_USER_ID}/tasks", headers=headers)
    print(f"GET tasks response: {response.status_code} - {response.json()}")
except Exception as e:
    print(f"Error connecting to GET tasks endpoint: {e}")

# Test the POST tasks endpoint
print("\nTesting POST tasks endpoint...")
try:
    task_data = {
        "title": "Test task from client",
        "description": "This is a test task created via API"
    }
    response = requests.post(f"http://127.0.0.1:8000/api/{FAKE_USER_ID}/tasks", headers=headers, json=task_data)
    print(f"POST task response: {response.status_code}")
    if response.status_code == 201:
        print(f"Created task: {response.json()}")
    else:
        print(f"Error details: {response.text}")
except Exception as e:
    print(f"Error connecting to POST tasks endpoint: {e}")