import pandas as pd
import os

input_file = os.path.join("data", "goibibo_com-travel_sample.csv")
output_file = os.path.join("data", "hotels.csv")

df = pd.read_csv(input_file)

columns_to_keep = [
    "property_id",
    "property_name",
    "property_type",
    "hotel_category",
    "hotel_star_rating",
    "site_review_count",
    "site_review_rating",
    "city",
    "state",
    "address",
    "area",
    "locality",
    "latitude",
    "longitude",
    "hotel_facilities",
    "room_type",
    "room_count",
    "room_area",
    "room_facilities",
    "point_of_interest",
    "hotel_description",
    "pageurl"
]

existing_columns = [column for column in columns_to_keep if column in df.columns]

df = df[existing_columns]

df = df.drop_duplicates(subset=["property_id"])

text_columns = [
    "property_name",
    "property_type",
    "hotel_category",
    "city",
    "state",
    "address",
    "area",
    "locality",
    "hotel_facilities",
    "room_type",
    "room_area",
    "room_facilities",
    "point_of_interest",
    "hotel_description",
    "pageurl"
]

for column in text_columns:
    if column in df.columns:
        df[column] = df[column].fillna("").astype(str).str.strip()

numeric_columns = [
    "hotel_star_rating",
    "site_review_count",
    "site_review_rating",
    "latitude",
    "longitude",
    "room_count"
]

for column in numeric_columns:
    if column in df.columns:
        df[column] = pd.to_numeric(df[column], errors="coerce")

df = df.dropna(subset=["property_name", "city"])

df.to_csv(output_file, index=False, encoding="utf-8-sig")

print("Dataset cleaning completed.")
print(f"Input records: {len(pd.read_csv(input_file))}")
print(f"Cleaned records: {len(df)}")
print(f"Columns kept: {len(df.columns)}")
print(f"Output file: {output_file}")