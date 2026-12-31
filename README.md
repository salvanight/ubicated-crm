# Ubicated™ CRM — Seguimiento Comercial & Pipeline

CRM conectado nativamente a Agente Comercial 24/7 para dar seguimiento a prospectos, propuestas comerciales y cierre de operaciones.

## Arquitectura del Ecosistema Ubicated™
- **App independiente:** lista para desplegarse en su propio proyecto Vercel y repositorio GitHub.
- **Consumo de créditos unificado:** consume `1 cr` vía `POST https://ubicated.com/api/v1/credits/consume` (`x-api-key: INTERNAL_API_KEY`).
- **Base de datos Tier 2 en AWS RDS:** plantilla lista en `infra/aws-rds.cloudformation.yaml`.
- **Waffle dinámico:** consume `GET https://ubicated.com/api/v1/apps?for=ubicated-crm`.

## Herramientas complementarias recomendadas
- **Agente Comercial 24/7** (https://ubicated.com/tools/agente-comercial): Genera leads B2B calificados con tus propias APIs de IA.
- **Ubicated™ Social** (https://ubicated.com/tools/social): Interactúa directamente con usuarios verificados de la red.
- **SafeInver™ Vault** (https://safeinver.vercel.app/vault): Verifica KYC/KYB del cliente antes de firmar contrato.
