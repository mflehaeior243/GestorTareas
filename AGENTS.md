# Instrucciones del proyecto: GestorTareas

## 1. Descripción

GestorTareas es una aplicación web para administrar tareas personales.

El proyecto está en su etapa inicial de desarrollo.

## 2. Tecnologías

- Backend: ASP.NET Core Web API.
- Framework: .NET 10.
- Lenguaje backend: C#.
- Frontend previsto: React.
- Base de datos: PostgreSQL.
- ORM previsto: Entity Framework Core.
- Proveedor de PostgreSQL previsto: Npgsql.

No asumas que las tecnologías previstas ya están configuradas.

## 3. Arquitectura

- La solución .NET se encuentra en la raíz.
- Los proyectos de código fuente se encuentran en `src/`.
- La API se encuentra en `src/GestorTareas.Api/`.
- La API utiliza controladores.
- No introduzcas patrones o capas adicionales sin justificar su necesidad.

## 4. Reglas de desarrollo

- Analiza el código existente antes de modificarlo.
- No inventes clases, métodos, propiedades ni dependencias.
- No dupliques funcionalidades existentes.
- Respeta las convenciones de C# y ASP.NET Core.
- Mantén las responsabilidades separadas.
- Evita agregar dependencias innecesarias.
- No modifiques archivos ajenos a la tarea solicitada.

## 5. Reglas de trabajo con agentes

- Para tareas nuevas, analiza primero los requisitos.
- Si existen decisiones técnicas pendientes, indícalas.
- No implementes funcionalidades sin autorización cuando se haya solicitado solamente un análisis o planificación.
- Explica las decisiones técnicas importantes.
- No afirmes que una funcionalidad está probada sin ejecutar las verificaciones correspondientes.

## 6. Verificación

- Compila con `dotnet build`.
- Ejecuta las pruebas pertinentes.
- Informa los errores encontrados.
- No ocultes advertencias ni fallos de compilación.