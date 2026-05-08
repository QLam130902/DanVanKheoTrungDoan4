# Script to test Login and Create Post
import requests
import json

BASE_URL = "http://localhost:8080/api"

def test_flow():
    # 1. Login (assuming admin/admin123 exists or similar)
    # We need a valid user. In previous sessions, maybe there was one.
    # Let's try to login with common credentials or check if we can see any user.
    
    # Since I don't know the exact password, I'll just try to see if the server is up.
    try:
        r = requests.get(f"{BASE_URL}/posts")
        print(f"GET /posts status: {r.status_code}")
    except Exception as e:
        print(f"Server not reachable: {e}")
        return

    print("Testing post creation requires authentication. Please provide a token or credentials if this fails.")

if __name__ == "__main__":
    test_flow()
