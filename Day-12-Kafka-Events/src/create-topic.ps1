param(
    [string]$TopicName = "student-events",
    [int]$Partitions = 3,
    [int]$ReplicationFactor = 1
)

docker exec day12-kafka kafka-topics `
  --bootstrap-server localhost:9092 `
  --create `
  --if-not-exists `
  --topic $TopicName `
  --partitions $Partitions `
  --replication-factor $ReplicationFactor

docker exec day12-kafka kafka-topics `
  --bootstrap-server localhost:9092 `
  --describe `
  --topic $TopicName
