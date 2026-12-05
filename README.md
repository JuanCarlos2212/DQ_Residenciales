# Don Quisho Residencial

Landing page de las residenciales de habitaciones y departamentos en Huancayo.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [la landing local](http://localhost:3000).

## Contacto por WhatsApp

La landing usa el número comercial publicado, 964 727 880. Los datos de contacto, los horarios y los mensajes de WhatsApp se mantienen en `src/lib/contact.ts`.

Para cambiar solo el destino de WhatsApp, añade `NEXT_PUBLIC_WHATSAPP_NUMBER` a `.env.local` con el código de país seguido del número, usando solo dígitos. Reinicia el servidor de desarrollo o vuelve a compilar la web. Si la variable falta o tiene un formato inválido, los enlaces usan el número comercial configurado en el proyecto.

## Mapas de las residenciales

La sección muestra una búsqueda por dirección para cada residencial. Para fijar una ubicación exacta, elige **Compartir → Insertar un mapa** en Google Maps y copia el `src` del iframe en `.env.local`. Usa `GOOGLE_MAPS_APARTMENTS_EMBED_URL` para departamentos y `GOOGLE_MAPS_ROOMS_EMBED_URL` para habitaciones. La variable anterior `GOOGLE_MAPS_EMBED_URL` sigue siendo compatible únicamente con departamentos. Vuelve a ejecutar `npm run build` después de configurar los enlaces.

## Validación

```bash
npm run build
npx eslint .
```
