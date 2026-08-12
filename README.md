# 🚀 Comandos de Desarrollo

---

## 🛠️ Instalación e Inicio
* **Instalar dependencias de JS:** `npm install`

---

## 📱 Correr la App con Expo
* **Iniciar servidor Expo:** `npx expo start`
* **Ejecutar en Android:** `npx expo start --android` (o presionar `a` en la terminal)
* **Ejecutar en iOS:** `npx expo start --ios` (o presionar `i` en la terminal)
* **Ejecutar en Web:** `npx expo start --web` (o presionar `w` en la terminal)

---

## 🔄 Flujo de Trabajo en Git
* **Descargar cambios de main:**
  * `git pull`
* **Crear nueva rama:**
  * `git checkout -b nombre-rama`
* **Guardar y subir cambios:**
  * `git status`
  * `git add .`
  * `git commit -m "descripción del cambio"`
  * `git push origin nombre-rama`
* **Resetear / Deshacer Commits:**
  * **Deshacer el último commit (manteniendo tus cambios en los archivos):**
    * `git reset HEAD~1`
  * **Deshacer el último commit (borrando todos los cambios por completo):**
    * `git reset --hard HEAD~1`
  * **Modificar el mensaje del último commit:**
    * `git commit --amend -m "nuevo mensaje"`

---

## 📚 Documentación Externa
* [React Native](https://reactnative.dev/docs/environment-setup)
* [React Navigation](https://reactnavigation.org/docs/getting-started)
* [Axios](https://axios.rest/pages/getting-started/first-steps)

---
