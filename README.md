# Sentinel: Production-Grade Fraud Detection System 🚀

Sentinel es una plataforma avanzada de análisis de fraude diseñada para instituciones financieras modernas. Utiliza una arquitectura basada en grafos y propagación de riesgos para identificar patrones sospechosos que pasan desapercibidos en sistemas relacionales tradicionales.

## 🏗️ Arquitectura del Sistema

```mermaid
graph TD
    Client[Next.js Frontend] --> API[FastAPI Backend]
    API --> PG[(PostgreSQL - Alertas)]
    API --> Neo4j[(Neo4j - Grafo de Transacciones)]
    API --> Engine[Risk Propagation Engine]
```

## 🛠️ Stack Tecnológico

*   **Frontend**: Next.js 14, Tailwind CSS, Lucide Icons, React Force Graph.
*   **Backend**: FastAPI (Python 3.12), SQLAlchemy (Async), Neo4j Driver.
*   **Databases**: 
    *   **PostgreSQL**: Almacena metadatos de usuarios, registros de transacciones y alertas.
    *   **Neo4j**: Modela las relaciones `(:User)-[:TRANSFERS_TO]->(:User)` para análisis de red.
*   **Infraestructura**: Docker & Docker Compose.

## 🧠 Motor de Riesgo

El sistema implementa un algoritmo de propagación de riesgo iterativo:
`riesgo(u) = base_score + α * promedio(riesgo de vecinos)`

Este modelo permite que el "contagio" de fraude se detecte automáticamente en clústeres de usuarios conectados, incluso si un usuario individual no tiene un comportamiento sospechoso aislado.

## 🚀 Instrucciones de Inicio Rápido

1.  **Clonar el repositorio** y entrar al directorio.
2.  **Iniciar con Docker**:
    ```bash
    docker-compose up -d
    ```
3.  **Poblar con Datos Sintéticos**:
    ```bash
    docker exec -it -e PYTHONPATH=/app sentinel_api python scripts/seed.py
    ```
4.  **Ejecutar Motor de Riesgo** (Opcional, manual):
    ```bash
    # Puedes invocar el motor desde un script o endpoint
    ```
5.  **Acceder al Dashboard**: 
    *   Frontend: `http://localhost:3000`
    *   API Docs: `http://localhost:8000/docs`

## 📊 Patrones Detectados en Modo Demo

El script de `seed.py` genera automáticamente:
*   **Circular Fraud**: Ciclos de transferencias (A -> B -> C -> A) con montos elevados.
*   **High-Degree Hubs**: Cuentas que reciben múltiples transferencias de nodos de alto riesgo.

---
*Desarrollado como un MVP de grado bancario para demostración de detección de fraude avanzada.*
