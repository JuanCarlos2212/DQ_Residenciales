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

## Validación

```bash
npm run build
npx eslint .
```
