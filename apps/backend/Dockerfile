# Multi-stage production build for Markov Collector & Native Load Balancer
FROM rust:1.80-slim-bookworm AS builder

WORKDIR /usr/src/markov

# Install build dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    pkg-config \
    libssl-dev \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Copy workspace manifest and source crates
COPY Cargo.toml Cargo.lock ./
COPY apps/backend ./apps/backend

# Build release binaries for both collector and native load balancer
RUN cargo build --release -p markov-collector -p markov-lb

# Production minimal runtime image
FROM debian:bookworm-slim AS runner

RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates \
    libssl3 \
    && rm -rf /var/lib/apt/lists/*

# Create unprivileged service user
RUN useradd -u 10001 -m -s /bin/sh markov

WORKDIR /app

# Copy compiled binaries from builder
COPY --from=builder /usr/src/markov/target/release/markov-collector /usr/local/bin/markov-collector
COPY --from=builder /usr/src/markov/target/release/markov-lb /usr/local/bin/markov-lb

USER markov

EXPOSE 8080

ENV MARKOV_PORT=8080 \
    MARKOV_DB_TYPE=sql \
    RUST_LOG=info

ENTRYPOINT ["/usr/local/bin/markov-collector"]
