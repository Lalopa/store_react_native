# MyApp - Tienda Móvil con Expo

Una aplicación móvil completa desarrollada con Expo, React Native y TypeScript que incluye autenticación, navegación, persistencia de datos y integración con API externa.

## 🚀 Características

### ✅ Autenticación
- **Login simulado** con validación de formulario
- **Persistencia de token** usando Zustand con AsyncStorage
- **Context API** para información del usuario
- **AuthGuard** para proteger rutas

### ✅ Navegación
- **Splash Screen** animado con logo
- **Bottom Navigation** con tabs (Inicio y Perfil)
- **Header Navigation** con título centrado
- **Navegación modal** para detalles de producto

### ✅ Gestión de Productos
- **Lista de productos** desde dummyjson.com
- **Búsqueda de productos** en tiempo real
- **Vista de detalle** con galería de imágenes
- **Persistencia de productos** con Zustand
- **Pull-to-refresh** para actualizar datos

### ✅ Persistencia de Datos
- **Zustand** con middleware de persistencia
- **AsyncStorage** para almacenamiento local
- **Context API** para estado global del usuario
- **Datos persistentes** entre sesiones

## 🛠️ Tecnologías Utilizadas

- **Expo** - Framework de React Native
- **React Native** - Framework móvil
- **TypeScript** - Tipado estático
- **Zustand** - Gestión de estado
- **AsyncStorage** - Almacenamiento local
- **Context API** - Estado global
- **Expo Router** - Navegación
- **Axios** - Cliente HTTP
- **DummyJSON API** - API de productos

## 📱 Estructura del Proyecto

```
app/
├── (tabs)/
│   ├── _layout.tsx          # Layout de tabs con navegación
│   ├── index.tsx            # Pantalla Home con productos
│   └── profile.tsx          # Pantalla de perfil
├── contexts/
│   └── UserContext.tsx      # Context API para usuario
├── services/
│   ├── axiosClient.ts       # Cliente HTTP
│   └── products.services.ts # Servicios de productos
├── stores/
│   ├── useAuth.ts           # Store de autenticación
│   └── useProducts.ts       # Store de productos
├── utils/
│   └── storage.ts           # Utilidades de almacenamiento
├── _layout.tsx              # Layout principal
├── login.tsx                # Pantalla de login
└── product-detail.tsx       # Detalle de producto

components/
├── AuthGuard.tsx            # Guard de autenticación
└── SplashScreen.tsx         # Pantalla de carga
```

## 🚀 Instalación y Uso

1. **Instalar dependencias:**
   ```bash
   npm install
   # o
   yarn install
   ```

2. **Ejecutar la aplicación:**
   ```bash
   npm start
   # o
   yarn start
   ```

3. **Ejecutar en dispositivo:**
   ```bash
   npm run ios
   # o
   npm run android
   ```

## 📋 Funcionalidades Implementadas

### 🔐 Sistema de Autenticación
- Login simulado (acepta cualquier email y contraseña)
- Token persistente con Zustand
- Logout con confirmación
- Redirección automática según estado de autenticación

### 🏠 Pantalla Home
- Lista de productos en grid (2 columnas)
- Búsqueda de productos
- Pull-to-refresh
- Navegación a detalle de producto
- Estados de carga y error

### 👤 Pantalla de Perfil
- Información del usuario desde Context API
- Avatar del usuario
- Datos persistentes
- Botón de logout

### 📦 Detalle de Producto
- Galería de imágenes con indicadores
- Información completa del producto
- Botones de acción (Agregar al carrito, Comprar)
- Navegación modal

### 💾 Persistencia de Datos
- **Zustand** para estado global
- **AsyncStorage** para persistencia local
- **Context API** para información del usuario
- Datos se mantienen entre sesiones

## 🎨 Diseño

- **UI moderna** con sombras y bordes redondeados
- **Colores consistentes** (#007bff como color principal)
- **Tipografía clara** con diferentes pesos
- **Responsive** para diferentes tamaños de pantalla
- **Animaciones suaves** en splash screen

## 🔧 Configuración

### Variables de Entorno
No se requieren variables de entorno adicionales. La aplicación usa la API pública de DummyJSON.

### Almacenamiento
- Los datos se almacenan localmente usando AsyncStorage
- Los stores de Zustand se configuran automáticamente para persistencia
- Los datos se mantienen entre reinicios de la aplicación

## 📱 Navegación

1. **Splash Screen** → **Login** (si no está autenticado)
2. **Login** → **Home** (después de autenticarse)
3. **Home** → **Detalle de Producto** (al tocar un producto)
4. **Bottom Tabs**: Home ↔ Perfil

## 🚀 Próximas Mejoras

- [ ] Carrito de compras
- [ ] Favoritos de productos
- [ ] Notificaciones push
- [ ] Modo oscuro
- [ ] Internacionalización
- [ ] Tests unitarios

## 📄 Licencia

Este proyecto es de uso educativo y demostrativo.

---

**Desarrollado con ❤️ usando Expo y React Native**