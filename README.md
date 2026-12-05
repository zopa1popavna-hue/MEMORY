# VYBE 0.1 — Android APK preview project

This is the first installable-app shell built with React Native + Expo.

## Included
- Dark minimalist VYBE interface
- Tabs: Chats, Calls, Friends, Profile
- Expo EAS configuration for a directly installable Android APK (`preview` profile)

## Not implemented yet
This is NOT a working messenger. Registration, server, message delivery, push notifications, and real voice calls are not connected yet. The call screen is a design placeholder.

## Cloud build
Expo's cloud build service can create an APK from this project. It requires an Expo account and the EAS CLI to submit the project. Official instructions: https://docs.expo.dev/build-reference/apk/

Build profile: `preview` (configured to output `.apk`).
