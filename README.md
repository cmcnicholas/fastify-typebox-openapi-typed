# Demo Repo For Fastify Typescript Typebox and OpenAPI Support

This is a minimal repro of combining the following:

- fastify
- typebox
- @fastify/type-provider-typebox
- @fastify/swagger

You can run it with `npm run dev`.

The `openapi.json` can be found at http://localhost:3000/openapi.json and will look like below.

Notice how the `components.schemas` identifiers are generated incorrectly e.g. `def-0` and `def-1`.

```JSON
{
  "openapi": "3.0.0",
  "info": {
    "version": "9.5.1",
    "title": "@fastify/swagger"
  },
  "components": {
    "schemas": {
      "def-0": {
        "type": "object",
        "properties": {
          "a": {
            "type": "number"
          },
          "b": {
            "type": "string"
          },
          "c": {
            "type": "boolean"
          }
        },
        "title": "RequestModel"
      },
      "def-1": {
        "type": "object",
        "required": [
          "message"
        ],
        "properties": {
          "message": {
            "type": "string"
          }
        },
        "title": "ResponseModel"
      }
    }
  },
  "paths": {
    "/openapi.json": {
      "get": {
        "responses": {
          "200": {
            "description": "Default Response"
          }
        }
      }
    },
    "/": {
      "get": {
        "responses": {
          "200": {
            "description": "Default Response"
          }
        }
      }
    },
    "/test": {
      "get": {
        "parameters": [
          {
            "schema": {
              "type": "number"
            },
            "in": "query",
            "name": "a",
            "required": false
          },
          {
            "schema": {
              "type": "string"
            },
            "in": "query",
            "name": "b",
            "required": false
          },
          {
            "schema": {
              "type": "boolean"
            },
            "in": "query",
            "name": "c",
            "required": false
          }
        ],
        "responses": {
          "200": {
            "description": "Default Response",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "required": [
                    "message"
                  ],
                  "properties": {
                    "message": {
                      "type": "string"
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
}
```
