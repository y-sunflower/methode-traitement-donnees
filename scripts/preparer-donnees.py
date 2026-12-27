"""Prépare les CSV de cours à partir des trois exports décrits dans SOURCES.md."""

import argparse
import csv
from collections import Counter
from pathlib import Path


OUTPUT = Path(__file__).resolve().parents[1] / "public" / "donnees"


def read_rows(path, delimiter=","):
    with path.open(encoding="utf-8-sig", newline="") as source:
        return list(csv.DictReader(source, delimiter=delimiter))


def write_rows(filename, header, rows):
    with (OUTPUT / filename).open("w", encoding="utf-8", newline="") as target:
        writer = csv.writer(target, lineterminator="\n")
        writer.writerow(header)
        writer.writerows(rows)


def labels(values, prefix):
    return {value: f"{prefix}{i:04d}" for i, value in enumerate(sorted(set(values)), 1)}


def contact(path):
    rows = read_rows(path)
    ids = labels((row["id"] for row in rows), "P")
    sites = labels((row["cluster_id"] for row in rows), "S")
    write_rows(
        "contact.csv", ["id", "site", "condition", "item", "reponse"],
        sorted((ids[row["id"]], sites[row["cluster_id"]],
                {"0": "Contrôle", "1": "Contact imaginé"}[row["treat"]],
                row["item"].removeprefix("imaginedexplicit"), row["resp"]) for row in rows),
    )


def cooperation(path):
    rows = read_rows(path, delimiter=";")
    counts = Counter(row["session_ID"] for row in rows)
    rows = [row for row in rows if row["session_ID"] != "NA" and counts[row["session_ID"]] == 8]
    ids = labels((row["pers_ID"] for row in rows), "P")
    groups = labels((row["session_ID"] for row in rows), "G")
    prepared = []
    for row in rows:
        contributor = int(row["pers_nr"]) <= 4
        contributions = []
        for turn in range(1, 6):
            value = row[f"contr{turn}"]
            observed = value != "NA" and (contributor or turn == 5)
            contributions.append(value.replace(",", ".") if observed else "")
        prepared.append((ids[row["pers_ID"]], groups[row["session_ID"]],
                         "Contribution" if contributor else "Sanction", *contributions))
    write_rows("cooperation.csv", ["id", "groupe", "role", *(f"tour_{i}" for i in range(1, 6))], sorted(prepared))


def appartenance(path):
    rows = read_rows(path)
    ids = labels((row["id"] for row in rows), "P")
    write_rows(
        "appartenance.csv", ["id", "item", "reponse"],
        sorted((ids[row["id"]], int(row["item"].removeprefix("belong_")), row["resp"]) for row in rows),
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("contact", type=Path)
    parser.add_argument("cooperation", type=Path)
    parser.add_argument("appartenance", type=Path)
    args = parser.parse_args()
    contact(args.contact)
    cooperation(args.cooperation)
    appartenance(args.appartenance)
