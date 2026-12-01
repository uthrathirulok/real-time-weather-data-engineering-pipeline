import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from sqlalchemy import create_engine, text
from sqlalchemy.engine import URL
from src.database import (
    get_database_engine,
    DB_HOST,
    DB_PORT,
    DB_NAME,
    DB_USER,
    DB_PASSWORD,
)

TABLES = [
    "weather_records",
    "rejected_weather_records",
    "pipeline_runs",
]

local_engine = None
neon_engine = None

try:
    # Connect to local PostgreSQL
    local_url = URL.create(
        "postgresql+psycopg",
        username=DB_USER,
        password=DB_PASSWORD,
        host=DB_HOST,
        port=int(DB_PORT),
        database=DB_NAME,
    )

    local_engine = create_engine(local_url)
    neon_engine = get_database_engine()

    # Read local records
    local_data = {}

    with local_engine.connect() as connection:
        for table in TABLES:
            result = connection.execute(
                text(f'SELECT * FROM "{table}" ORDER BY id')
            )
            local_data[table] = [
                dict(row._mapping) for row in result.fetchall()
            ]

    print("Local records prepared:")
    for table, records in local_data.items():
        print(f"{table}: {len(records)}")

    # Safety check: Neon must be empty
    with neon_engine.connect() as connection:
        for table in TABLES:
            count = connection.execute(
                text(f'SELECT COUNT(*) FROM "{table}"')
            ).scalar()

            if count != 0:
                raise RuntimeError(
                    f"Neon table {table} is not empty. Migration stopped."
                )

    print("\nNeon is empty. Starting migration...")

    # One transaction for all tables
    with neon_engine.begin() as connection:
        for table in TABLES:
            records = local_data[table]

            if not records:
                print(f"{table}: no records to copy")
                continue

            columns = list(records[0].keys())

            column_sql = ", ".join(f'"{col}"' for col in columns)
            value_sql = ", ".join(f":{col}" for col in columns)

            insert_sql = text(
                f'INSERT INTO "{table}" ({column_sql}) '
                f"VALUES ({value_sql})"
            )

            connection.execute(insert_sql, records)

            # Reset the ID sequence only when records exist
            max_id = max(record["id"] for record in records)

            connection.execute(
                text("""
                    SELECT setval(
                        pg_get_serial_sequence(:table_name, 'id'),
                        :max_id,
                        true
                    )
                """),
                {
                    "table_name": f"public.{table}",
                    "max_id": max_id,
                },
            )

            print(f"{table}: copied {len(records)} records")

    print("\nMigration completed successfully!")

except Exception as exc:
    print("\nMigration failed.")
    print("Error type:", type(exc).__name__)
    print("If the Neon transaction failed, it will be rolled back.")

finally:
    if local_engine:
        local_engine.dispose()
    if neon_engine:
        neon_engine.dispose()