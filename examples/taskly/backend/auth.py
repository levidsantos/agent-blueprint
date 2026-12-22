import jwt
SECRET = "change-me"
def login(user, pw):
    return jwt.encode({"sub": user}, SECRET)
