#!/bin/bash

# Kubernetes deployment configuration for Telecom Enterprise Platform
# Requirements: kubectl, helm

echo "🚀 Deploying Telecom Enterprise Platform to Kubernetes"

# Create namespace
kubectl create namespace telecom --dry-run=client -o yaml | kubectl apply -f -

# Create secrets
kubectl create secret generic telecom-secrets \
  --from-literal=mongodb-uri=$MONGODB_URI \
  --from-literal=jwt-secret=$JWT_SECRET \
  -n telecom \
  --dry-run=client -o yaml | kubectl apply -f -

# Create ConfigMap for environment variables
kubectl create configmap telecom-config \
  --from-literal=node-env=production \
  --from-literal=port=5000 \
  -n telecom \
  --dry-run=client -o yaml | kubectl apply -f -

# Deploy backend
kubectl apply -f - <<EOF
apiVersion: apps/v1
kind: Deployment
metadata:
  name: telecom-server
  namespace: telecom
spec:
  replicas: 3
  selector:
    matchLabels:
      app: telecom-server
  template:
    metadata:
      labels:
        app: telecom-server
    spec:
      containers:
      - name: server
        image: your-registry/telecom-server:latest
        ports:
        - containerPort: 5000
        env:
        - name: MONGODB_URI
          valueFrom:
            secretKeyRef:
              name: telecom-secrets
              key: mongodb-uri
        - name: JWT_SECRET
          valueFrom:
            secretKeyRef:
              name: telecom-secrets
              key: jwt-secret
        - name: NODE_ENV
          valueFrom:
            configMapKeyRef:
              name: telecom-config
              key: node-env
        livenessProbe:
          httpGet:
            path: /api/health
            port: 5000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /api/health
            port: 5000
          initialDelaySeconds: 5
          periodSeconds: 5
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
---
apiVersion: v1
kind: Service
metadata:
  name: telecom-server-service
  namespace: telecom
spec:
  selector:
    app: telecom-server
  ports:
  - protocol: TCP
    port: 5000
    targetPort: 5000
  type: ClusterIP
EOF

# Deploy frontend
kubectl apply -f - <<EOF
apiVersion: apps/v1
kind: Deployment
metadata:
  name: telecom-client
  namespace: telecom
spec:
  replicas: 2
  selector:
    matchLabels:
      app: telecom-client
  template:
    metadata:
      labels:
        app: telecom-client
    spec:
      containers:
      - name: client
        image: your-registry/telecom-client:latest
        ports:
        - containerPort: 3000
        resources:
          requests:
            memory: "128Mi"
            cpu: "100m"
          limits:
            memory: "256Mi"
            cpu: "200m"
---
apiVersion: v1
kind: Service
metadata:
  name: telecom-client-service
  namespace: telecom
spec:
  selector:
    app: telecom-client
  ports:
  - protocol: TCP
    port: 3000
    targetPort: 3000
  type: LoadBalancer
EOF

# Create Ingress
kubectl apply -f - <<EOF
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: telecom-ingress
  namespace: telecom
  annotations:
    cert-manager.io/cluster-issuer: "letsencrypt-prod"
spec:
  tls:
  - hosts:
    - yourdomain.com
    secretName: telecom-tls
  rules:
  - host: yourdomain.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: telecom-client-service
            port:
              number: 3000
      - path: /api
        pathType: Prefix
        backend:
          service:
            name: telecom-server-service
            port:
              number: 5000
EOF

echo "✅ Kubernetes deployment complete!"
echo ""
echo "📊 Check deployment status:"
echo "kubectl get deployments -n telecom"
echo "kubectl get services -n telecom"
echo "kubectl get pods -n telecom"
