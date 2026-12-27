# 0x515 Studio — React Native UI prototype

A polished offline-first image editor interface built with React Native + Expo.

## Included in this prototype

- Home screen with Photo Library, Files & Cloud Drives, Import Project, and Take Photo actions.
- System photo picker and camera capture.
- System document picker for image files. If a cloud provider (such as Google Drive) is exposed by the device's Files/document-provider UI, it can be selected there.
- Editor screen with a canvas preview, Adjust / Filters / Crop / Transform tabs.
- Adjustment controls for Exposure, Brightness, Contrast, Highlights, Shadows, Saturation, Temperature, Tint, Sharpness, and Vibrance.
- Filter preset selection UI.
- Crop aspect-ratio presets, rotate, and flip controls.
- Export sheet with resolution, JPG/PNG, and JPG quality options.

## Important implementation boundary

This is a **frontend UI prototype**, not yet a complete image editor. The selected image is displayed, the transform preview responds to rotate/flip, and controls update their UI state. The filter and adjustment sliders are not yet applying pixel changes. Crop ratios are UI selection only. Export currently shows a transparent placeholder notice instead of writing a processed image.

The next engineering stage is to connect:

1. A C++ image engine (for example, OpenCV) through a React Native JSI/TurboModule/Nitro bridge.
2. A non-destructive edit-operation pipeline for adjustments, filters, crop, rotation and flips.
3. SQLite project metadata plus app-private file storage for originals, previews and exports.
4. Real export/rendering with resolution and format handling.

## Run locally

Use Node.js 22.13 or newer for Expo SDK 58.

```bash
npm install
npx expo install --check
npx expo start
```

Open the project in Expo Go or a development build on Android/iOS. Native engine integration will require a development build rather than relying on the Expo Go client.

## Notes on cloud files

The Files & Cloud Drives action uses the operating system document picker. It does not implement Google Drive OAuth or a dedicated Drive API connection. Cloud locations appear only when the operating system exposes them as document providers or Files locations.
