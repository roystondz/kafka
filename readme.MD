# Kafka Rider Update

A simple Kafka demo using [KafkaJS](https://kafka.js.org/) that streams rider location updates across two partitions — `north` and `south`.

## Prerequisites

- Node.js >= 14
- Docker

---

## 1. Start Kafka with Docker

### Start Zookeeper

```bash
docker run -p 2181:2181 zookeeper
```

### Start Kafka

```bash
docker run -p 9092:9092 \
  -e KAFKA_ZOOKEEPER_CONNECT=localhost:2181 \
  -e KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://localhost:9092 \
  -e KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR=1 \
  confluentinc/cp-kafka:7.3.3
```

> Make sure Zookeeper is fully started before running the Kafka container.

---

## 2. Install dependencies

```bash
npm install
```

---

## 3. Create the topic

Run this **once** to create the `rider-update` topic with 2 partitions:

```bash
node admin.js
```

---

## 4. Start a consumer

Open one or more terminals and start consumers. Each consumer needs a group ID:

```bash
# Default group (group-1)
node consumer.js

# Custom group
node consumer.js group-2
```

> Multiple consumers in the **same group** share the partitions (load balanced).  
> Consumers in **different groups** each receive all messages independently.

---

## 5. Start the producer

In a separate terminal, start the producer:

```bash
node producer.js
```

Then type messages in the format `<name> <location>`:

```
Tony north
Bruce south
Natasha north
```

- `north` → routed to **partition 0**
- anything else → routed to **partition 1**

---

## Project Structure

```
.
├── client.js      # Kafka client (shared instance)
├── admin.js       # Creates the topic
├── producer.js    # Sends location updates
├── consumer.js    # Receives and logs messages
└── package.json
```

---

## Topic Details

| Topic          | Partitions | Key               |
|----------------|------------|-------------------|
| `rider-update` | 2          | `location-update` |

| Partition | Location                    |
|-----------|-----------------------------|
| 0         | north                       |
| 1         | south (or any other value)  |
