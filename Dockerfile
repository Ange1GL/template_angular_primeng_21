############################
# STAGE 1: Build Angular
############################
FROM node:20-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

COPY . .
RUN npm run build -- --configuration production


############################
# STAGE 2: Nginx runtime
############################
FROM nginx:1.25-alpine

# Eliminar default
RUN rm /etc/nginx/conf.d/default.conf

# Copiar configs
COPY nginx.conf /etc/nginx/nginx.conf
COPY default.conf /etc/nginx/conf.d/default.conf


COPY --from=build /app/dist/app21/browser /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
