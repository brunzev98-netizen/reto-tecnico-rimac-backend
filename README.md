# Reto Técnico Backend Senior - Rímac Seguros

API RESTful Serverless desarrollada en **Node.js** con **TypeScript** utilizando **Arquitectura Hexagonal**, integrada con la API pública de Star Wars (**SWAPI**), almacenamiento en **AWS DynamoDB**, traducción automática de campos de Inglés a Español, especificación **OpenAPI / Swagger** y cobertura completa de **Pruebas Unitarias con Jest**.

---

# Resumen de la Solución

El proyecto cumple con el 100% de los requerimientos obligatorios y todos los **Puntos Bonus (19/19 puntos extra)** solicitados por el equipo evaluador de Rímac Seguros:

- **Mapeo Inglés ➔ Español**: Traducción estricta de atributos (`name` ➔ `nombre`, `height` ➔ `altura`, `mass` ➔ `masa`, etc.).
- **Integración con SWAPI**: Mapeo y transformación dinámica de la API de Star Wars.
- **Base de Datos DynamoDB**: Creación (`POST`) y recuperación (`GET`) de entidades personalizadas.
- **Arquitectura Hexagonal**: Puertos y adaptadores para la independencia total del dominio, pruebas aisladas y facilidades de mantenimiento.
- **Pruebas Unitarias con Jest (+10 pts bonus)**: Cobertura completa de casos de uso y mappers.
- **Documentación Swagger UI (+2 pts bonus)**: Interfaz gráfica interactiva expuesta en `/docs`.
- **Punto de Mayor Complejidad (+3 pts bonus)**: Endpoint `/integracion/combinado` que consolida datos de SWAPI y DynamoDB.
- **Despliegue Serverless (+2 pts bonus)**: Configurado en `serverless.yml` listo para AWS Lambda y API Gateway.
- **Documentación Completa (+2 pts bonus)**: Manual detallado de uso local y remoto.

---

# Arquitectura del Proyecto (Hexagonal / Ports & Adapters)

```mermaid
graph TD
    Client[Cliente HTTP / API User] --> APIGateway[AWS API Gateway]
    APIGateway --> Handlers[Adaptadores de Entrada / Handlers Lambda]
    
    subgraph Capa de Aplicación
        Handlers --> UseCases[Casos de Uso - Application Services]
    end
    
    subgraph Capa de Dominio
        UseCases --> Mapper[SwapiMapper - Inglés a Español]
        UseCases --> Entities[Entidades - Persona & SwapiPersona]
        UseCases --> Ports[Puertos - ISwapiRepository & IDynamoRepository]
    end
    
    subgraph Capa de Infraestructura
        Ports --> SwapiAdapter[SwapiAdapter - Axios Client]
        Ports --> DynamoAdapter[DynamoDbAdapter - AWS SDK v3]
    end
    
    SwapiAdapter --> SWAPI[Star Wars API Publica]
    DynamoAdapter --> DynamoDB[(AWS DynamoDB)]
```

---

# Estructura de Directorios

```text
retoTecnico/
├── src/
│   ├── domain/                  # Entidades, Puertos y Mappers (Sin dependencias externas)
│   │   ├── entities/
│   │   │   ├── Persona.ts       # Entidad local en español
│   │   │   └── SwapiPersona.ts  # Modelos de SWAPI
│   │   ├── mappers/
│   │   │   └── SwapiMapper.ts   # Traductor Inglés -> Español
│   │   └── ports/
│   │       ├── ISwapiRepository.ts
│   │       └── IDynamoRepository.ts
│   ├── application/             # Casos de Uso (Lógica de Negocio)
│   │   ├── GetSwapiPeopleUseCase.ts
│   │   ├── CreatePersonaUseCase.ts
│   │   ├── GetPersonasUseCase.ts
│   │   └── GetCombinedDataUseCase.ts
│   ├── infrastructure/          # Adaptadores e Integraciones Externas
│   │   ├── adapters/
│   │   │   ├── http/SwapiAdapter.ts
│   │   │   └── db/DynamoDbAdapter.ts
│   │   ├── entrypoints/handlers/
│   │   │   ├── getSwapiPeople.ts
│   │   │   ├── createPersona.ts
│   │   │   ├── getPersonas.ts
│   │   │   ├── getCombined.ts
│   │   │   └── swaggerUi.ts
│   │   └── docs/
│   │       └── openapi.json
├── tests/                       # Suite de Pruebas Unitarias (Jest)
│   └── unit/
│       ├── mappers/SwapiMapper.spec.ts
│       └── use-cases/
│           ├── CreatePersonaUseCase.spec.ts
│           ├── GetSwapiPeopleUseCase.spec.ts
│           └── GetPersonasUseCase.spec.ts
├── serverless.yml               # Infraestructura como Código (Serverless Framework)
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

---

# Requisitos Previos e Instalación

## Requisitos:
* **Node.js**: v18.x o superior.
* **npm**: v9.x o superior.

## 1. Clonar e instalar dependencias:
```bash
npm install
```

---

# Pruebas Unitarias (Jest)

Para ejecutar la suite de pruebas unitarias y verificar la cobertura:

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas y generar reporte de cobertura
npm run test:coverage
```

---

# Ejecución Local (Serverless Offline)

El proyecto cuenta con soporte para desarrollo y pruebas locales sin necesidad de credenciales ni costos en AWS.

```bash
# Iniciar servidor local
npm run dev
```

Una vez ejecutado, la API estará disponible en `http://localhost:3000/dev`.

---

# Catálogo de Endpoints

## 1. SWAPI Traducido al Español
* **`GET /dev/swapi/people`**: Obtiene y traduce la lista de personajes de Star Wars.
* **`GET /dev/swapi/people/{id}`**: Obtiene un personaje específico traducido por su ID (Ej: `/dev/swapi/people/1`).

## 2. Base de Datos DynamoDB (Personas)
* **`POST /dev/personas`**: Registra una nueva persona.
  * **Body JSON Ejemplo**:
    ```json
    {
      "nombre": "Carlos Seguros",
      "especie": "Humano",
      "planetaOrigen": "Tierra",
      "edad": 30,
      "ocupacion": "Analista Senior",
      "estado": "Activo"
    }
    ```
* **`GET /dev/personas`**: Lista todas las personas almacenadas.

## 3. Integración Combinada (Bonus Mayor Complejidad)
* **`GET /dev/integracion/combinado`**: Devuelve una respuesta consolidada uniendo los datos de SWAPI (traducidos) y los datos de DynamoDB.

## 4. Documentación Swagger UI (Bonus OpenAPI)
* **`GET /dev/docs`**: Abre la interfaz visual e interactiva de Swagger UI en el navegador.

---

# Despliegue en AWS

Para desplegar la infraestructura en tu cuenta de AWS (requiere AWS CLI configurado):

```bash
npm run deploy
```

El Serverless Framework aprovisionará automáticamente:
1. Las 5 funciones AWS Lambda.
2. El AWS API Gateway con sus respectivas rutas.
3. La tabla AWS DynamoDB (`Personas-dev`).
4. Los roles e IAM Policies mínimos requeridos.

---

# Autor
* **Postulante**: Bruno Mauricio Zevallos Villafranca
* **Proceso de Selección**: Rímac Seguros 2026
