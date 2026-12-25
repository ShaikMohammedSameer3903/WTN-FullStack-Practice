#!/usr/bin/env bash
set -euo pipefail

TOPIC_NAME="${1:-student-events}"
PARTITIONS="${2:-3}"
REPLICATION="${3:-1}"

docker exec day12-kafka kafka-topics \
  --bootstrap-server localhost:9092 \
  --create \
  --if-not-exists \
  --topic "$TOPIC_NAME" \
  --partitions "$PARTITIONS" \
  --replication-factor "$REPLICATION"

docker exec day12-kafka kafka-topics \
  --bootstrap-server localhost:9092 \
  --describe \
  --topic "$TOPIC_NAME"
