# 🌤️ Aplicación del Clima con Open-Meteo

## 📌 Descripción
Esta aplicación web permite buscar el clima actual de una ciudad ingresando su nombre.  
Incluye autocompletado tipo dropdown para facilitar la búsqueda y utiliza la API de Open-Meteo para obtener datos en tiempo real.

---

## 🚀 Funcionalidades

- 🔍 Búsqueda de ciudades con autocompletado (dropdown)
- 🌍 Obtención de coordenadas mediante Geocoding API
- 🌤️ Consulta del clima actual usando coordenadas
- ⚠️ Manejo de errores (sin conexión, ciudad no encontrada, fallos de API)
- 💻 Interfaz simple y fácil de usar

---

## 🛠️ Tecnologías utilizadas

- HTML5  
- CSS3  
- JavaScript (Vanilla JS)  
- API de Open-Meteo  

---

## 🔗 APIs utilizadas

- **Geocoding API**  
  Permite obtener la latitud y longitud a partir del nombre de una ciudad.

- **Weather Forecast API**  
  Permite obtener datos meteorológicos usando coordenadas geográficas.

---

## ⚙️ Cómo funciona

1. El usuario escribe el nombre de una ciudad en el input.
2. Se muestran sugerencias en tiempo real (autocomplete).
3. Al seleccionar o buscar:
   - Se obtiene la latitud y longitud de la ciudad.
   - Se realiza una segunda llamada a la API para obtener el clima.
4. Se muestra la temperatura actual en pantalla.

---

## 📥 Instalación y uso

1. Clona este repositorio o descarga los archivos.
2. Abre el archivo `index.html` en tu navegador.
3. Escribe una ciudad (por ejemplo: "Santiago").
4. Selecciónala del dropdown o presiona buscar.
5. Visualiza la temperatura actual.

---

## ⚠️ Manejo de errores

La aplicación considera los siguientes casos:

- Campo vacío → muestra mensaje al usuario  
- Ciudad no encontrada → muestra advertencia  
- Sin conexión a internet → mensaje específico  
- Error en API → mensaje general de error  

---

## 🧠 Buenas prácticas implementadas

- Uso de `async/await` para manejo de promesas  
- Validación de entrada del usuario  
- Separación de lógica (geocoding + clima)  
- Manejo de errores con `try/catch`  
- Código limpio y legible  

---

## 📌 Posibles mejoras

- ⌨️ Navegación con teclado en el dropdown  
- 🌡️ Mostrar más datos (viento, humedad, etc.)  
- 🎨 Mejorar diseño visual (UI/UX)  
- 📍 Detectar ubicación automática del usuario  

---

## 👩‍💻 Autor

Proyecto desarrollado como práctica de Ingeniería de Prompts y consumo de APIs.