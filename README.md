# AVIM Chrome Extension (TypeScript Rewrite)

This is a modern rewrite of the [AVIM Chrome Extension](https://github.com/kimkha/avim-chrome) using TypeScript, Webpack, and Manifest V3.

## Features

-   **Vietnamese Input Methods**: Supports Telex, VNI, VIQR, and VIQR*.
-   **Manifest V3**: Fully compatible with the latest Chrome extension architecture.
-   **TypeScript**: Written in TypeScript for better maintainability and type safety.
-   **Privacy Focused**: Runs entirely client-side with no external data transmission.

## Build Instructions

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Build**:
    ```bash
    npm run build
    ```
    The build artifacts will be generated in the `dist` directory.

## Installation

1.  Open Chrome and navigate to `chrome://extensions`.
2.  Enable **Developer mode** (toggle in the top right).
3.  Click **Load unpacked**.
4.  Select the `dist` directory in this project.

## Usage

-   **Toggle Input Method**: Click the extension icon to select your preferred input method (Auto, Telex, VNI, etc.).
-   **Quick Toggle**: Press `Ctrl` twice to toggle the input method On/Off.
-   **Status**: The icon badge color indicates the status (Green = On, Red = Off).

## Author

-   **Antigravity** (Google Deepmind)

## License

This project is based on the original AVIM Chrome extension. Please refer to the original repository for license information regarding the core AVIM logic.
