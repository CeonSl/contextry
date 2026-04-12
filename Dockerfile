# USAMOS NODE 22 COMO BASE PARA EVITAR EL ERROR DE ASTRO 5
FROM node:22-slim AS base
RUN apt-get update && apt-get install -y curl unzip && \
    curl -fsSL https://bun.sh/install | bash && \
    ln -s /root/.bun/bin/bun /usr/local/bin/bun
WORKDIR /app

# Etapa de Dependencias
FROM base AS deps
COPY package.json bun.lockb* ./
RUN bun install

# Etapa de Desarrollo / Build
FROM deps AS build
COPY . .
# Exponemos el puerto de Astro
EXPOSE 4321

# Por defecto, si no se cambia el comando en compose, correrá producción
# Pero lo sobreescribiremos en el compose.yml para desarrollo
CMD ["bun", "run", "dev", "--host", "0.0.0.0"]