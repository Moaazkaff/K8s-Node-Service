# K8s-Node-Service

A simple Node.js web service built with Express.js, designed to run in a Kubernetes environment. The service responds with a greeting message including the hostname of the running instance.

## Description

This project demonstrates a basic Node.js application containerized with Docker and deployed to Kubernetes. It exposes a single endpoint (`/`) that returns a "Hello" message with the server's hostname, useful for testing load balancing and pod identification in K8s clusters.

## Prerequisites

- Node.js (version 14 or higher)
- Docker
- Kubernetes cluster (e.g., Minikube, kind, or a cloud provider)
- kubectl configured to access your cluster

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Moaazkaff/K8s-Node-Service.git
   cd K8s-Node-Service
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running Locally

To run the service locally for development:

```bash
npm start
```

The server will start on `http://localhost:3000`. Visit `http://localhost:3000/` in your browser to see the greeting message.

## Docker

### Build the Image

```bash
docker build -t moaaz65/node:new .
```

### Run the Container

```bash
docker run -p 3000:3000 moaaz65/node:new
```

Access the service at `http://localhost:3000`.

## Kubernetes Deployment

1. Apply the deployment:
   ```bash
   kubectl apply -f node-deployment.yml
   ```

2. Check the pods:
   ```bash
   kubectl get pods
   ```

3. To expose the service (if not already exposed), create a Service resource or use port forwarding:
   ```bash
   kubectl port-forward deployment/myapp 3000:3000
   ```

   Then access at `http://localhost:3000`.

## Usage

- **Endpoint**: `GET /`
- **Response**: JSON or plain text with a greeting message including the hostname.

Example response:
```
Hello from my-pod-123!
```

This can be used to verify which pod is serving the request in a Kubernetes cluster with multiple replicas.

## Contributing

Feel free to submit issues and pull requests on [GitHub](https://github.com/Moaazkaff/K8s-Node-Service).