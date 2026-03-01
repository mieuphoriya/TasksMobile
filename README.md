# Cette application mobile est conçue pour afficher les tâches en cours

# Lancement de l’application en développement

npx react-native start
npx react-native run-android

# Génération de l’APK

Aller dans le dossier android

cd android

## APK Debug

gradlew assembleDebug
Le fichier APK sera créé à cet emplacement :
android/app/build/outputs/apk/debug/app-debug.apk

## APK Release

gradlew assembleRelease
Le fichier APK sera créé à cet emplacement :
android/app/build/outputs/apk/release/app-release.apk

# Installation de l’APK sur un appareil

cd android/app/build/outputs/apk/release
adb install app-release.apk

# Configuration de la connexion au backend

## Pour le développement via USB

adb reverse tcp:5000 tcp:5000

Utiliser :

const BASE_URL = "http://localhost:5000/api";

## Pour l’APK sur un appareil réel

Trouver l’adresse IP de l’ordinateur sur le réseau local (ipconfig / ifconfig)

Utiliser :

const BASE_URL = "http://192.168.x.x:5000/api";

## Pour se connecter à un serveur lancé sur un hôte nommé HOSTNAME

const BASE_URL = "http://HOSTNAME/api";

## Pour Android 9+

Dans AndroidManifest.xml ajouter :

android:usesCleartextTraffic="true"