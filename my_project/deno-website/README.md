# Deno Website

This project is a simple web application built with Deno. It serves as a demonstration of how to set up a basic website using Deno's capabilities.

## Project Structure

```
deno-website
├── public
│   ├── index.html       # Main HTML document
│   ├── styles.css       # Styles for the website
│   └── script.js        # Client-side JavaScript
├── src
│   ├── server.ts        # Entry point for the Deno server
│   └── routes
│       └── index.ts     # Route definitions
├── deno.json            # Deno configuration file
└── README.md            # Project documentation
```

## Getting Started

To get started with this project, follow these steps:

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd deno-website
   ```

2. **Install Deno**: Make sure you have Deno installed on your machine. You can follow the installation instructions at [deno.land](https://deno.land/).

3. **Run the server**:
   ```
   deno run --allow-net --allow-read src/server.ts
   ```

4. **Open your browser**: Navigate to `http://localhost:8000` to view the website.

## Features

- Static file serving from the `public` directory.
- Basic routing setup in the `src/routes` directory.
- Custom styles and client-side JavaScript for interactivity.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.