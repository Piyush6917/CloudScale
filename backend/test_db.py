from sqlalchemy import text
from app.core.database import engine

try:
    with engine.connect() as connection:
        result = connection.execute(text("SELECT version(), current_database(), current_user"))
        version, database, user = result.fetchone()

        print("\nDATABASE CONNECTION SUCCESSFUL")
        print("PostgreSQL:", version.split(",")[0])
        print("Database:", database)
        print("User:", user)

except Exception as error:
    print("\nDATABASE CONNECTION FAILED")
    print(error)
