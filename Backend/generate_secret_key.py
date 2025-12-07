# Generate Django Secret Key
# Run this in Python shell or create a new secret key

import secrets
print(f"Your new SECRET_KEY:")
print(secrets.token_urlsafe(50))
