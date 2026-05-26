import base64
import os

from cryptography.fernet import Fernet
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

from app.config import get_settings


def _derive_key(salt: bytes) -> bytes:
    settings = get_settings()
    kdf = PBKDF2HMAC(
        algorithm=hashes.SHA256(),
        length=32,
        salt=salt,
        iterations=480_000,
    )
    return base64.urlsafe_b64encode(kdf.derive(settings.secret_key.encode()))


def encrypt_text(plaintext: str) -> str:
    salt = os.urandom(16)
    key = _derive_key(salt)
    f = Fernet(key)
    encrypted = f.encrypt(plaintext.encode())
    return base64.urlsafe_b64encode(salt + encrypted).decode()


def decrypt_text(ciphertext: str) -> str:
    raw = base64.urlsafe_b64decode(ciphertext.encode())
    salt, encrypted = raw[:16], raw[16:]
    key = _derive_key(salt)
    f = Fernet(key)
    return f.decrypt(encrypted).decode()
